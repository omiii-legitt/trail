'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import type {
  Map,
  GeoJSONSource,
  ErrorEvent as MapErrorEvent,
  MapSourceDataEvent,
  RasterSourceSpecification,
  StyleSpecification,
} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { RotateCcw, LocateFixed, Maximize2, Mountain, Layers } from 'lucide-react';
import type { Trail, Difficulty } from '@/types/trail';
import { useToast } from '@/components/ui/Toast';
import { computeDonutSegments } from '@/lib/clusterUtils';

// ---------------------------------------------------------------------------
// Worker URL — must be set once before any Map instance is created.
// ---------------------------------------------------------------------------
if (typeof window !== 'undefined') {
  maplibregl.setWorkerUrl('/maplibre-gl-worker.mjs');
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const DEFAULT_CENTER: [number, number] = [82, 22];
const DEFAULT_ZOOM = 4;
const DEFAULT_BOUNDS: [[number, number], [number, number]] = [
  [68, 6],
  [98, 37],
];

const OPENFREEMAP_STYLE = 'https://tiles.openfreemap.org/styles/liberty';

const OSM_FALLBACK_STYLE: StyleSpecification = {
  version: 8,
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: {
    'osm-raster': {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '© OpenStreetMap contributors',
    },
  },
  layers: [
    { id: 'osm-background', type: 'raster', source: 'osm-raster' },
  ],
};

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  Easy: '#22c55e',
  Moderate: '#f59e0b',
  Hard: '#f97316',
  Expert: '#ef4444',
};

type BaseLayerId = 'openfreemap' | 'opentopomap' | 'esri-satellite';
type OverlayKey = 'waymarked' | 'terrain';

interface LayerState {
  base: BaseLayerId;
  waymarked: boolean;
  terrain: boolean;
}

// ---------------------------------------------------------------------------
// Shared constants
// ---------------------------------------------------------------------------
const CLUSTER_MAX_ZOOM = 10;

// ---------------------------------------------------------------------------
// Mountain SVG glyph (12×12)
// ---------------------------------------------------------------------------
const MOUNTAIN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2,10 L6,2 L10,10 Z" stroke="white" stroke-width="1.2" fill="none" stroke-linejoin="round"/></svg>`;

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------

export interface TrailMapProps {
  trails: Trail[];
  selectedTrailSlug?: string;
  onTrailSelect?: (slug: string) => void;
  showLayerSwitcher?: boolean;
  height?: string;
  className?: string;
  initialBounds?: [[number, number], [number, number]];
  fitBoundsOnTrailsChange?: boolean;
  hoveredTrailSlug?: string;
  onTrailHover?: (slug: string | null) => void;
}

// ---------------------------------------------------------------------------
// GeoJSON helpers
// ---------------------------------------------------------------------------

function trailsToGeoJSON(trails: Trail[]): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: trails.map((t) => ({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: t.startCoords,
      },
      properties: {
        slug: t.slug,
        name: t.name,
        difficulty: t.difficulty,
        distanceKm: t.distanceKm,
        elevationGainM: t.elevationGainM,
        maxAltitudeM: t.maxAltitudeM,
        durationDays: t.durationDays,
        region: t.region,
        color: DIFFICULTY_COLORS[t.difficulty],
      },
    })),
  };
}

function selectedRouteGeoJSON(trail: Trail): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        geometry: trail.route,
        properties: {},
      },
    ],
  };
}

function waypointsGeoJSON(trail: Trail): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: trail.waypoints.map((wp) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: wp.coords },
      properties: { name: wp.name, altitudeM: wp.altitudeM },
    })),
  };
}

// ---------------------------------------------------------------------------
// Cluster size helper
// ---------------------------------------------------------------------------
function clusterDiameter(count: number): number {
  return Math.min(56, Math.max(36, 32 + Math.log2(count + 1) * 4));
}

// ---------------------------------------------------------------------------
// Reduced motion check
// ---------------------------------------------------------------------------
function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// ---------------------------------------------------------------------------
// MapSkeleton (exported for index.ts)
// ---------------------------------------------------------------------------

export function MapSkeleton({ height = '500px' }: { height?: string }) {
  return (
    <div
      className="animate-pulse bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center"
      style={{ height }}
      role="status"
      aria-label="Loading map"
    >
      <div className="text-gray-400 dark:text-gray-500 text-sm">Loading map…</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// TrailMap
// ---------------------------------------------------------------------------

export default function TrailMap({
  trails,
  selectedTrailSlug,
  onTrailSelect,
  showLayerSwitcher = true,
  height = '500px',
  className = '',
  initialBounds,
  fitBoundsOnTrailsChange = false,
  hoveredTrailSlug,
  onTrailHover,
}: TrailMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const popupRef = useRef<maplibregl.Popup | null>(null);
  const accuracyLayerAddedRef = useRef(false);
  const userMarkerRef = useRef<maplibregl.Marker | null>(null);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);
  const clusterMarkersRef = useRef<globalThis.Map<string, maplibregl.Marker>>(new globalThis.Map());
  const trailMarkersRef = useRef<globalThis.Map<string, maplibregl.Marker>>(new globalThis.Map());
  const clusterTooltipRef = useRef<HTMLDivElement | null>(null);
  const trailTooltipRef = useRef<HTMLDivElement | null>(null);
  // Track layersRef for use inside moveend callback (avoids stale closure)
  const layersRef = useRef<LayerState>({ base: 'openfreemap', waymarked: false, terrain: false });
  // Refs for callbacks so marker event listeners never capture stale props
  const onTrailHoverRef = useRef<((slug: string | null) => void) | undefined>(undefined);
  const onTrailSelectRef = useRef<((slug: string) => void) | undefined>(undefined);

  const [mapLoaded, setMapLoaded] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [mountKey, setMountKey] = useState(0);
  const [layerSwitcherOpen, setLayerSwitcherOpen] = useState(false);
  const [layers, setLayers] = useState<LayerState>(() => ({
    base: (() => {
      if (typeof window === 'undefined') return 'openfreemap' as BaseLayerId;
      const saved = window.localStorage.getItem('trailmap-base-layer');
      return (['openfreemap', 'opentopomap', 'esri-satellite'].includes(saved ?? '') ? saved : 'openfreemap') as BaseLayerId;
    })(),
    waymarked: false,
    terrain: false,
  }));
  const [terrain3d, setTerrain3d] = useState(false);
  const selectedPulseRef = useRef<maplibregl.Marker | null>(null);
  const loadFiredRef = useRef(false);
  const styleReadyRef = useRef(false);
  const styleQueue = useRef<Array<() => void>>([]);

  // Keep layersRef in sync for use in callbacks
  useEffect(() => {
    layersRef.current = layers;
  }, [layers]);

  // Keep callback refs in sync so marker closures always call the latest function
  useEffect(() => {
    onTrailHoverRef.current = onTrailHover;
  }, [onTrailHover]);

  useEffect(() => {
    onTrailSelectRef.current = onTrailSelect;
  }, [onTrailSelect]);

  const { showToast } = useToast();

  // ---------------------------------------------------------------------------
  // whenStyleReady — routes ALL map mutations safely
  // ---------------------------------------------------------------------------
  const whenStyleReady = useCallback((map: Map, fn: () => void) => {
    const run = () => {
      try { fn(); }
      catch (err) { console.error('[TrailMap] style mutation error:', (err as Error).message, err); }
    };
    if (map.isStyleLoaded() && styleReadyRef.current) {
      run();
    } else {
      if (!styleQueue.current.includes(fn)) {
        styleQueue.current.push(fn);
      }
    }
  }, []);

  // -------------------------------------------------------------------------
  // Cleanup all HTML markers
  // -------------------------------------------------------------------------

  const clearClusterMarkers = useCallback(() => {
    clusterMarkersRef.current.forEach((m: maplibregl.Marker) => m.remove());
    clusterMarkersRef.current.clear();
  }, []);

  const clearTrailMarkers = useCallback(() => {
    trailMarkersRef.current.forEach((m: maplibregl.Marker) => m.remove());
    trailMarkersRef.current.clear();
  }, []);

  // -------------------------------------------------------------------------
  // Create tooltip element (shared helper)
  // -------------------------------------------------------------------------

  const removeTooltips = useCallback(() => {
    if (clusterTooltipRef.current) {
      clusterTooltipRef.current.remove();
      clusterTooltipRef.current = null;
    }
    if (trailTooltipRef.current) {
      trailTooltipRef.current.remove();
      trailTooltipRef.current = null;
    }
  }, []);

  // -------------------------------------------------------------------------
  // Build a single cluster HTML marker element
  // -------------------------------------------------------------------------

  const buildClusterElement = useCallback(
    (
      count: number,
      easyCnt: number,
      moderateCnt: number,
      hardCnt: number,
      expertCnt: number,
      isSatellite: boolean
    ): HTMLElement => {
      const diameter = clusterDiameter(count);
      const radius = (diameter - 8) / 2; // inner radius for donut
      const strokeWidth = 4;
      const svgSize = diameter;
      const circumference = 2 * Math.PI * radius;

      const counts = {
        easy: easyCnt,
        moderate: moderateCnt,
        hard: hardCnt,
        expert: expertCnt,
      };

      const segments = computeDonutSegments(counts, radius, strokeWidth);

      const wrapper = document.createElement('div');
      wrapper.style.cssText = `
        width: ${diameter}px;
        height: ${diameter}px;
        position: relative;
        cursor: pointer;
        box-shadow: 0 0 8px 2px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.22);
        border-radius: 50%;
        outline: none;
        transition: transform 0.18s ease;
      `;
      wrapper.setAttribute('tabIndex', '0');
      wrapper.setAttribute('role', 'button');
      wrapper.setAttribute('aria-label', `${count} trails, click to zoom in`);

      // Hover scale
      wrapper.addEventListener('mouseenter', () => {
        wrapper.style.transform = 'scale(1.12)';
      });
      wrapper.addEventListener('mouseleave', () => {
        wrapper.style.transform = 'scale(1)';
      });

      // Build SVG donut
      const svgNS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('width', String(svgSize));
      svg.setAttribute('height', String(svgSize));
      svg.setAttribute('viewBox', `0 0 ${svgSize} ${svgSize}`);
      svg.style.cssText = 'position: absolute; inset: 0;';

      const cx = svgSize / 2;
      const cy = svgSize / 2;

      // Dark inner fill circle
      const bgCircle = document.createElementNS(svgNS, 'circle');
      bgCircle.setAttribute('cx', String(cx));
      bgCircle.setAttribute('cy', String(cy));
      bgCircle.setAttribute('r', String(radius));
      bgCircle.setAttribute('fill', '#1a1a2e');
      svg.appendChild(bgCircle);

      // White ring for satellite visibility
      if (isSatellite) {
        const whiteRing = document.createElementNS(svgNS, 'circle');
        whiteRing.setAttribute('cx', String(cx));
        whiteRing.setAttribute('cy', String(cy));
        whiteRing.setAttribute('r', String(radius + strokeWidth / 2 + 1));
        whiteRing.setAttribute('fill', 'none');
        whiteRing.setAttribute('stroke', 'white');
        whiteRing.setAttribute('stroke-width', '2');
        svg.appendChild(whiteRing);
      }

      // Track segments to rotate from top (12 o'clock) instead of right
      svg.style.transform = 'rotate(-90deg)';

      // Donut segments
      for (const seg of segments) {
        const circle = document.createElementNS(svgNS, 'circle');
        circle.setAttribute('cx', String(cx));
        circle.setAttribute('cy', String(cy));
        circle.setAttribute('r', String(radius));
        circle.setAttribute('fill', 'none');
        circle.setAttribute('stroke', seg.color);
        circle.setAttribute('stroke-width', String(strokeWidth));
        circle.setAttribute('stroke-dasharray', seg.strokeDasharray);
        circle.setAttribute('stroke-dashoffset', String(seg.strokeDashoffset));
        svg.appendChild(circle);
      }

      // Track full circumference grey background
      const trackCircle = document.createElementNS(svgNS, 'circle');
      trackCircle.setAttribute('cx', String(cx));
      trackCircle.setAttribute('cy', String(cy));
      trackCircle.setAttribute('r', String(radius));
      trackCircle.setAttribute('fill', 'none');
      trackCircle.setAttribute('stroke', '#374151');
      trackCircle.setAttribute('stroke-width', String(strokeWidth));
      trackCircle.setAttribute('stroke-dasharray', `0 ${circumference}`);
      svg.insertBefore(trackCircle, bgCircle.nextSibling);

      wrapper.appendChild(svg);

      // Center content (counter-rotate since SVG is rotated -90deg)
      const center = document.createElement('div');
      center.style.cssText = `
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
        pointer-events: none;
        transform: rotate(90deg);
      `;

      if (count >= 10) {
        const mountainEl = document.createElement('div');
        mountainEl.innerHTML = MOUNTAIN_SVG;
        mountainEl.style.cssText = 'display: flex; align-items: center; justify-content: center; line-height: 1;';
        center.appendChild(mountainEl);
      }

      const countEl = document.createElement('span');
      countEl.textContent = String(count);
      countEl.style.cssText = `
        color: white;
        font-weight: 700;
        font-size: ${diameter < 44 ? '11px' : '13px'};
        line-height: 1;
        font-family: system-ui, -apple-system, sans-serif;
      `;
      center.appendChild(countEl);

      wrapper.appendChild(center);

      // Entrance animation
      if (!prefersReducedMotion()) {
        wrapper.style.opacity = '0';
        wrapper.style.transform = 'scale(0.5)';
        requestAnimationFrame(() => {
          wrapper.style.transition = 'opacity 200ms ease, transform 200ms ease';
          wrapper.style.opacity = '1';
          wrapper.style.transform = 'scale(1)';
          // After animation, switch to hover-only transition
          setTimeout(() => {
            wrapper.style.transition = 'transform 0.18s ease';
          }, 220);
        });
      }

      return wrapper;
    },
    []
  );

  // -------------------------------------------------------------------------
  // Build a single trail HTML marker element
  // -------------------------------------------------------------------------

  const buildTrailElement = useCallback(
    (
      trail: Trail,
      isSatellite: boolean,
      isSelected: boolean
    ): HTMLElement => {
      const color = DIFFICULTY_COLORS[trail.difficulty];
      const borderWidth = isSatellite ? '3px' : '2px';

      const outer = document.createElement('div');
      outer.style.cssText = `
        width: 28px;
        height: 28px;
        border-radius: 50% 50% 50% 0;
        transform: rotate(-45deg);
        background-color: ${color};
        border: ${borderWidth} solid white;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3), 0 1px 3px rgba(0,0,0,0.2);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        outline: none;
        transition: transform 0.18s ease, filter 0.18s ease;
        position: relative;
      `;
      outer.setAttribute('tabIndex', '0');
      outer.setAttribute('role', 'button');
      outer.setAttribute('aria-label', `${trail.name} trail, ${trail.difficulty}`);

      // Inner content counter-rotated
      const inner = document.createElement('div');
      inner.style.cssText = `
        transform: rotate(45deg);
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      `;
      inner.innerHTML = MOUNTAIN_SVG;
      outer.appendChild(inner);

      // Hover lift
      outer.addEventListener('mouseenter', () => {
        outer.style.transform = 'rotate(-45deg) translateY(-3px)';
      });
      outer.addEventListener('mouseleave', () => {
        outer.style.transform = isSelected ? 'rotate(-45deg) scale(1.1)' : 'rotate(-45deg)';
      });

      if (isSelected) {
        outer.style.transform = 'rotate(-45deg) scale(1.1)';
        // Pulsing ring via box-shadow animation
        if (!prefersReducedMotion()) {
          outer.style.animation = 'trail-pulse-ring 1.5s ease-out infinite';
        }
      }

      return outer;
    },
    []
  );

  // -------------------------------------------------------------------------
  // Show cluster tooltip
  // -------------------------------------------------------------------------

  const showClusterTooltip = useCallback(
    async (
      map: Map,
      element: HTMLElement,
      count: number,
      clusterId: number,
      regions: string[],
      easyCnt: number,
      moderateCnt: number,
      hardCnt: number,
      expertCnt: number
    ) => {
      removeTooltips();

      const tooltip = document.createElement('div');
      tooltip.style.cssText = `
        position: absolute;
        bottom: calc(100% + 8px);
        left: 50%;
        transform: translateX(-50%);
        background: #1a1a2e;
        color: white;
        border-radius: 8px;
        padding: 8px 12px;
        font-size: 12px;
        white-space: nowrap;
        pointer-events: none;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        border: 1px solid rgba(255,255,255,0.1);
        min-width: 140px;
      `;

      const lines: string[] = [];
      lines.push(`<div style="font-weight:700;font-size:13px;margin-bottom:4px">${count} trails</div>`);

      if (regions.length > 0) {
        const topRegions = regions.slice(0, 3).join(', ');
        lines.push(`<div style="color:#9ca3af;margin-bottom:4px">${topRegions}</div>`);
      }

      const breakdown: string[] = [];
      if (easyCnt > 0) breakdown.push(`<span style="color:#22c55e">Easy: ${easyCnt}</span>`);
      if (moderateCnt > 0) breakdown.push(`<span style="color:#f59e0b">Moderate: ${moderateCnt}</span>`);
      if (hardCnt > 0) breakdown.push(`<span style="color:#f97316">Hard: ${hardCnt}</span>`);
      if (expertCnt > 0) breakdown.push(`<span style="color:#ef4444">Expert: ${expertCnt}</span>`);
      if (breakdown.length > 0) {
        lines.push(`<div style="display:flex;flex-wrap:wrap;gap:4px">${breakdown.join('')}</div>`);
      }

      tooltip.innerHTML = lines.join('');
      element.style.position = 'relative';
      element.appendChild(tooltip);
      clusterTooltipRef.current = tooltip;
    },
    [removeTooltips]
  );

  // -------------------------------------------------------------------------
  // Show trail tooltip
  // -------------------------------------------------------------------------

  const showTrailTooltip = useCallback(
    (element: HTMLElement, trail: Trail) => {
      removeTooltips();

      const tooltip = document.createElement('div');
      tooltip.style.cssText = `
        position: absolute;
        bottom: calc(100% + 8px);
        left: 50%;
        transform: translateX(-50%);
        background: #1a1a2e;
        color: white;
        border-radius: 8px;
        padding: 8px 12px;
        font-size: 12px;
        white-space: nowrap;
        pointer-events: none;
        z-index: 1000;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        border: 1px solid rgba(255,255,255,0.1);
        min-width: 130px;
      `;

      const diffColor = DIFFICULTY_COLORS[trail.difficulty] ?? '#9ca3af';
      tooltip.innerHTML = `
        <div style="font-weight:700;font-size:13px;margin-bottom:4px">${trail.name}</div>
        <div style="color:${diffColor};margin-bottom:2px">${trail.difficulty}</div>
        <div style="color:#9ca3af">${trail.distanceKm} km · ${trail.durationDays}d</div>
      `;

      element.style.position = 'relative';
      element.appendChild(tooltip);
      trailTooltipRef.current = tooltip;
    },
    [removeTooltips]
  );

  // -------------------------------------------------------------------------
  // Render HTML markers from visible features
  // -------------------------------------------------------------------------

  const renderMarkersRef = useRef<(() => void) | null>(null);

  const renderMarkers = useCallback(
    (map: Map) => {
      if (!map.isStyleLoaded()) return;

      const source = map.getSource('trails-source') as GeoJSONSource | undefined;
      if (!source) return;

      const isSatellite = layersRef.current.base === 'esri-satellite';

      // Query visible features
      const features = map.queryRenderedFeatures(undefined as unknown as maplibregl.PointLike, {
        layers: ['trails-cluster-hidden', 'trails-pin-hidden'],
      });

      // Collect current cluster IDs and trail slugs visible
      const visibleClusterIds = new Set<string>();
      const visibleTrailSlugs = new Set<string>();

      const newClusterFeatures: Array<{
        id: string;
        clusterId: number;
        center: [number, number];
        count: number;
        easy: number;
        moderate: number;
        hard: number;
        expert: number;
      }> = [];

      const newTrailFeatures: Array<{
        slug: string;
        trail: Trail;
        center: [number, number];
      }> = [];

      for (const feature of features) {
        if (!feature.properties) continue;
        if (feature.properties['cluster']) {
          // cluster
          const clusterId = feature.properties['cluster_id'] as number;
          const count = feature.properties['point_count'] as number;
          const id = `cluster-${clusterId}`;
          visibleClusterIds.add(id);
          if (!clusterMarkersRef.current.has(id)) {
            const coords = (feature.geometry as GeoJSON.Point).coordinates as [number, number];
            newClusterFeatures.push({
              id,
              clusterId,
              center: coords,
              count,
              easy: (feature.properties['easy_count'] as number) || 0,
              moderate: (feature.properties['moderate_count'] as number) || 0,
              hard: (feature.properties['hard_count'] as number) || 0,
              expert: (feature.properties['expert_count'] as number) || 0,
            });
          }
        } else {
          // single trail
          const slug = feature.properties['slug'] as string;
          if (!slug) continue;
          visibleTrailSlugs.add(slug);
          if (!trailMarkersRef.current.has(slug)) {
            const trail = trails.find((t) => t.slug === slug);
            if (!trail) continue;
            const coords = (feature.geometry as GeoJSON.Point).coordinates as [number, number];
            newTrailFeatures.push({ slug, trail, center: coords });
          }
        }
      }

      // Remove stale cluster markers
      clusterMarkersRef.current.forEach((marker: maplibregl.Marker, id: string) => {
        if (!visibleClusterIds.has(id)) {
          marker.remove();
          clusterMarkersRef.current.delete(id);
        }
      });

      // Remove stale trail markers
      trailMarkersRef.current.forEach((marker: maplibregl.Marker, slug: string) => {
        if (!visibleTrailSlugs.has(slug)) {
          marker.remove();
          trailMarkersRef.current.delete(slug);
        }
      });

      // Add new cluster markers
      for (const cf of newClusterFeatures) {
        const el = buildClusterElement(cf.count, cf.easy, cf.moderate, cf.hard, cf.expert, isSatellite);

        // Hover: show tooltip
        el.addEventListener('mouseenter', () => {
          const src = map.getSource('trails-source') as GeoJSONSource;
          src.getClusterLeaves(cf.clusterId, 500, 0).then((leaves) => {
            const regions = Array.from(
              new Set(leaves.map((l) => l.properties?.region as string).filter(Boolean))
            );
            showClusterTooltip(map, el, cf.count, cf.clusterId, regions, cf.easy, cf.moderate, cf.hard, cf.expert);
          }).catch(() => {});
        });

        el.addEventListener('mouseleave', () => {
          removeTooltips();
        });

        // Click: zoom in or show list
        const handleClusterClick = () => {
          const src = map.getSource('trails-source') as GeoJSONSource;
          src.getClusterExpansionZoom(cf.clusterId).then((zoom) => {
            if ((zoom ?? 0) >= CLUSTER_MAX_ZOOM) {
              // Show list of trails
              src.getClusterLeaves(cf.clusterId, 20, 0).then((leaves) => {
                removeTooltips();
                const listEl = document.createElement('div');
                listEl.style.cssText = `
                  position: absolute;
                  bottom: calc(100% + 8px);
                  left: 50%;
                  transform: translateX(-50%);
                  background: #1a1a2e;
                  color: white;
                  border-radius: 8px;
                  padding: 8px 12px;
                  font-size: 12px;
                  pointer-events: none;
                  z-index: 1000;
                  box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                  border: 1px solid rgba(255,255,255,0.1);
                  max-width: 200px;
                `;
                listEl.innerHTML = leaves
                  .map((l) => `<div style="margin-bottom:2px">${l.properties?.name ?? 'Unknown'}</div>`)
                  .join('');
                el.style.position = 'relative';
                el.appendChild(listEl);
                clusterTooltipRef.current = listEl;
              }).catch(() => {});
            } else {
              map.easeTo({ center: cf.center, zoom: zoom ?? map.getZoom() + 2, duration: 700 });
            }
          }).catch(() => {});
        };

        el.addEventListener('click', handleClusterClick);
        el.addEventListener('keydown', (e: KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClusterClick();
          }
        });

        const marker = new maplibregl.Marker({ element: el, anchor: 'center' })
          .setLngLat(cf.center)
          .addTo(map);
        clusterMarkersRef.current.set(cf.id, marker);
      }

      // Add new trail markers
      for (const tf of newTrailFeatures) {
        const isSelected = tf.slug === selectedTrailSlug;
        const el = buildTrailElement(tf.trail, isSatellite, isSelected);

        // Hover: show tooltip and notify parent
        el.addEventListener('mouseenter', () => {
          showTrailTooltip(el, tf.trail);
          onTrailHoverRef.current?.(tf.slug);
        });

        el.addEventListener('mouseleave', () => {
          removeTooltips();
          onTrailHoverRef.current?.(null);
        });

        // Click: select and fly
        const handleTrailClick = () => {
          onTrailSelectRef.current?.(tf.slug);
          map.flyTo({ center: tf.center, zoom: 12, duration: 700 });
        };

        el.addEventListener('click', handleTrailClick);
        el.addEventListener('keydown', (e: KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleTrailClick();
          }
        });

        const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
          .setLngLat(tf.center)
          .addTo(map);
        trailMarkersRef.current.set(tf.slug, marker);
      }
    },
    [
      trails,
      selectedTrailSlug,
      buildClusterElement,
      buildTrailElement,
      showClusterTooltip,
      showTrailTooltip,
      removeTooltips,
    ]
  );

  // Keep a ref so we can re-call without stale closure
  useEffect(() => {
    renderMarkersRef.current = () => {
      if (mapRef.current) renderMarkers(mapRef.current);
    };
  }, [renderMarkers]);

  // -------------------------------------------------------------------------
  // Layer management helpers
  // -------------------------------------------------------------------------

  const removeRasterBase = useCallback((map: Map) => {
    if (map.getLayer('raster-base-layer')) map.removeLayer('raster-base-layer');
    if (map.getSource('raster-base-source')) map.removeSource('raster-base-source');
  }, []);

  const removeLabelsOverlay = useCallback((map: Map) => {
    if (map.getLayer('labels-overlay-layer')) map.removeLayer('labels-overlay-layer');
    if (map.getSource('labels-overlay-source')) map.removeSource('labels-overlay-source');
  }, []);

  const removeWaymarked = useCallback((map: Map) => {
    if (map.getLayer('waymarked-layer')) map.removeLayer('waymarked-layer');
    if (map.getSource('waymarked-source')) map.removeSource('waymarked-source');
  }, []);

  const removeTerrain = useCallback((map: Map) => {
    if (map.getTerrain()) map.setTerrain(null);
    if (map.getLayer('hillshade-layer')) map.removeLayer('hillshade-layer');
    if (map.getSource('terrain-dem')) map.removeSource('terrain-dem');
  }, []);

  const addWaymarked = useCallback(
    (map: Map) => {
      if (!map.isStyleLoaded()) return;
      if (map.getSource('waymarked-source')) return;
      map.addSource('waymarked-source', {
        type: 'raster',
        tiles: ['https://tile.waymarkedtrails.org/hiking/{z}/{x}/{y}.png'],
        tileSize: 256,
        attribution: '© Waymarked Trails',
      });
      if (!map.getLayer('waymarked-layer')) {
        map.addLayer({
          id: 'waymarked-layer',
          type: 'raster',
          source: 'waymarked-source',
          paint: { 'raster-opacity': 0.8 },
        });
      }
      const handler = (e: MapErrorEvent) => {
        if (String(e.error?.message ?? '').includes('waymarked')) {
          removeWaymarked(map);
          setLayers((prev) => ({ ...prev, waymarked: false }));
          showToast('Waymarked Trails overlay failed to load. Disabled.', 'warning');
          map.off('error', handler);
        }
      };
      map.on('error', handler);
    },
    [removeWaymarked, showToast]
  );

  const addTerrain = useCallback(
    (map: Map) => {
      if (!map.isStyleLoaded()) return;
      if (map.getSource('terrain-dem')) return;
      map.addSource('terrain-dem', {
        type: 'raster-dem',
        tiles: [
          'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
        ],
        tileSize: 256,
        encoding: 'terrarium',
        attribution: '© Mapzen, AWS terrain tiles',
      });

      const style = map.getStyle();
      const firstSymbolLayer = style.layers.find((l) => l.type === 'symbol')?.id;

      if (!map.getLayer('hillshade-layer')) {
        map.addLayer(
          {
            id: 'hillshade-layer',
            type: 'hillshade',
            source: 'terrain-dem',
            paint: {
              'hillshade-shadow-color': '#473B24',
              'hillshade-illumination-direction': 335,
              'hillshade-exaggeration': 0.5,
            },
          },
          firstSymbolLayer
        );
      }

      const handler = (e: MapSourceDataEvent) => {
        if (e.sourceId === 'terrain-dem') {
          const err = (e as MapSourceDataEvent & { error?: { message?: string } }).error;
          if (err?.message) {
            removeTerrain(map);
            setLayers((prev) => ({ ...prev, terrain: false }));
            setTerrain3d(false);
            showToast('Terrain data failed to load. Disabled.', 'warning');
            map.off('sourcedata', handler);
          }
        }
      };
      map.on('sourcedata', handler);
    },
    [removeTerrain, showToast]
  );

  const switchBaseLayer = useCallback(
    (map: Map, base: BaseLayerId) => {
      if (!map.isStyleLoaded()) return;
      removeRasterBase(map);
      removeLabelsOverlay(map);
      if (base === 'openfreemap') return;

      const sources: Record<Exclude<BaseLayerId, 'openfreemap'>, RasterSourceSpecification> = {
        opentopomap: {
          type: 'raster',
          tiles: ['https://tile.opentopomap.org/{z}/{x}/{y}.png'],
          tileSize: 256,
          attribution: '© OpenTopoMap (CC-BY-SA)',
        },
        'esri-satellite': {
          type: 'raster',
          tiles: [
            'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
          ],
          tileSize: 256,
          attribution: 'Tiles © Esri',
        },
      };

      if (!map.getSource('raster-base-source')) {
        map.addSource('raster-base-source', sources[base]);
      }
      const firstLayerId = map.getStyle().layers[0]?.id;
      if (!map.getLayer('raster-base-layer')) {
        map.addLayer(
          {
            id: 'raster-base-layer',
            type: 'raster',
            source: 'raster-base-source',
            paint: { 'raster-opacity': 1 },
          },
          firstLayerId
        );
      }

      if (base === 'esri-satellite') {
        if (!map.getSource('labels-overlay-source')) {
          map.addSource('labels-overlay-source', {
            type: 'raster',
            tiles: [
              'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
            ],
            tileSize: 256,
            attribution: 'Labels © Esri',
          });
        }
        const style = map.getStyle();
        const firstSymbol = style.layers.find((l) => l.type === 'symbol')?.id;
        if (!map.getLayer('labels-overlay-layer')) {
          map.addLayer(
            {
              id: 'labels-overlay-layer',
              type: 'raster',
              source: 'labels-overlay-source',
              paint: { 'raster-opacity': 0.95 },
            },
            firstSymbol
          );
        }
      }

      const handler = (e: MapErrorEvent) => {
        if (String(e.error?.message ?? '').includes('raster-base') || String(e.error?.message ?? '').includes('labels-overlay')) {
          removeRasterBase(map);
          removeLabelsOverlay(map);
          setLayers((prev) => ({ ...prev, base: 'openfreemap' }));
          showToast(
            `${base === 'opentopomap' ? 'OpenTopoMap' : 'Esri Satellite'} failed to load. Switched back to default.`,
            'warning'
          );
          map.off('error', handler);
        }
      };
      map.on('error', handler);
    },
    [removeRasterBase, removeLabelsOverlay, showToast]
  );

  // -------------------------------------------------------------------------
  // Trail source setup (GeoJSON with cluster properties, hidden marker layers)
  // -------------------------------------------------------------------------

  const setupTrailLayers = useCallback(
    (map: Map) => {
      if (!map.isStyleLoaded()) return;
      const geojson = trailsToGeoJSON(trails);

      // Idempotent: update data if source exists
      if (map.getSource('trails-source')) {
        (map.getSource('trails-source') as GeoJSONSource).setData(geojson);
        // Re-render markers after data settles
        map.once('idle', () => renderMarkersRef.current?.());
        return;
      }

      map.addSource('trails-source', {
        type: 'geojson',
        data: geojson,
        cluster: true,
        clusterMaxZoom: CLUSTER_MAX_ZOOM,
        clusterRadius: 50,
        clusterProperties: {
          easy_count: ['+', ['case', ['==', ['get', 'difficulty'], 'Easy'], 1, 0]],
          moderate_count: ['+', ['case', ['==', ['get', 'difficulty'], 'Moderate'], 1, 0]],
          hard_count: ['+', ['case', ['==', ['get', 'difficulty'], 'Hard'], 1, 0]],
          expert_count: ['+', ['case', ['==', ['get', 'difficulty'], 'Expert'], 1, 0]],
        },
      });

      // Hidden layers for queryRenderedFeatures to work
      if (!map.getLayer('trails-cluster-hidden')) {
        map.addLayer({
          id: 'trails-cluster-hidden',
          type: 'circle',
          source: 'trails-source',
          filter: ['has', 'point_count'],
          paint: {
            'circle-radius': 0,
            'circle-opacity': 0,
          },
        });
      }

      if (!map.getLayer('trails-pin-hidden')) {
        map.addLayer({
          id: 'trails-pin-hidden',
          type: 'circle',
          source: 'trails-source',
          filter: ['!', ['has', 'point_count']],
          paint: {
            'circle-radius': 0,
            'circle-opacity': 0,
          },
        });
      }

      // Render HTML markers once layers and tiles are ready
      map.once('idle', () => renderMarkersRef.current?.());
    },
    [trails]
  );

  const setupSelectedRoute = useCallback(
    (map: Map, slug: string | undefined) => {
      if (!map.isStyleLoaded()) return;

      if (!slug) {
        ['selected-route', 'selected-route-casing', 'selected-waypoints'].forEach((id) => {
          if (map.getLayer(id)) map.removeLayer(id);
          if (map.getSource(id)) map.removeSource(id);
        });
        return;
      }

      const trail = trails.find((t) => t.slug === slug);
      if (!trail) return;

      const routeData = selectedRouteGeoJSON(trail);
      const waypointData = waypointsGeoJSON(trail);

      if (map.getSource('selected-route')) {
        (map.getSource('selected-route') as GeoJSONSource).setData(routeData);
      } else {
        map.addSource('selected-route', { type: 'geojson', data: routeData });
        if (!map.getLayer('selected-route-casing')) {
          map.addLayer({
            id: 'selected-route-casing',
            type: 'line',
            source: 'selected-route',
            paint: { 'line-color': '#ffffff', 'line-width': 8, 'line-opacity': 0.9 },
          });
        }
        if (!map.getLayer('selected-route')) {
          map.addLayer({
            id: 'selected-route',
            type: 'line',
            source: 'selected-route',
            paint: { 'line-color': '#166534', 'line-width': 4, 'line-opacity': 0.95 },
          });
        }
      }

      if (trail.waypoints.length > 0) {
        if (map.getSource('selected-waypoints')) {
          (map.getSource('selected-waypoints') as GeoJSONSource).setData(waypointData);
        } else {
          map.addSource('selected-waypoints', { type: 'geojson', data: waypointData });
          if (!map.getLayer('selected-waypoints')) {
            map.addLayer({
              id: 'selected-waypoints',
              type: 'circle',
              source: 'selected-waypoints',
              paint: {
                'circle-color': '#3b82f6',
                'circle-radius': 6,
                'circle-stroke-width': 2,
                'circle-stroke-color': '#ffffff',
              },
            });
          }
        }
      } else {
        if (map.getLayer('selected-waypoints')) map.removeLayer('selected-waypoints');
        if (map.getSource('selected-waypoints')) map.removeSource('selected-waypoints');
      }

      const coords = trail.route.coordinates;
      if (coords.length > 1) {
        const lngs = coords.map((c) => c[0]);
        const lats = coords.map((c) => c[1]);
        map.fitBounds(
          [[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]],
          { padding: 60, maxZoom: 13 }
        );
      }
    },
    [trails]
  );

  // -------------------------------------------------------------------------
  // Map initialisation
  // -------------------------------------------------------------------------

  useEffect(() => {
    if (!containerRef.current) return;
    if (mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: OPENFREEMAP_STYLE,
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      attributionControl: false,
    });

    mapRef.current = map;

    map.on('error', (e: MapErrorEvent) => {
      const err = e.error as { message?: string; url?: string } | undefined;
      console.error(
        '[TrailMap] MAP ERROR:', err?.message ?? e,
        '| sourceId:', (e as unknown as { sourceId?: string }).sourceId ?? '',
        '| url:', err?.url ?? ''
      );
    });

    let fellBack = false;

    const onLoad = () => {
      loadFiredRef.current = true;
      styleReadyRef.current = true;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      setMapLoaded(true);
      map.resize();

      const el = containerRef.current;
      const canvas = map.getCanvas();
      console.info(
        '[TrailMap] loaded. container:', el?.clientWidth + 'x' + el?.clientHeight,
        'canvas:', canvas.width + 'x' + canvas.height,
        fellBack ? '(OSM fallback style)' : '(primary style)'
      );

      if (containerRef.current) {
        let lastW = -1, lastH = -1;
        let raf = 0;
        resizeObserverRef.current = new ResizeObserver((entries) => {
          const box = entries[0]?.contentRect;
          if (!box) return;
          if (Math.abs(box.width - lastW) < 1 && Math.abs(box.height - lastH) < 1) return;
          lastW = box.width; lastH = box.height;
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => mapRef.current?.resize());
        });
        resizeObserverRef.current.observe(containerRef.current);
      }

      map.addControl(new maplibregl.NavigationControl(), 'top-right');
      map.addControl(new maplibregl.ScaleControl({ unit: 'metric' }), 'bottom-left');
      map.addControl(
        new maplibregl.AttributionControl({ compact: window.innerWidth < 768 }),
        'bottom-right'
      );

      const bounds = initialBounds ?? DEFAULT_BOUNDS;
      map.fitBounds(bounds, { padding: 20, animate: false });

      setupTrailLayers(map);
      setupSelectedRoute(map, selectedTrailSlug);

      // moveend: re-render HTML markers
      map.on('moveend', () => {
        renderMarkersRef.current?.();
      });
    };

    const onStyleLoad = () => {
      if (!map.isStyleLoaded()) return;
      styleReadyRef.current = true;

      // Clear HTML markers on style change — they'll be re-created
      clearClusterMarkers();
      clearTrailMarkers();
      removeTooltips();

      const queued = styleQueue.current.splice(0);
      queued.forEach((fn) => {
        try { fn(); }
        catch (err) { console.error('[TrailMap] queued mutation error:', (err as Error).message); }
      });
      setupTrailLayers(map);
      setupSelectedRoute(map, selectedTrailSlug);
    };

    map.on('load', onLoad);
    map.on('style.load', onStyleLoad);

    timeoutRef.current = setTimeout(() => {
      if (!mapRef.current || loadFiredRef.current) return;
      if (!fellBack) {
        fellBack = true;
        console.warn('[TrailMap] Primary style did not load within 8s. Falling back to OSM raster style.');
        styleReadyRef.current = false;
        styleQueue.current = [];
        try { map.setStyle(OSM_FALLBACK_STYLE); } catch (err) { console.error('[TrailMap] setStyle fallback failed:', err); }
        timeoutRef.current = setTimeout(() => {
          if (!mapRef.current || loadFiredRef.current) return;
          console.error(
            '[TrailMap] Map failed to load even with OSM fallback. ' +
            'Primary style URL: ' + OPENFREEMAP_STYLE
          );
          setLoadFailed(true);
        }, 8000);
      }
    }, 8000);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && popupRef.current) {
        popupRef.current.remove();
        popupRef.current = null;
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (popupRef.current) popupRef.current.remove();
      if (userMarkerRef.current) userMarkerRef.current.remove();
      if (selectedPulseRef.current) selectedPulseRef.current.remove();
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
        resizeObserverRef.current = null;
      }
      clearClusterMarkers();
      clearTrailMarkers();
      removeTooltips();
      map.off('load', onLoad);
      map.off('style.load', onStyleLoad);
      map.remove();
      mapRef.current = null;
      loadFiredRef.current = false;
      styleReadyRef.current = false;
      styleQueue.current = [];
      accuracyLayerAddedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mountKey]);

  // -------------------------------------------------------------------------
  // Reactive updates after load
  // -------------------------------------------------------------------------

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    whenStyleReady(map, () => {
      clearClusterMarkers();
      clearTrailMarkers();
      setupTrailLayers(map);
    });
    if (fitBoundsOnTrailsChange && trails.length > 0) fitToTrails(map);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trails, mapLoaded, fitBoundsOnTrailsChange, setupTrailLayers, whenStyleReady, clearClusterMarkers, clearTrailMarkers]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    const slug = selectedTrailSlug;
    whenStyleReady(map, () => {
      setupSelectedRoute(map, slug);
      selectedPulseRef.current?.remove();
      selectedPulseRef.current = null;
      if (slug) {
        const trail = trails.find((t) => t.slug === slug);
        if (trail) {
          const el = document.createElement('div');
          el.className = 'trail-pulse-marker';
          const dot = document.createElement('span');
          el.appendChild(dot);
          selectedPulseRef.current = new maplibregl.Marker({ element: el })
            .setLngLat(trail.startCoords as [number, number])
            .addTo(map);
        }
      }
      // Update trail markers to reflect selection state
      clearTrailMarkers();
      map.once('idle', () => renderMarkersRef.current?.());
    });
  }, [selectedTrailSlug, mapLoaded, setupSelectedRoute, trails, whenStyleReady, clearTrailMarkers]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('trailmap-base-layer', layers.base);
    }
    whenStyleReady(map, () => {
      clearClusterMarkers();
      clearTrailMarkers();
      switchBaseLayer(map, layers.base);
      if (layers.waymarked) addWaymarked(map); else removeWaymarked(map);
      if (layers.terrain) addTerrain(map); else removeTerrain(map);
    });
  }, [layers, mapLoaded, whenStyleReady, switchBaseLayer, addWaymarked, removeWaymarked, addTerrain, removeTerrain, clearClusterMarkers, clearTrailMarkers]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    whenStyleReady(map, () => {
      if (terrain3d && map.getSource('terrain-dem')) {
        map.setTerrain({ source: 'terrain-dem', exaggeration: 1.5 });
      } else {
        try { map.setTerrain(null); } catch { /* safe no-op */ }
      }
    });
  }, [terrain3d, mapLoaded, whenStyleReady]);

  // Hover sync: highlight the matching trail marker when hoveredTrailSlug changes
  useEffect(() => {
    if (!mapLoaded) return;
    trailMarkersRef.current.forEach((marker: maplibregl.Marker, slug: string) => {
      const el = marker.getElement();
      if (slug === hoveredTrailSlug) {
        el.style.transform = 'rotate(-45deg) scale(1.1)';
        el.style.filter = 'brightness(1.2)';
      } else {
        el.style.transform = slug === selectedTrailSlug ? 'rotate(-45deg) scale(1.1)' : 'rotate(-45deg)';
        el.style.filter = '';
      }
    });
  }, [hoveredTrailSlug, selectedTrailSlug, mapLoaded]);

  // -------------------------------------------------------------------------
  // Control handlers
  // -------------------------------------------------------------------------

  function fitToTrails(map: Map) {
    if (trails.length === 0) return;
    const lngs = trails.map((t) => t.startCoords[0]);
    const lats = trails.map((t) => t.startCoords[1]);
    map.fitBounds(
      [
        [Math.min(...lngs), Math.min(...lats)],
        [Math.max(...lngs), Math.max(...lats)],
      ],
      { padding: 60 }
    );
  }

  const handleResetView = () => {
    mapRef.current?.flyTo({ center: DEFAULT_CENTER, zoom: DEFAULT_ZOOM });
  };

  const handleNearMe = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation is not supported by your browser.', 'warning');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const map = mapRef.current;
        if (!map) return;
        const { longitude, latitude } = pos.coords;

        userMarkerRef.current?.remove();
        if (accuracyLayerAddedRef.current) {
          if (map.getLayer('accuracy-circle')) map.removeLayer('accuracy-circle');
          if (map.getSource('accuracy-source')) map.removeSource('accuracy-source');
        }

        if (!map.getSource('accuracy-source')) {
          map.addSource('accuracy-source', {
            type: 'geojson',
            data: {
              type: 'Feature',
              geometry: { type: 'Point', coordinates: [longitude, latitude] },
              properties: {},
            },
          });
        } else {
          (map.getSource('accuracy-source') as GeoJSONSource).setData({
            type: 'Feature',
            geometry: { type: 'Point', coordinates: [longitude, latitude] },
            properties: {},
          });
        }
        if (!map.getLayer('accuracy-circle')) {
          map.addLayer({
            id: 'accuracy-circle',
            type: 'circle',
            source: 'accuracy-source',
            paint: {
              'circle-radius': 20,
              'circle-color': '#3b82f6',
              'circle-opacity': 0.15,
              'circle-stroke-width': 1,
              'circle-stroke-color': '#3b82f6',
            },
          });
        }
        accuracyLayerAddedRef.current = true;

        const el = document.createElement('div');
        el.className = 'w-4 h-4 rounded-full bg-blue-600 border-2 border-white shadow-lg';
        userMarkerRef.current = new maplibregl.Marker({ element: el })
          .setLngLat([longitude, latitude])
          .addTo(map);

        map.flyTo({ center: [longitude, latitude], zoom: 13 });
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          showToast('Location permission denied.', 'error');
        } else {
          showToast('Could not get your location.', 'error');
        }
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleFitToTrails = () => {
    const map = mapRef.current;
    if (!map) return;
    fitToTrails(map);
  };

  const handleTerrain3dToggle = () => {
    if (!layers.terrain) {
      setLayers((prev) => ({ ...prev, terrain: true }));
      setTerrain3d(true);
    } else {
      setTerrain3d((prev) => !prev);
    }
  };

  // -------------------------------------------------------------------------
  // Difficulty counts for the legend
  // -------------------------------------------------------------------------

  const difficultyCounts = trails.reduce<Record<Difficulty, number>>(
    (acc, t) => {
      acc[t.difficulty] = (acc[t.difficulty] ?? 0) + 1;
      return acc;
    },
    { Easy: 0, Moderate: 0, Hard: 0, Expert: 0 }
  );

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  if (loadFailed) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 ${className}`}
        style={{ height }}
      >
        <div className="text-center p-6">
          <div className="text-4xl mb-3">🗺️</div>
          <p className="text-gray-700 dark:text-gray-300 font-medium mb-1">
            Map failed to load
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-xs mb-4">
            Check the browser console for the exact error. The map tiles are
            served by OpenFreeMap — no API key required.
          </p>
          <button
            onClick={() => {
              setLoadFailed(false);
              setMapLoaded(false);
              setMountKey((k) => k + 1);
            }}
            className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        height: height,
        minHeight: '400px',
        overflow: 'hidden',
      }}
    >
      {/* Map canvas container */}
      <div
        ref={containerRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        role="region"
        aria-label="Trail map"
      />

      {/* Global styles for marker animations */}
      <style>{`
        @keyframes trail-pulse-ring {
          0% { box-shadow: 0 0 0 0 rgba(255,255,255,0.6); }
          70% { box-shadow: 0 0 0 10px rgba(255,255,255,0); }
          100% { box-shadow: 0 0 0 0 rgba(255,255,255,0); }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="trail-pulse-ring"] { animation: none !important; }
        }
      `}</style>

      {mapLoaded && (
        <>
          {/* Custom controls – top-left */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
            {[
              { icon: <RotateCcw className="w-4 h-4" />, label: 'Reset to India-Nepal view', onClick: handleResetView },
              { icon: <LocateFixed className="w-4 h-4" />, label: 'Zoom to my location', onClick: handleNearMe },
              { icon: <Maximize2 className="w-4 h-4" />, label: 'Fit all visible trails', onClick: handleFitToTrails },
              {
                icon: <Mountain className="w-4 h-4" />,
                label: terrain3d ? 'Disable 3D terrain' : 'Enable 3D terrain',
                onClick: handleTerrain3dToggle,
                active: terrain3d,
              },
            ].map(({ icon, label, onClick, active }) => (
              <button
                key={label}
                onClick={onClick}
                title={label}
                aria-label={label}
                className={`w-9 h-9 flex items-center justify-center rounded-lg border shadow-sm transition-colors ${
                  active
                    ? 'bg-forest-600 border-forest-700 text-white'
                    : 'bg-[var(--card)] border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-forest-400'
                }`}
              >
                {icon}
              </button>
            ))}
          </div>

          {/* Layer switcher – top-right below navigation */}
          {showLayerSwitcher && (
            <div className="absolute top-24 right-2 z-10">
              <button
                onClick={() => setLayerSwitcherOpen((o) => !o)}
                aria-label={layerSwitcherOpen ? 'Close layer switcher' : 'Open layer switcher'}
                aria-expanded={layerSwitcherOpen}
                className="w-9 h-9 flex items-center justify-center bg-[var(--card)] border border-[var(--border)] shadow-sm rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] hover:border-forest-400 transition-colors"
              >
                <Layers className="w-4 h-4" />
              </button>

              {layerSwitcherOpen && (
                <div
                  className="absolute right-0 top-9 bg-[var(--card)] border border-[var(--border)] shadow-lg rounded-xl p-3 w-52 text-sm"
                  role="dialog"
                  aria-label="Map layer switcher"
                >
                  <p className="font-semibold text-[var(--card-fg)] mb-2">
                    Base layer
                  </p>
                  {(
                    [
                      { id: 'openfreemap', label: 'OpenFreeMap (default)' },
                      { id: 'opentopomap', label: 'OpenTopoMap' },
                      { id: 'esri-satellite', label: 'Esri Satellite' },
                    ] as { id: BaseLayerId; label: string }[]
                  ).map(({ id, label }) => (
                    <label
                      key={id}
                      className="flex items-center gap-2 py-1 cursor-pointer text-[var(--muted)] hover:text-[var(--card-fg)]"
                    >
                      <input
                        type="radio"
                        name="base-layer"
                        value={id}
                        checked={layers.base === id}
                        onChange={() => setLayers((prev) => ({ ...prev, base: id }))}
                        aria-label={`Use ${label} as base layer`}
                        className="accent-green-700"
                      />
                      {label}
                    </label>
                  ))}

                  <hr className="my-2 border-[var(--border)]" />
                  <p className="font-semibold text-[var(--card-fg)] mb-2">
                    Overlays
                  </p>

                  {(
                    [
                      { key: 'waymarked' as OverlayKey, label: 'Waymarked Trails' },
                      { key: 'terrain' as OverlayKey, label: 'Hillshade / Terrain' },
                    ]
                  ).map(({ key, label }) => (
                    <label
                      key={key}
                      className="flex items-center gap-2 py-1 cursor-pointer text-[var(--muted)] hover:text-[var(--card-fg)]"
                    >
                      <input
                        type="checkbox"
                        checked={layers[key]}
                        onChange={(e) =>
                          setLayers((prev) => ({ ...prev, [key]: e.target.checked }))
                        }
                        aria-label={`Toggle ${label} overlay`}
                        className="accent-green-700"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Difficulty legend with counts */}
          <div className="absolute bottom-16 left-2 z-10 bg-[var(--card)] border border-[var(--border)] shadow-sm rounded-lg px-2 py-1.5 text-xs space-y-0.5">
            {(Object.entries(DIFFICULTY_COLORS) as [Difficulty, string][]).map(
              ([diff, color]) => (
                <div key={diff} className="flex items-center gap-1.5">
                  <span
                    className="w-3 h-3 rounded-full inline-block"
                    style={{ backgroundColor: color }}
                    aria-hidden="true"
                  />
                  <span className="text-[var(--muted)]">
                    {diff}{difficultyCounts[diff] > 0 ? ` (${difficultyCounts[diff]})` : ''}
                  </span>
                </div>
              )
            )}
          </div>
        </>
      )}
    </div>
  );
}

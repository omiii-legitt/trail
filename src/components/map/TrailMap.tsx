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
  CircleLayerSpecification,
  SymbolLayerSpecification,
} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { RotateCcw, LocateFixed, Maximize2, Mountain, Layers } from 'lucide-react';
import type { Trail, Difficulty } from '@/types/trail';
import { useToast } from '@/components/ui/Toast';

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
// Cluster max zoom
// ---------------------------------------------------------------------------
const CLUSTER_MAX_ZOOM = 10;

// ---------------------------------------------------------------------------
// Native layer specs (pure functions — testable without a live Map)
// ---------------------------------------------------------------------------

/** Returns the circle layer spec for trail clusters. */
export function buildClusterCircleLayerSpec(): CircleLayerSpecification {
  return {
    id: 'trails-cluster-circle',
    type: 'circle',
    source: 'trails-source',
    filter: ['has', 'point_count'],
    paint: {
      'circle-color': '#166534',
      'circle-radius': ['step', ['get', 'point_count'], 16, 10, 20, 30, 24],
      'circle-stroke-width': 2,
      'circle-stroke-color': '#ffffff',
    },
  } as CircleLayerSpecification;
}

/** Returns the symbol layer spec for cluster count labels. */
export function buildClusterLabelLayerSpec(): SymbolLayerSpecification {
  return {
    id: 'trails-cluster-label',
    type: 'symbol',
    source: 'trails-source',
    filter: ['has', 'point_count'],
    layout: {
      'text-field': '{point_count_abbreviated}',
      'text-font': ['Noto Sans Bold'],
      'text-size': 12,
      'text-allow-overlap': true,
    },
    paint: {
      'text-color': '#ffffff',
      'text-halo-color': '#166534',
      'text-halo-width': 1,
    },
  } as SymbolLayerSpecification;
}

/** Returns the circle layer spec for individual trail pins. */
export function buildTrailLayerSpec(): CircleLayerSpecification {
  return {
    id: 'trails-pin',
    type: 'circle',
    source: 'trails-source',
    filter: ['!', ['has', 'point_count']],
    paint: {
      'circle-color': [
        'match', ['get', 'difficulty'],
        'Easy', DIFFICULTY_COLORS.Easy,
        'Moderate', DIFFICULTY_COLORS.Moderate,
        'Hard', DIFFICULTY_COLORS.Hard,
        'Expert', DIFFICULTY_COLORS.Expert,
        '#166534',
      ],
      'circle-radius': [
        'case',
        ['boolean', ['feature-state', 'selected'], false], 11,
        ['case', ['boolean', ['feature-state', 'hover'], false], 9, 7],
      ],
      'circle-stroke-width': [
        'case',
        ['boolean', ['feature-state', 'selected'], false], 3, 2,
      ],
      'circle-stroke-color': '#ffffff',
    },
  } as CircleLayerSpecification;
}

// ---------------------------------------------------------------------------
// Reduced motion check
// ---------------------------------------------------------------------------
function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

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
      id: t.slug, // numeric feature ID needed for feature-state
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

  // Track layersRef for use inside moveend callback (avoids stale closure)
  const layersRef = useRef<LayerState>({ base: 'openfreemap', waymarked: false, terrain: false });
  // Refs for callbacks so event listeners never capture stale props
  const onTrailHoverRef = useRef<((slug: string | null) => void) | undefined>(undefined);
  const onTrailSelectRef = useRef<((slug: string) => void) | undefined>(undefined);

  // Track the currently hovered/selected feature IDs for feature-state cleanup
  const hoveredFeatureIdRef = useRef<string | null>(null);
  const selectedFeatureIdRef = useRef<string | null>(null);

  // Whether interaction listeners have been added (add once, not per style.load)
  const interactionsSetupRef = useRef(false);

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
  const loadFiredRef = useRef(false);
  const styleReadyRef = useRef(false);
  const styleQueue = useRef<Array<() => void>>([]);

  // Keep layersRef in sync for use in callbacks
  useEffect(() => {
    layersRef.current = layers;
  }, [layers]);

  // Keep callback refs in sync so event closures always call the latest function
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
  // Setup interaction listeners (called once after layers are first created)
  // -------------------------------------------------------------------------

  const setupInteractions = useCallback((map: Map) => {
    if (interactionsSetupRef.current) return;
    interactionsSetupRef.current = true;

    // Hover on individual trail pins
    map.on('mouseenter', 'trails-pin', (e) => {
      map.getCanvas().style.cursor = 'pointer';
      const feature = e.features?.[0];
      if (!feature) return;
      const featureId = feature.properties?.slug as string | undefined;
      if (!featureId) return;

      // Clear previous hover
      if (hoveredFeatureIdRef.current && hoveredFeatureIdRef.current !== featureId) {
        map.setFeatureState(
          { source: 'trails-source', id: hoveredFeatureIdRef.current },
          { hover: false }
        );
      }
      hoveredFeatureIdRef.current = featureId;
      map.setFeatureState(
        { source: 'trails-source', id: featureId },
        { hover: true }
      );
      onTrailHoverRef.current?.(featureId);
    });

    map.on('mouseleave', 'trails-pin', () => {
      map.getCanvas().style.cursor = '';
      if (hoveredFeatureIdRef.current) {
        map.setFeatureState(
          { source: 'trails-source', id: hoveredFeatureIdRef.current },
          { hover: false }
        );
        hoveredFeatureIdRef.current = null;
      }
      onTrailHoverRef.current?.(null);
    });

    // Hover on cluster circles
    map.on('mouseenter', 'trails-cluster-circle', () => {
      map.getCanvas().style.cursor = 'pointer';
    });
    map.on('mouseleave', 'trails-cluster-circle', () => {
      map.getCanvas().style.cursor = '';
    });

    // Click on cluster: zoom to expansion zoom
    map.on('click', 'trails-cluster-circle', (e) => {
      const feature = e.features?.[0];
      if (!feature) return;
      const clusterId = feature.properties?.cluster_id as number;
      const source = map.getSource('trails-source') as GeoJSONSource;
      source.getClusterExpansionZoom(clusterId).then((zoom) => {
        const coords = (feature.geometry as GeoJSON.Point).coordinates as [number, number];
        map.easeTo({ center: coords, zoom: zoom ?? map.getZoom() + 2, duration: 600 });
      }).catch(() => {});
    });

    // Click on individual trail pin
    map.on('click', 'trails-pin', (e) => {
      const feature = e.features?.[0];
      if (!feature) return;
      const slug = feature.properties?.slug as string | undefined;
      if (!slug) return;
      const coords = (feature.geometry as GeoJSON.Point).coordinates as [number, number];

      // Update selected feature-state
      if (selectedFeatureIdRef.current) {
        map.setFeatureState(
          { source: 'trails-source', id: selectedFeatureIdRef.current },
          { selected: false }
        );
      }
      selectedFeatureIdRef.current = slug;
      map.setFeatureState(
        { source: 'trails-source', id: slug },
        { selected: true }
      );

      onTrailSelectRef.current?.(slug);
      map.flyTo({ center: coords, zoom: 12, duration: prefersReducedMotion() ? 0 : 700 });
    });

    // Sanity-check: log first cluster coordinates on idle
    map.once('idle', () => {
      const clusters = map.querySourceFeatures('trails-source', {
        filter: ['has', 'point_count'],
      });
      if (clusters.length > 0) {
        const first = clusters[0];
        const coords = (first.geometry as GeoJSON.Point).coordinates;
        console.log(
          '[TrailMap] First cluster at:', coords,
          '(Kedarkantha expected near [78.5, 31.0])'
        );
      }
    });
  }, []);

  // -------------------------------------------------------------------------
  // Trail source + native layers
  // -------------------------------------------------------------------------

  const setupTrailLayers = useCallback(
    (map: Map) => {
      if (!map.isStyleLoaded()) return;
      const geojson = trailsToGeoJSON(trails);

      // Idempotent: update data if source already exists
      if (map.getSource('trails-source')) {
        (map.getSource('trails-source') as GeoJSONSource).setData(geojson);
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
        // Promote slug to feature id so setFeatureState works
        promoteId: 'slug',
      });

      // Layer 1: cluster circles
      if (!map.getLayer('trails-cluster-circle')) {
        map.addLayer(buildClusterCircleLayerSpec());
      }

      // Layer 2: cluster count labels
      if (!map.getLayer('trails-cluster-label')) {
        map.addLayer(buildClusterLabelLayerSpec());
      }

      // Layer 3: individual trail pins
      if (!map.getLayer('trails-pin')) {
        map.addLayer(buildTrailLayerSpec());
      }

      // Set up interactions once (not per style reload)
      setupInteractions(map);
    },
    [trails, setupInteractions]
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
    };

    const onStyleLoad = () => {
      if (!map.isStyleLoaded()) return;
      styleReadyRef.current = true;

      // Reset interactions flag so they can be re-registered after style change
      interactionsSetupRef.current = false;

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
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
        resizeObserverRef.current = null;
      }
      map.off('load', onLoad);
      map.off('style.load', onStyleLoad);
      map.remove();
      mapRef.current = null;
      loadFiredRef.current = false;
      styleReadyRef.current = false;
      styleQueue.current = [];
      accuracyLayerAddedRef.current = false;
      interactionsSetupRef.current = false;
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
      setupTrailLayers(map);
    });
    if (fitBoundsOnTrailsChange && trails.length > 0) {
      const lngs = trails.map((t) => t.startCoords[0]);
      const lats = trails.map((t) => t.startCoords[1]);
      map.fitBounds(
        [[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]],
        { padding: 60 }
      );
    }
  }, [trails, mapLoaded, fitBoundsOnTrailsChange, setupTrailLayers, whenStyleReady]);

  // Selected trail: update route and feature-state
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    const slug = selectedTrailSlug;
    whenStyleReady(map, () => {
      setupSelectedRoute(map, slug);

      // Update feature-state for the selected trail
      if (selectedFeatureIdRef.current && selectedFeatureIdRef.current !== slug) {
        try {
          map.setFeatureState(
            { source: 'trails-source', id: selectedFeatureIdRef.current },
            { selected: false }
          );
        } catch { /* safe — source may not exist yet */ }
      }
      if (slug) {
        try {
          map.setFeatureState(
            { source: 'trails-source', id: slug },
            { selected: true }
          );
        } catch { /* safe */ }
        selectedFeatureIdRef.current = slug;
      } else {
        selectedFeatureIdRef.current = null;
      }
    });
  }, [selectedTrailSlug, mapLoaded, setupSelectedRoute, whenStyleReady]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('trailmap-base-layer', layers.base);
    }
    whenStyleReady(map, () => {
      switchBaseLayer(map, layers.base);
      if (layers.waymarked) addWaymarked(map); else removeWaymarked(map);
      if (layers.terrain) addTerrain(map); else removeTerrain(map);
    });
  }, [layers, mapLoaded, whenStyleReady, switchBaseLayer, addWaymarked, removeWaymarked, addTerrain, removeTerrain]);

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

  // Hover sync: set feature-state for the hovered trail from the list panel
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;
    // Clear previous list hover
    if (hoveredFeatureIdRef.current) {
      try {
        map.setFeatureState(
          { source: 'trails-source', id: hoveredFeatureIdRef.current },
          { hover: false }
        );
      } catch { /* safe */ }
      hoveredFeatureIdRef.current = null;
    }
    if (hoveredTrailSlug) {
      try {
        map.setFeatureState(
          { source: 'trails-source', id: hoveredTrailSlug },
          { hover: true }
        );
        hoveredFeatureIdRef.current = hoveredTrailSlug;
      } catch { /* safe */ }
    }
  }, [hoveredTrailSlug, mapLoaded]);

  // -------------------------------------------------------------------------
  // Control handlers
  // -------------------------------------------------------------------------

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
    if (!map || trails.length === 0) return;
    const lngs = trails.map((t) => t.startCoords[0]);
    const lats = trails.map((t) => t.startCoords[1]);
    map.fitBounds(
      [[Math.min(...lngs), Math.min(...lats)], [Math.max(...lngs), Math.max(...lats)]],
      { padding: 60 }
    );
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
  // Control button definitions (computed before render, not inside JSX)
  // -------------------------------------------------------------------------

  const controlButtons = [
    { icon: <RotateCcw className="w-4 h-4" />, label: 'Reset to India-Nepal view', onClick: handleResetView, active: false },
    { icon: <LocateFixed className="w-4 h-4" />, label: 'Zoom to my location', onClick: handleNearMe, active: false },
    { icon: <Maximize2 className="w-4 h-4" />, label: 'Fit all visible trails', onClick: handleFitToTrails, active: false },
    {
      icon: <Mountain className="w-4 h-4" />,
      label: terrain3d ? 'Disable 3D terrain' : 'Enable 3D terrain',
      onClick: handleTerrain3dToggle,
      active: terrain3d,
    },
  ];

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

      {/* Global styles for selected trail pulse marker */}
      <style>{`
        .trail-pulse-marker {
          width: 20px;
          height: 20px;
          position: relative;
          pointer-events: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .trail-pulse-marker::before,
          .trail-pulse-marker::after {
            animation: none;
            opacity: 0.3;
          }
        }
      `}</style>

      {mapLoaded && (
        <>
          {/* Custom controls – top-left */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 z-10">
            {/* Event handlers in controlButtons reference mapRef for map operations — this is intentional */}
            {/* eslint-disable-next-line react-hooks/refs */}
            {controlButtons.map(({ icon, label, onClick, active }) => (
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

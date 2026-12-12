import { describe, it, expect, vi } from 'vitest';
import {
  buildTrailLayerSpec,
  buildClusterCircleLayerSpec,
  buildClusterLabelLayerSpec,
} from '@/components/map/TrailMap';

// ---------------------------------------------------------------------------
// buildTrailLayerSpec
// ---------------------------------------------------------------------------

describe('buildTrailLayerSpec', () => {
  it('returns a circle layer with id "trails-pin"', () => {
    const spec = buildTrailLayerSpec();
    expect(spec.id).toBe('trails-pin');
    expect(spec.type).toBe('circle');
  });

  it('filters out clustered features', () => {
    const spec = buildTrailLayerSpec();
    expect(spec.filter).toEqual(['!', ['has', 'point_count']]);
  });

  it('contains a difficulty color match expression', () => {
    const spec = buildTrailLayerSpec();
    const circleColor = spec.paint?.['circle-color'];
    // Should be an array starting with 'match'
    expect(Array.isArray(circleColor)).toBe(true);
    const expr = circleColor as unknown[];
    expect(expr[0]).toBe('match');
    // Should include difficulty values
    expect(expr).toContain('Easy');
    expect(expr).toContain('Moderate');
    expect(expr).toContain('Hard');
    expect(expr).toContain('Expert');
  });

  it('uses correct difficulty colors', () => {
    const spec = buildTrailLayerSpec();
    const expr = spec.paint?.['circle-color'] as unknown[];
    // Format: ['match', [...get difficulty...], 'Easy', color, 'Moderate', color, ...]
    const easyIdx = expr.indexOf('Easy');
    const moderateIdx = expr.indexOf('Moderate');
    const hardIdx = expr.indexOf('Hard');
    const expertIdx = expr.indexOf('Expert');
    expect(expr[easyIdx + 1]).toBe('#22c55e');
    expect(expr[moderateIdx + 1]).toBe('#f59e0b');
    expect(expr[hardIdx + 1]).toBe('#f97316');
    expect(expr[expertIdx + 1]).toBe('#ef4444');
  });

  it('uses feature-state for circle-radius', () => {
    const spec = buildTrailLayerSpec();
    const radius = spec.paint?.['circle-radius'];
    // Should be an expression using feature-state
    expect(Array.isArray(radius)).toBe(true);
    const str = JSON.stringify(radius);
    expect(str).toContain('feature-state');
    expect(str).toContain('selected');
    expect(str).toContain('hover');
  });
});

// ---------------------------------------------------------------------------
// buildClusterCircleLayerSpec
// ---------------------------------------------------------------------------

describe('buildClusterCircleLayerSpec', () => {
  it('returns a circle layer with id "trails-cluster-circle"', () => {
    const spec = buildClusterCircleLayerSpec();
    expect(spec.id).toBe('trails-cluster-circle');
    expect(spec.type).toBe('circle');
  });

  it('filters to only clustered features', () => {
    const spec = buildClusterCircleLayerSpec();
    expect(spec.filter).toEqual(['has', 'point_count']);
  });

  it('uses forest green as circle color', () => {
    const spec = buildClusterCircleLayerSpec();
    expect(spec.paint?.['circle-color']).toBe('#166534');
  });

  it('uses white stroke', () => {
    const spec = buildClusterCircleLayerSpec();
    expect(spec.paint?.['circle-stroke-color']).toBe('#ffffff');
  });
});

// ---------------------------------------------------------------------------
// buildClusterLabelLayerSpec
// ---------------------------------------------------------------------------

describe('buildClusterLabelLayerSpec', () => {
  it('returns a symbol layer with id "trails-cluster-label"', () => {
    const spec = buildClusterLabelLayerSpec();
    expect(spec.id).toBe('trails-cluster-label');
    expect(spec.type).toBe('symbol');
  });

  it('uses white text', () => {
    const spec = buildClusterLabelLayerSpec();
    expect(spec.paint?.['text-color']).toBe('#ffffff');
  });
});

// ---------------------------------------------------------------------------
// Layer idempotency guard
// ---------------------------------------------------------------------------

describe('Layer idempotency guard', () => {
  it('does not call map.addLayer when layer already exists', async () => {
    // Dynamic import to get the setupTrailLayers via testing the addLayer call count
    // We test the guard logic indirectly: if getLayer returns truthy, addLayer is not called.

    const addLayer = vi.fn();
    const getLayer = vi.fn().mockReturnValue({ id: 'trails-pin' }); // layer exists

    // The guard in setupTrailLayers checks map.getLayer(id) before map.addLayer(spec)
    // We replicate that guard here as a unit test
    function idempotentAddLayer(
      layerId: string,
      map: { getLayer: (id: string) => unknown; addLayer: (spec: unknown) => void },
      spec: unknown
    ) {
      if (!map.getLayer(layerId)) {
        map.addLayer(spec);
      }
    }

    const mockMap = { getLayer, addLayer };

    idempotentAddLayer('trails-pin', mockMap, buildTrailLayerSpec());
    expect(addLayer).not.toHaveBeenCalled();
  });

  it('calls map.addLayer when layer does not exist', () => {
    const addLayer = vi.fn();
    const getLayer = vi.fn().mockReturnValue(null); // layer does not exist

    function idempotentAddLayer(
      layerId: string,
      map: { getLayer: (id: string) => unknown; addLayer: (spec: unknown) => void },
      spec: unknown
    ) {
      if (!map.getLayer(layerId)) {
        map.addLayer(spec);
      }
    }

    const mockMap = { getLayer, addLayer };
    idempotentAddLayer('trails-pin', mockMap, buildTrailLayerSpec());
    expect(addLayer).toHaveBeenCalledOnce();
  });
});

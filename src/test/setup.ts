import '@testing-library/jest-dom';
import { vi } from 'vitest';

// ---------------------------------------------------------------------------
// Mock maplibre-gl
// ---------------------------------------------------------------------------

vi.mock('maplibre-gl', () => {
  // Must use class/function syntax so `new` works
  class NavigationControl {}
  class ScaleControl {}
  class AttributionControl {}

  class Popup {
    setLngLat() { return this; }
    setHTML() { return this; }
    addTo() { return this; }
    remove() {}
  }

  class Marker {
    setLngLat() { return this; }
    addTo() { return this; }
    remove() {}
  }

  class Map {
    on = vi.fn();
    off = vi.fn();
    remove = vi.fn();
    setStyle = vi.fn();
    getCanvas = vi.fn(() => ({ style: {} }));
    addControl = vi.fn();
    addSource = vi.fn();
    removeSource = vi.fn();
    getSource = vi.fn(() => null);
    addLayer = vi.fn();
    removeLayer = vi.fn();
    getLayer = vi.fn(() => null);
    getStyle = vi.fn(() => ({ layers: [] }));
    getTerrain = vi.fn(() => null);
    setTerrain = vi.fn();
    fitBounds = vi.fn();
    flyTo = vi.fn();
    easeTo = vi.fn();
  }

  return {
    Map,
    NavigationControl,
    ScaleControl,
    AttributionControl,
    Popup,
    Marker,
    setWorkerUrl: vi.fn(),
    default: { Map, NavigationControl, ScaleControl, AttributionControl, Popup, Marker },
  };
});

// ---------------------------------------------------------------------------
// Mock next/navigation
// ---------------------------------------------------------------------------

vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    prefetch: vi.fn(),
    refresh: vi.fn(),
  })),
  useSearchParams: vi.fn(() => ({
    get: vi.fn(() => null),
    getAll: vi.fn(() => []),
    has: vi.fn(() => false),
    toString: vi.fn(() => ''),
  })),
  usePathname: vi.fn(() => '/'),
  notFound: vi.fn(),
}));

/**
 * Tests for the whenStyleReady helper logic embedded in TrailMap.
 * We test the behaviour in isolation using plain objects that mirror the
 * Map interface we care about.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

// ---------------------------------------------------------------------------
// Minimal inline implementation matching TrailMap's whenStyleReady
// (extracted so we can unit-test without rendering a full React component)
// ---------------------------------------------------------------------------
function makeHelper() {
  let styleReady = false;
  const queue: Array<() => void> = [];

  function onStyleLoad() {
    styleReady = true;
    const fns = queue.splice(0);
    fns.forEach((fn) => {
      try { fn(); }
      catch (err) { console.error('[whenStyleReady] queued mutation error:', (err as Error).message); }
    });
  }

  function whenStyleReady(isLoaded: () => boolean, fn: () => void) {
    const run = () => {
      try { fn(); }
      catch (err) { console.error('[whenStyleReady] style mutation error:', (err as Error).message, err); }
    };
    if (isLoaded() && styleReady) {
      run();
    } else {
      if (!queue.includes(fn)) queue.push(fn);
    }
  }

  return { whenStyleReady, onStyleLoad, queue, setReady: (v: boolean) => { styleReady = v; } };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('whenStyleReady helper', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('(a) queues the call when isStyleLoaded returns false and does not throw', () => {
    const { whenStyleReady, queue } = makeHelper();
    const fn = vi.fn();

    // Style is NOT loaded yet
    expect(() => whenStyleReady(() => false, fn)).not.toThrow();
    expect(fn).not.toHaveBeenCalled();
    expect(queue).toHaveLength(1);
  });

  it('(a) runs the queued call after a simulated style.load', () => {
    const { whenStyleReady, onStyleLoad, queue } = makeHelper();
    const fn = vi.fn();

    whenStyleReady(() => false, fn);
    expect(fn).not.toHaveBeenCalled();
    expect(queue).toHaveLength(1);

    // Simulate style.load
    onStyleLoad();

    expect(fn).toHaveBeenCalledOnce();
    expect(queue).toHaveLength(0);
  });

  it('(a) deduplicates the same function reference in the queue', () => {
    const { whenStyleReady, onStyleLoad } = makeHelper();
    const fn = vi.fn();

    whenStyleReady(() => false, fn);
    whenStyleReady(() => false, fn); // same ref — should NOT double-queue

    onStyleLoad();

    expect(fn).toHaveBeenCalledOnce();
  });

  it('(b) catches and logs a thrown error inside the helper, does not rethrow', () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { whenStyleReady, setReady } = makeHelper();
    setReady(true);

    const boom = () => { throw new Error('style mutation blew up'); };

    // Should not throw even though fn throws
    expect(() => whenStyleReady(() => true, boom)).not.toThrow();
    expect(errSpy).toHaveBeenCalled();
    const args = errSpy.mock.calls[0].join(' ');
    expect(args).toContain('style mutation blew up');
  });

  it('(b) catches and logs errors thrown by queued functions after style.load', () => {
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { whenStyleReady, onStyleLoad } = makeHelper();

    const boom = () => { throw new Error('queued boom'); };
    whenStyleReady(() => false, boom);

    expect(() => onStyleLoad()).not.toThrow();
    expect(errSpy).toHaveBeenCalled();
    const args = errSpy.mock.calls[0].join(' ');
    expect(args).toContain('queued boom');
  });

  it('(c) switching styles twice quickly does not throw', () => {
    const { whenStyleReady, onStyleLoad, setReady } = makeHelper();
    const fn1 = vi.fn();
    const fn2 = vi.fn();

    // First style switch — style becomes unready
    setReady(false);
    expect(() => whenStyleReady(() => false, fn1)).not.toThrow();

    // Second style switch before first finishes — queue fn2
    expect(() => whenStyleReady(() => false, fn2)).not.toThrow();

    // style.load fires (for the second style)
    onStyleLoad();

    expect(fn1).toHaveBeenCalledOnce();
    expect(fn2).toHaveBeenCalledOnce();
  });

  it('runs immediately when style is already loaded', () => {
    const { whenStyleReady, setReady } = makeHelper();
    setReady(true);
    const fn = vi.fn();

    whenStyleReady(() => true, fn);

    expect(fn).toHaveBeenCalledOnce();
  });
});

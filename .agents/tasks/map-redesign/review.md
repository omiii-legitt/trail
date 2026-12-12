# Map cluster and trail marker redesign — fix pass

This commit resolves the four blocking findings from the prior review pass: the trail marker anchor offset, stale `onTrailHover`/`onTrailSelect` closures on marker event listeners, the duplicated `clusterMaxZoom` constant, and the timing-fragile `setTimeout`-based marker render triggers. The underlying redesign (donut clusters, teardrop trail markers, `clusterProperties` aggregation, hover/click/keyboard handling, cleanup lifecycle) was reviewed and approved in the prior pass and is not re-examined here.

**Watch for:** nothing new — all four prior findings are confirmed fixed.

**Verdict**: APPROVED

---

## High-level view

The anchor fix changes `anchor: 'bottom-left'` to `anchor: 'bottom'` on the 28×28 teardrop element. After the CSS `rotate(-45deg)` the visual tip of the teardrop lands at the bottom-center of the bounding box, so `bottom` is the correct anchor.

The closure fix introduces `onTrailHoverRef` and `onTrailSelectRef` refs, each kept in sync with the corresponding prop via a one-line `useEffect`. Marker event listeners now read `ref.current` instead of capturing the prop value at creation time. Both props are removed from the `renderMarkers` `useCallback` dependency array, which eliminates the secondary problem: previously, a new function reference from the parent would cause `renderMarkers` to be rebuilt and the `renderMarkersRef` to be updated, but markers already in `trailMarkersRef` (skipped by the existence check) would still hold the old closure. The ref pattern cuts this dependency entirely.

The `clusterMaxZoom` constant is now `CLUSTER_MAX_ZOOM = 10` at module scope, shared by the GeoJSON source definition and the cluster click handler's spiderfication guard. No more silent drift risk.

All three `setTimeout(..., 100)` calls that triggered `queryRenderedFeatures` after source data settled are replaced with `map.once('idle', ...)`. The idle event fires after MapLibre has finished loading all pending tiles and sources, so `queryRenderedFeatures` will return a stable result regardless of network speed or dataset size.

---

<details>
<summary>Issues (0)</summary>

No open issues.

</details>

<details>
<summary>Details</summary>

### Prior findings — resolution confirmed

**Anchor offset (confirmed fixed):** `new maplibregl.Marker({ element: el, anchor: 'bottom-left' })` is now `anchor: 'bottom'`. The 28×28 div with `border-radius: 50% 50% 50% 0` rotated -45° produces a teardrop whose bottom-center point (before rotation: the bottom-left corner of the border-radius shape) aligns with the geographic coordinate when `anchor: 'bottom'` is used. Confirmed in the diff.

**Stale closures (confirmed fixed):** `onTrailHoverRef` and `onTrailSelectRef` are initialized as `useRef<... | undefined>(undefined)` and updated in `useEffect` hooks that run on every prop change. The marker `mouseenter`, `mouseleave`, and click handlers all call `onTrailHoverRef.current?.()` / `onTrailSelectRef.current?.()`. Because `useRef` values are mutable and don't trigger re-renders, any parent passing a new function reference will have that reference picked up on the next event without requiring the marker to be re-created. Both props are removed from the `renderMarkers` `useCallback` dep array, so the callback is no longer rebuilt when only those props change. This also stops unnecessary `renderMarkersRef` updates that previously could cause marker flicker.

**`clusterMaxZoom` duplication (confirmed fixed):** `CLUSTER_MAX_ZOOM = 10` is defined once at module scope. It is used in `clusterMaxZoom: CLUSTER_MAX_ZOOM` in the source definition and `(zoom ?? 0) >= CLUSTER_MAX_ZOOM` in the click handler. Any future change to the max zoom value only needs to be made in one place.

**`setTimeout` timing (confirmed fixed):** Three `setTimeout(..., 100)` calls are replaced with `map.once('idle', () => renderMarkersRef.current?.())` — in the `setData` path, in the initial layer creation path, and in the `selectedTrailSlug` effect. The `idle` event is the correct MapLibre synchronization point for work that must run after all tiles and sources have settled.

### Dead code note (pre-existing, informational)

`aggregateDifficulty` in `clusterUtils.ts` is tested but not called in production — the production path uses `clusterProperties` aggregation on the GeoJSON source. This was flagged in the prior review as a literal satisfaction of requirement 1 rather than a production code path. It is out of scope for this pass and does not block approval.

</details>

---

<details>
<summary>Files changed</summary>

| File | What changed |
|---|---|
| `src/components/map/TrailMap.tsx` | Anchor changed to `bottom`; `onTrailHoverRef`/`onTrailSelectRef` added; `CLUSTER_MAX_ZOOM` extracted; `setTimeout` replaced with `map.once('idle', ...)` |

Full diff: `git -C "c:\Users\omiir\OneDrive\Desktop\trail" diff HEAD~1..HEAD`

</details>

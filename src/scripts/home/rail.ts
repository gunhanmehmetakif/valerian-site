// Drag-to-scroll for the review rail.
export function init(signal: AbortSignal): () => void {
  const rail = document.querySelector<HTMLElement>('[data-drag-rail]');
  if (!rail) return () => {};
  let start = 0;
  let left = 0;
  let dragging = false;
  rail.addEventListener(
    'pointerdown',
    (event) => {
      dragging = true;
      start = event.clientX;
      left = rail.scrollLeft;
      rail.setPointerCapture(event.pointerId);
    },
    { signal },
  );
  rail.addEventListener(
    'pointermove',
    (event) => {
      if (dragging) rail.scrollLeft = left - (event.clientX - start);
    },
    { signal },
  );
  rail.addEventListener(
    'pointerup',
    () => {
      dragging = false;
    },
    { signal },
  );
  rail.addEventListener(
    'pointercancel',
    () => {
      dragging = false;
    },
    { signal },
  );
  return () => {};
}

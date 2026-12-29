/**
 * Mouse/touch-only input. No camera, webcam, or gesture-recognition APIs.
 * The controller emits drag, tap, and zoom events for the 3D scene.
 */
export class PointerInputController extends EventTarget {
  constructor(element, { dragThreshold = 6 } = {}) {
    super();
    this.element = element;
    this.dragThreshold = dragThreshold;
    this.pointers = new Map();
    this.start = null;
    this.dragging = false;

    element.style.touchAction = "none";
    element.addEventListener("pointerdown", this.#down);
    element.addEventListener("pointermove", this.#move);
    element.addEventListener("pointerup", this.#up);
    element.addEventListener("pointercancel", this.#up);
    element.addEventListener("wheel", this.#wheel, { passive: true });
  }

  #down = (event) => {
    this.element.setPointerCapture?.(event.pointerId);
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (this.pointers.size === 1) {
      this.start = { x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY };
      this.dragging = false;
    }
    if (this.pointers.size === 2) {
      this.#pinchDistance = this.#distance();
    }
  };

  #move = (event) => {
    if (!this.pointers.has(event.pointerId)) return;
    const previous = this.pointers.get(event.pointerId);
    this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (this.pointers.size >= 2) {
      const distance = this.#distance();
      if (this.#pinchDistance) {
        this.dispatchEvent(new CustomEvent("zoom", { detail: { delta: this.#pinchDistance - distance, source: "pinch" } }));
      }
      this.#pinchDistance = distance;
      return;
    }

    if (!this.start) return;
    const dx = event.clientX - this.start.x;
    const dy = event.clientY - this.start.y;
    if (!this.dragging && Math.hypot(dx, dy) > this.dragThreshold) this.dragging = true;
    if (this.dragging) {
      this.dispatchEvent(new CustomEvent("drag", {
        detail: { dx: event.clientX - this.start.lastX, dy: event.clientY - this.start.lastY },
      }));
    }
    this.start.lastX = event.clientX;
    this.start.lastY = event.clientY;
  };

  #up = (event) => {
    if (!this.pointers.has(event.pointerId)) return;
    if (this.pointers.size === 1 && !this.dragging && this.start) {
      this.dispatchEvent(new CustomEvent("tap", { detail: { x: event.clientX, y: event.clientY } }));
    }
    this.pointers.delete(event.pointerId);
    if (this.pointers.size < 2) this.#pinchDistance = 0;
    if (this.pointers.size === 0) {
      this.start = null;
      this.dragging = false;
    }
  };

  #wheel = (event) => {
    this.dispatchEvent(new CustomEvent("zoom", { detail: { delta: event.deltaY, source: "wheel" } }));
  };

  #distance() {
    const [a, b] = [...this.pointers.values()];
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  }

  destroy() {
    this.element.removeEventListener("pointerdown", this.#down);
    this.element.removeEventListener("pointermove", this.#move);
    this.element.removeEventListener("pointerup", this.#up);
    this.element.removeEventListener("pointercancel", this.#up);
    this.element.removeEventListener("wheel", this.#wheel);
    this.pointers.clear();
  }
}

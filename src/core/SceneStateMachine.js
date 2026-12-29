export const SceneState = Object.freeze({
  INTRO_CARD: "INTRO_CARD",
  COUNTDOWN: "COUNTDOWN",
  LANTERN_2027: "LANTERN_2027",
  CRYSTAL_ALBUM: "CRYSTAL_ALBUM",
  MAGIC_RINGS: "MAGIC_RINGS",
  WATCH_STAGE: "WATCH_STAGE",
  FINALE: "FINALE",
});

const ORDER = Object.values(SceneState);

export class SceneStateMachine extends EventTarget {
  #state = SceneState.INTRO_CARD;
  #index = 0;

  get state() { return this.#state; }
  get index() { return this.#index; }

  transition(next, detail = {}) {
    if (!ORDER.includes(next)) throw new Error(`Unknown scene state: ${next}`);
    const previous = this.#state;
    this.#state = next;
    this.#index = ORDER.indexOf(next);
    this.dispatchEvent(new CustomEvent("change", {
      detail: { previous, current: next, index: this.#index, ...detail },
    }));
  }

  next(detail) {
    const nextIndex = Math.min(this.#index + 1, ORDER.length - 1);
    this.transition(ORDER[nextIndex], detail);
  }

  reset() {
    this.transition(SceneState.INTRO_CARD, { reset: true });
  }
}

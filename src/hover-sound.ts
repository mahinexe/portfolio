type SoundKind = "ui" | "tag" | "card" | "control";
type AudioContextWindow = Window & { webkitAudioContext?: typeof AudioContext };

const tagSelector = [
  ".project-filter",
  ".certification-filter",
  ".credential-category",
  ".hero-tags li",
  ".terminal-interest",
  ".project-category-list li",
  ".project-tech-list li",
  ".project-concept-list li",
  ".chip-grid span",
  ".edu-badge",
  ".project-featured-label",
  ".experience-organization-label",
  ".technology-option-category",
  ".technology-category"
].join(",");

const controlSelector = [
  ".menu-toggle",
  ".galaxy-control",
  ".project-details-button",
  ".project-dialog-close",
  ".gallery-lightbox-close",
  ".gallery-lightbox-nav",
  ".certification-dialog-close",
  ".certification-dialog-nav"
].join(",");

const interactiveSelector = [
  "a[href]",
  "button:not(:disabled)",
  "[role='button']",
  "[role='link']",
  "[tabindex]:not([tabindex='-1'])",
  "summary"
].join(",");

const cardSelector = [
  ".project",
  ".gallery-card",
  ".credential-card",
  ".edu-card",
  ".experience-card",
  ".terminal-card",
  ".profile-card",
  "article[class*='-card']",
  "[data-hover-sfx='card']"
].join(",");

let initialized = false;
let audioUnavailable = false;
let warnedOnce = false;
let audioContext: AudioContext | null = null;
let outputGain: GainNode | null = null;
let resumePending: Promise<void> | null = null;
let lastSoundTime = Number.NEGATIVE_INFINITY;

const warnOnce = (message: string, error?: unknown): void => {
  if (warnedOnce) {
    return;
  }
  warnedOnce = true;
  console.warn(message, error);
};

const resumeAudio = (event: Event): void => {
  if (!event.isTrusted || audioUnavailable) {
    return;
  }

  if (!audioContext) {
    const AudioContextConstructor =
      window.AudioContext ?? (window as AudioContextWindow).webkitAudioContext;
    if (!AudioContextConstructor) {
      audioUnavailable = true;
      warnOnce("Hover audio is unavailable in this browser.");
      return;
    }

    try {
      audioContext = new AudioContextConstructor();
      outputGain = audioContext.createGain();
      outputGain.gain.value = 0.3;
      outputGain.connect(audioContext.destination);
    } catch (error: unknown) {
      audioUnavailable = true;
      warnOnce("Unable to initialize hover audio.", error);
      return;
    }
  }

  if (audioContext.state === "running" || resumePending) {
    return;
  }

  resumePending = audioContext.resume()
    .catch((error: unknown) => {
      warnOnce("Browser blocked hover audio; it will retry after another user interaction.", error);
    })
    .finally(() => {
      resumePending = null;
    });
};

const scheduleTone = (
  frequency: number,
  endFrequency: number,
  startTime: number,
  duration: number,
  type: OscillatorType,
  volume: number
): void => {
  if (!audioContext || !outputGain) {
    return;
  }

  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startTime);
  oscillator.frequency.exponentialRampToValueAtTime(endFrequency, startTime + duration);
  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.exponentialRampToValueAtTime(volume, startTime + 0.006);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(envelope);
  envelope.connect(outputGain);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.008);
};

const playSound = (kind: SoundKind): void => {
  if (audioUnavailable || !audioContext || audioContext.state !== "running") {
    return;
  }

  const now = audioContext.currentTime;
  if (now - lastSoundTime < 0.12) {
    return;
  }
  lastSoundTime = now;

  try {
    if (kind === "tag") {
      scheduleTone(1320, 980, now, 0.032, "triangle", 0.82);
      scheduleTone(760, 1040, now + 0.034, 0.038, "sine", 0.78);
    } else if (kind === "card") {
      scheduleTone(540, 760, now, 0.055, "sine", 0.88);
    } else if (kind === "control") {
      scheduleTone(680, 920, now, 0.06, "triangle", 0.88);
    } else {
      scheduleTone(980, 620, now, 0.072, "sine", 0.92);
    }
  } catch (error: unknown) {
    warnOnce("Unable to play a hover sound.", error);
  }
};

const playSoundAfterUnlock = (kind: SoundKind): void => {
  if (audioContext?.state === "running") {
    playSound(kind);
    return;
  }

  if (resumePending) {
    void resumePending.then(() => playSound(kind));
  }
};

const findSoundTarget = (element: Element): { target: HTMLElement; kind: SoundKind } | null => {
  const customTarget = element.closest<HTMLElement>("[data-hover-sfx]");
  const customKind = customTarget?.dataset.hoverSfx;
  if (
    customTarget &&
    (customKind === "ui" || customKind === "tag" || customKind === "card" || customKind === "control")
  ) {
    return { target: customTarget, kind: customKind };
  }

  const tag = element.closest<HTMLElement>(tagSelector);
  if (tag) {
    return { target: tag, kind: "tag" };
  }

  const control = element.closest<HTMLElement>(controlSelector);
  if (control) {
    return { target: control, kind: "control" };
  }

  const galleryTrigger = element.closest<HTMLElement>(".gallery-open");
  if (galleryTrigger) {
    return { target: galleryTrigger, kind: "card" };
  }

  const interactive = element.closest<HTMLElement>(interactiveSelector);
  if (interactive) {
    return { target: interactive, kind: "ui" };
  }

  const card = element.closest<HTMLElement>(cardSelector);
  if (card) {
    return { target: card, kind: "card" };
  }

  return null;
};

const playTouchInteractionSound = (event: Event): void => {
  if (!event.isTrusted || !(event.target instanceof Element)) {
    return;
  }

  const soundTarget = findSoundTarget(event.target);
  if (soundTarget) {
    resumeAudio(event);
    playSoundAfterUnlock(soundTarget.kind);
  }
};

const handlePointerDown = (event: PointerEvent): void => {
  resumeAudio(event);

  if (
    event.pointerType === "touch" ||
    !event.isPrimary ||
    !(event.target instanceof Element)
  ) {
    return;
  }

  const soundTarget = findSoundTarget(event.target);
  if (soundTarget) {
    playSoundAfterUnlock(soundTarget.kind);
  }
};

const handleClick = (event: MouseEvent): void => {
  resumeAudio(event);

  if (!event.isTrusted || event.detail === 0 || !(event.target instanceof Element)) {
    return;
  }

  const soundTarget = findSoundTarget(event.target);
  if (soundTarget) {
    playSoundAfterUnlock(soundTarget.kind);
  }
};

export const initializeHoverSounds = (): void => {
  if (initialized) {
    return;
  }
  initialized = true;

  document.addEventListener("pointerdown", handlePointerDown, { capture: true, passive: true });
  document.addEventListener("click", handleClick, true);
  document.addEventListener("keydown", resumeAudio, true);
  document.addEventListener("pointerup", (event: PointerEvent) => {
    if (
      !event.isTrusted ||
      event.pointerType !== "touch" ||
      !event.isPrimary
    ) {
      return;
    }

    playTouchInteractionSound(event);
  }, { capture: true, passive: true });
  document.addEventListener("touchend", playTouchInteractionSound, { capture: true, passive: true });
  document.addEventListener("pointerover", (event: PointerEvent) => {
    if (
      !event.isTrusted ||
      (event.pointerType !== "mouse" && event.pointerType !== "pen") ||
      !window.matchMedia("(any-hover: hover) and (any-pointer: fine)").matches ||
      !(event.target instanceof Element)
    ) {
      return;
    }

    const soundTarget = findSoundTarget(event.target);
    if (
      !soundTarget ||
      (event.relatedTarget instanceof Node && soundTarget.target.contains(event.relatedTarget))
    ) {
      return;
    }

    playSound(soundTarget.kind);
  });
};

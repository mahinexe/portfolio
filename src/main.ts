import { renderExperienceTimeline } from "./about";
import { initializeCertifications } from "./certifications";
import { initializeHoverSounds } from "./hover-sound";
import { initializeProjects } from "./projects";

const roles: string[] = [
  "Cybersecurity Enthusiast",
  "Aspiring Ethical Hacker",
  "Software Developer",
  "Linux Enthusiast"
];

type GalleryItem = {
  link: string;
  image: string;
  description: string;
  width: number;
  height: number;
};

const galleryItems: GalleryItem[] = [
  {
    link: "https://www.facebook.com/share/1AoEhkAh69/",
    image: "./img/gallery-1.jpg",
    description: "Volunteers of Southeast University 8th Convocation",
    width: 2048,
    height: 1365
  },
  {
    link: "https://www.facebook.com/share/1FMeEmMBaf/",
    image: "./img/gallery-2.jpg",
    description: "IT Team, Southeast University 8th Convocation",
    width: 2048,
    height: 1542
  },
  {
    link: "https://www.facebook.com/share/18LNp7RSja/",
    image: "./img/gallery-3.jpg",
    description: "CSE Dept. Volunteers at Southeast University 8th Convocation",
    width: 1008,
    height: 756
  },
  {
    link: "https://www.facebook.com/share/17G7ofCQkW/",
    image: "./img/gallery-4.jpg",
    description: "Team SEUCC with respected faculties and chairman of CSE Dept. SEU",
    width: 2048,
    height: 1365
  },
  {
    link: "https://www.facebook.com/share/18LNp7RSja/",
    image: "./img/gallery-5.jpg",
    description: "Receiving certificate of Assistant Head of IT Team, SEUCC from honorable Mohammad Ashraful Hoque sir",
    width: 2048,
    height: 1365
  },
  {
    link: "https://www.facebook.com/share/1KjiBi3xwU/",
    image: "./img/gallery-6.jpg",
    description: "Receiving award for best volunteer from honorable Farhad Uz Zaman sir",
    width: 2048,
    height: 1365
  },
  {
    link: "https://www.facebook.com/share/1DxBkxEWKG/",
    image: "./img/gallery-7.jpg",
    description: "Taking interview for SEUCC Membership",
    width: 2048,
    height: 1365
  },
  {
    link: "https://www.facebook.com/share/1DDzgX6Pcc/",
    image: "./img/gallery-8.jpg",
    description: "With Honorable Dr. Yousuf Mahbubul Islam sir, VC, Southeast University, for securing 171th position at the Hackfinity Battle. From March 17 to March 20, our team, \"The Unknown.SEU\", from Southeast University, participated in the TryHackMe CTF Hackfinity Battle, an international cybersecurity competition with 4,237 teams and 26,134 players worldwide.",
    width: 2048,
    height: 1365
  }
];

const typingTarget = document.getElementById("typed-role");
const galleryGrid = document.getElementById("gallery-grid");
const galleryDialog = document.getElementById("gallery-lightbox") as HTMLDialogElement | null;
const currentYear = document.getElementById("current-year");
const menuToggle = document.getElementById("menu-toggle") as HTMLButtonElement | null;
const nav = document.getElementById("main-nav");
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".main-nav a"));
const smoothScrollLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href^='#']"));
const typingCodeElements = Array.from(document.querySelectorAll<HTMLElement>("[data-typing-code]"));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const typedCodeElements = new Set<HTMLElement>();

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

const sleep = (ms: number): Promise<void> => new Promise((resolve) => {
  window.setTimeout(resolve, ms);
});

const createSvgIcon = (pathD: string): SVGSVGElement => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", pathD);
  svg.appendChild(path);
  return svg;
};

const renderGallery = (): void => {
  if (!galleryGrid || !galleryDialog) {
    return;
  }

  galleryGrid.textContent = "";

  const image = galleryDialog.querySelector<HTMLImageElement>("[data-gallery-image]");
  const caption = galleryDialog.querySelector<HTMLElement>("[data-gallery-caption]");
  const count = galleryDialog.querySelector<HTMLElement>("[data-gallery-count]");
  const source = galleryDialog.querySelector<HTMLAnchorElement>("[data-gallery-source]");
  const closeButton = galleryDialog.querySelector<HTMLButtonElement>("[data-gallery-close]");
  const previousButton = galleryDialog.querySelector<HTMLButtonElement>("[data-gallery-previous]");
  const nextButton = galleryDialog.querySelector<HTMLButtonElement>("[data-gallery-next]");
  const stage = galleryDialog.querySelector<HTMLElement>("[data-gallery-stage]");
  if (!image || !caption || !count || !source || !closeButton || !previousButton || !nextButton || !stage) {
    return;
  }

  let activeIndex = 0;
  let activeTrigger: HTMLButtonElement | null = null;
  let previousBodyOverflow = "";
  let touchStartX: number | null = null;

  const showImage = (index: number): void => {
    activeIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeIndex];
    image.src = item.image;
    image.alt = item.description;
    image.width = item.width;
    image.height = item.height;
    image.classList.remove("is-unavailable");
    stage.classList.remove("is-unavailable");
    caption.textContent = item.description;
    count.textContent = `${activeIndex + 1} / ${galleryItems.length}`;
    source.href = item.link;
  };

  const openViewer = (index: number, trigger: HTMLButtonElement): void => {
    activeTrigger = trigger;
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    showImage(index);
    galleryDialog.showModal();
    closeButton.focus();
  };

  galleryItems.forEach((item, index) => {
    const card = document.createElement("figure");
    card.className = `gallery-card${index === 0 || index === 5 ? " is-featured" : ""}`;
    card.style.setProperty("--gallery-aspect", `${item.width} / ${item.height}`);
    card.setAttribute("role", "listitem");

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = `gallery-open gallery-open-${index % 4}`;
    trigger.setAttribute("aria-label", `View image ${index + 1} of ${galleryItems.length}: ${item.description}`);
    trigger.addEventListener("click", () => openViewer(index, trigger));

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = "";
    img.width = item.width;
    img.height = item.height;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => {
      trigger.classList.add("is-unavailable");
      trigger.setAttribute("aria-label", `Image unavailable: ${item.description}`);
    });

    const affordance = document.createElement("span");
    affordance.className = "gallery-view-indicator";
    affordance.setAttribute("aria-hidden", "true");
    affordance.appendChild(createSvgIcon("M15 3h6v6M21 3l-8 8M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"));
    trigger.append(img, affordance);
    card.appendChild(trigger);

    const figcaption = document.createElement("figcaption");
    figcaption.className = "gallery-caption";
    figcaption.textContent = item.description;
    card.appendChild(figcaption);
    galleryGrid.appendChild(card);
  });

  closeButton.addEventListener("click", () => galleryDialog.close());
  previousButton.addEventListener("click", () => showImage(activeIndex - 1));
  nextButton.addEventListener("click", () => showImage(activeIndex + 1));
  galleryDialog.addEventListener("click", (event) => {
    if (event.target === galleryDialog) {
      galleryDialog.close();
    }
  });
  galleryDialog.addEventListener("close", () => {
    document.body.style.overflow = previousBodyOverflow;
    activeTrigger?.focus();
    activeTrigger = null;
  });
  galleryDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showImage(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showImage(activeIndex + 1);
    }
  });
  stage.addEventListener("pointerdown", (event) => {
    touchStartX = event.pointerType === "touch" ? event.clientX : null;
  });
  stage.addEventListener("pointerup", (event) => {
    if (touchStartX === null) {
      return;
    }
    const delta = event.clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(delta) > 48) {
      showImage(activeIndex + (delta < 0 ? 1 : -1));
    }
  });
  stage.addEventListener("pointercancel", () => {
    touchStartX = null;
  });
  image.addEventListener("error", () => {
    image.classList.add("is-unavailable");
    stage.classList.add("is-unavailable");
  });
};

const setupMenu = (): void => {
  if (!menuToggle || !nav) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    const nextState = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", nextState);
    menuToggle.setAttribute("aria-expanded", String(nextState));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
};

const setupTechGalaxy = (): void => {
  const galaxy = document.querySelector<HTMLElement>("[data-tech-galaxy]");
  if (!galaxy) {
    return;
  }

  let observer: IntersectionObserver | null = null;
  const loadGalaxy = (): void => {
    observer?.disconnect();
    void import("./tech-galaxy/tech-galaxy")
      .then(({ initializeTechGalaxy }) => initializeTechGalaxy())
      .catch((error: unknown) => {
        console.error("Unable to load the technology globe.", error);
        const stage = galaxy.querySelector<HTMLElement>("[data-galaxy-stage]");
        const status = galaxy.querySelector<HTMLElement>("[data-galaxy-status]");
        stage?.classList.add("is-static");
        if (status) {
          status.textContent = "3D preview unavailable · explore the portfolio stack";
        }
      });
  };

  if (typeof IntersectionObserver === "undefined") {
    loadGalaxy();
    return;
  }

  observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      loadGalaxy();
    }
  }, { rootMargin: "220px 0px" });
  observer.observe(galaxy);
};

const setupSmoothScrolling = (): void => {
  smoothScrollLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (prefersReducedMotion) {
        return;
      }

      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", targetId);
    });
  });
};

const startCodeTyping = async (codeElement: HTMLElement): Promise<void> => {
  if (typedCodeElements.has(codeElement)) {
    return;
  }

  typedCodeElements.add(codeElement);
  const walker = document.createTreeWalker(codeElement, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  let currentNode = walker.nextNode();

  while (currentNode) {
    textNodes.push(currentNode as Text);
    currentNode = walker.nextNode();
  }

  if (prefersReducedMotion) {
    return;
  }

  const originalText = textNodes.map((node) => node.textContent ?? "");
  textNodes.forEach((node) => {
    node.textContent = "";
  });

  for (let nodeIndex = 0; nodeIndex < textNodes.length; nodeIndex += 1) {
    const text = originalText[nodeIndex];
    for (let characterIndex = 1; characterIndex <= text.length; characterIndex += 1) {
      textNodes[nodeIndex].textContent = text.slice(0, characterIndex);
      await sleep(8);
    }
  }
};

const setupCodeTyping = (): void => {
  if (typingCodeElements.length === 0) {
    return;
  }

  if (prefersReducedMotion) {
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        void startCodeTyping(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  typingCodeElements.forEach((element) => observer.observe(element));
};

const setupReveal = (): void => {
  const revealElements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
  if (revealElements.length === 0) {
    return;
  }

  if (prefersReducedMotion) {
    revealElements.forEach((element) => element.classList.add("visible"));
    return;
  }

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 55, 260)}ms`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const target = entry.target as HTMLElement;
      target.classList.add("visible");
      observer.unobserve(target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px 60px 0px" });

  revealElements.forEach((element) => observer.observe(element));
};

const setupSectionTransitions = (): void => {
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section.section:not(.hero)"));
  if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-in-view", entry.isIntersecting);
    });
  }, { rootMargin: "-12% 0px -12% 0px" });

  sections.forEach((section) => observer.observe(section));
  window.addEventListener("pagehide", () => observer.disconnect(), { once: true });
};

const startRoleTyping = async (): Promise<void> => {
  if (!typingTarget) {
    return;
  }

  if (prefersReducedMotion) {
    typingTarget.textContent = roles[0];
    return;
  }

  let roleIndex = 0;

  while (true) {
    const current = roles[roleIndex];

    for (let i = 1; i <= current.length; i += 1) {
      typingTarget.textContent = current.slice(0, i);
      await sleep(36 + Math.random() * 30);
    }

    await sleep(1200);

    for (let i = current.length; i >= 0; i -= 1) {
      typingTarget.textContent = current.slice(0, i);
      await sleep(20);
    }

    await sleep(300);
    roleIndex = (roleIndex + 1) % roles.length;
  }
};

const initialize = (): void => {
  initializeHoverSounds();
  renderGallery();
  renderExperienceTimeline();
  initializeCertifications();
  initializeProjects();
  setupMenu();
  setupTechGalaxy();
  setupSmoothScrolling();
  setupCodeTyping();
  setupReveal();
  setupSectionTransitions();
  void startRoleTyping();
};

initialize();

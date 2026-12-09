import { renderExperienceTimeline } from "./about";

const roles: string[] = [
  "Cybersecurity Enthusiast",
  "Aspiring Ethical Hacker",
  "Software Developer",
  "Linux Enthusiast"
];

type GalleryItem = {
  link?: string;
  image?: string;
  description: string;
};

const galleryItems: GalleryItem[] = [
  {
    link: "https://www.facebook.com/share/1AoEhkAh69/",
    image: "./img/gallery-1.jpg",
    description: "Volunteers of Southeast University 8th Convocation"
  },
  {
    link: "https://www.facebook.com/share/1FMeEmMBaf/",
    image: "./img/gallery-2.jpg",
    description: "IT Team, Southeast University 8th Convocation"
  },
  {
    link: "https://www.facebook.com/share/18LNp7RSja/",
    image: "./img/gallery-3.jpg",
    description: "CSE Dept. Volunteers at Southeast University 8th Convocation"
  },
  {
    link: "https://www.facebook.com/share/17G7ofCQkW/",
    image: "./img/gallery-4.jpg",
    description: "Team SEUCC with respected faculties and chairman of CSE Dept. SEU"
  },
  {
    link: "https://www.facebook.com/share/18LNp7RSja/",
    image: "./img/gallery-5.jpg",
    description: "Receiving certificate of Assistant Head of IT Team, SEUCC from honorable Mohammad Ashraful Hoque sir"
  },
  {
    link: "https://www.facebook.com/share/1KjiBi3xwU/",
    image: "./img/gallery-6.jpg",
    description: "Receiving award for best volunteer from honorable Farhad Uz Zaman sir"
  },
  {
    link: "https://www.facebook.com/share/1DxBkxEWKG/",
    image: "./img/gallery-7.jpg",
    description: "Taking interview for SEUCC Membership"
  },
  {
    link: "https://www.facebook.com/share/1DDzgX6Pcc/",
    image: "./img/gallery-8.jpg",
    description: "With Honorable Dr. Yousuf Mahbubul Islam sir, VC, Southeast University, for securing 171th position at the Hackfinity Battle. From March 17 to March 20, our team, \"The Unknown.SEU\", from Southeast University, participated in the TryHackMe CTF Hackfinity Battle, an international cybersecurity competition with 4,237 teams and 26,134 players worldwide."
  }
];

const typingTarget = document.getElementById("typed-role");
const galleryGrid = document.getElementById("gallery-grid");
const menuToggle = document.getElementById("menu-toggle") as HTMLButtonElement | null;
const nav = document.getElementById("main-nav");
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>(".main-nav a"));
const smoothScrollLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href^='#']"));
const typingCodeElements = Array.from(document.querySelectorAll<HTMLElement>("[data-typing-code]"));
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const typedCodeElements = new Set<HTMLElement>();

const sleep = (ms: number): Promise<void> => new Promise((resolve) => {
  window.setTimeout(resolve, ms);
});

const isFacebookLink = (url: string): boolean => /facebook\.com/i.test(url);

const isAllowedUrl = (url: string): boolean => {
  try {
    // Accept both absolute URLs and local relative paths.
    const parsed = new URL(url, window.location.href);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};

const createSvgIcon = (pathD: string): SVGSVGElement => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", pathD);
  svg.appendChild(path);
  return svg;
};

const facebookIconPath = "M13.5 22v-8h2.7l.4-3h-3.1V9.2c0-.87.24-1.46 1.5-1.46h1.6V5.1c-.28-.04-1.23-.1-2.33-.1-2.31 0-3.89 1.41-3.89 4v2H8v3h2.38v8h3.12Z";
const linkIconPath = "M13.06 8.11l1.415 1.415a7 7 0 0 1 0 9.9l-.354.353a7 7 0 1 1-9.9-9.9l1.415 1.415a5 5 0 1 0 7.07 7.07l.354-.353a5 5 0 0 0 0-7.07l-1.414-1.415 1.415-1.414zm6.718-6.719a7 7 0 0 1 0 9.9l-1.414-1.414a5 5 0 0 0-7.071-7.071l-.354.353a5 5 0 0 0 0 7.071l1.414 1.415-1.414 1.414-1.415-1.414a7 7 0 0 1 0-9.9l.354-.354a7 7 0 0 1 9.9 0z";

const renderGallery = (): void => {
  if (!galleryGrid) {
    return;
  }

  galleryGrid.textContent = "";

  galleryItems.forEach((item) => {
    const hasLink = Boolean(item.link && item.link.trim().length > 0);

    const card = document.createElement("article");
    card.className = "gallery-card";

    const preview = document.createElement("div");
    preview.className = "gallery-preview";

    if (item.image && isAllowedUrl(item.image)) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.description;
      img.loading = "lazy";
      if (hasLink && item.link && isAllowedUrl(item.link)) {
        const imgLink = document.createElement("a");
        imgLink.href = item.link;
        imgLink.target = "_blank";
        imgLink.rel = "noopener noreferrer";
        imgLink.className = "gallery-preview-imglink";
        imgLink.appendChild(img);
        preview.appendChild(imgLink);
      } else {
        preview.appendChild(img);
      }
    } else if (hasLink && item.link && isAllowedUrl(item.link)) {
      const anchor = document.createElement("a");
      anchor.href = item.link;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.className = "gallery-preview-link";
      anchor.appendChild(createSvgIcon(isFacebookLink(item.link) ? facebookIconPath : linkIconPath));
      const label = document.createElement("span");
      label.textContent = isFacebookLink(item.link) ? "View on Facebook" : "Open Link";
      anchor.appendChild(label);
      preview.appendChild(anchor);
    } else {
      preview.classList.add("gallery-preview-empty");
      preview.textContent = "No link available";
    }

    card.appendChild(preview);

    const content = document.createElement("div");
    content.className = "gallery-content";

    const desc = document.createElement("p");
    const prompt = document.createElement("span");
    prompt.className = "gc-prompt";
    prompt.textContent = "$ echo ";
    const str = document.createElement("span");
    str.className = "gc-string";
    str.textContent = `"${item.description}"`;
    desc.appendChild(prompt);
    desc.appendChild(str);
    content.appendChild(desc);

    card.appendChild(content);
    galleryGrid.appendChild(card);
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
  renderGallery();
  renderExperienceTimeline();
  setupMenu();
  setupTechGalaxy();
  setupSmoothScrolling();
  setupCodeTyping();
  setupReveal();
  setupSectionTransitions();
  void startRoleTyping();
};

initialize();

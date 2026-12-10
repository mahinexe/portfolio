type Credential = {
  title: string;
  issuer: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  credentialUrl: string;
  category: string;
  year?: number;
  recognitionType?: string;
  featured?: boolean;
};

const categories = [
  "All",
  "Cybersecurity Foundations",
  "Ethical Hacking",
  "Networking & Security Tools",
  "Web Security"
] as const;

const certifications: Credential[] = [
  {
    title: "Introduction to Ethical Hacking",
    issuer: "Great Learning",
    year: 2023,
    image: "./certificates/Introduction to Ethical Hacking | 2023.jpg",
    imageWidth: 3368,
    imageHeight: 2324,
    category: "Ethical Hacking",
    credentialUrl: "https://www.mygreatlearning.com/certificate/CKDTSCYR?referrer_code=GLKWNTH7HIERE"
  },
  {
    title: "Mastering Kali Linux for Ethical Hackers",
    issuer: "Udemy",
    year: 2023,
    image: "./certificates/Mastering Kali Linux for Ethical Hackers | 2023.jpg",
    imageWidth: 1600,
    imageHeight: 1190,
    category: "Ethical Hacking",
    credentialUrl: "https://www.udemy.com/certificate/UC-385c4d10-e6e2-4ecc-85dc-a789e23a2d81/"
  },
  {
    title: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    year: 2023,
    image: "./certificates/Ethical Hacker | 2023.jpg",
    imageWidth: 2558,
    imageHeight: 1976,
    category: "Ethical Hacking",
    credentialUrl: "https://www.credly.com/badges/2481cea1-6834-47eb-b1ea-85e963424da1/print",
    featured: true
  },
  {
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    year: 2023,
    image: "./certificates/Foundations of Cybersecurity | 2023.jpeg",
    imageWidth: 1772,
    imageHeight: 928,
    category: "Cybersecurity Foundations",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/8X3GAD9Y5PGW",
    featured: true
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: 2023,
    image: "./certificates/Introduction to Cybersecurity | 2023.jpg",
    imageWidth: 2558,
    imageHeight: 1976,
    category: "Cybersecurity Foundations",
    credentialUrl: "https://www.credly.com/badges/ac066a5b-4662-45bb-bf6c-d2bb8757b524/print"
  },
  {
    title: "Network Mastery for Ethical Hackers",
    issuer: "Udemy",
    year: 2025,
    image: "./certificates/Network Mastery for Ethical Hackers | 2025.jpg",
    imageWidth: 1600,
    imageHeight: 1190,
    category: "Networking & Security Tools",
    credentialUrl: "https://www.udemy.com/certificate/UC-f3a8c3e9-460a-4a8a-9121-1a93d3604b77/"
  },
  {
    title: "Introduction to Cybersecurity Awareness",
    issuer: "HP",
    year: 2025,
    image: "./certificates/Introduction to Cybersecurity Awareness | 2025.png",
    imageWidth: 842,
    imageHeight: 596,
    category: "Cybersecurity Foundations",
    credentialUrl: "https://www.life-global.org/certificate/ed1d55d8-6380-49c4-99df-98b2851e46a0"
  },
  {
    title: "Ethical Hacking: Web Hacking Intro",
    issuer: "Udemy",
    year: 2025,
    image: "./certificates/Ethical Hacking: Web Hacking Intro | 2025.jpg",
    imageWidth: 1600,
    imageHeight: 1190,
    category: "Web Security",
    credentialUrl: "https://www.udemy.com/certificate/UC-01a09d05-2b24-4530-8aed-0f3bb3104641/"
  },
  {
    title: "Ethical Hacking: File Inclusion",
    issuer: "Udemy",
    year: 2024,
    image: "./certificates/Ethical Hacking: File Inclusion | 2024.jpg",
    imageWidth: 1600,
    imageHeight: 1190,
    category: "Web Security",
    credentialUrl: "https://www.udemy.com/certificate/UC-cb87b454-8d61-4e47-ab67-89a966351c30/"
  },
  {
    title: "Ethical Hacking Essentials (EHE)",
    issuer: "EC-Council",
    year: 2024,
    image: "./certificates/Ethical Hacking Essentials (EHE) | 2024.png",
    imageWidth: 3213,
    imageHeight: 2480,
    category: "Ethical Hacking",
    credentialUrl: "https://learn.eccouncil.org/certificate/6cbb2aca-617b-4cdf-8307-36c03e33a675",
    featured: true
  },
  {
    title: "Ethical Hacking: Metasploit",
    issuer: "Udemy",
    year: 2023,
    image: "./certificates/Ethical Hacking: Metasploit | 2023.jpg",
    imageWidth: 1600,
    imageHeight: 1190,
    category: "Ethical Hacking",
    credentialUrl: "https://www.udemy.com/certificate/UC-9abb9dcd-35f8-4e40-afb5-4ce649856ddf/"
  },
  {
    title: "Ethical Hacking: Nmap in Depth",
    issuer: "Udemy",
    year: 2023,
    image: "./certificates/Ethical Hacking: Nmap in Depth | 2023.jpg",
    imageWidth: 1600,
    imageHeight: 1190,
    category: "Networking & Security Tools",
    credentialUrl: "https://www.udemy.com/certificate/UC-aff3b392-6c67-4561-81e8-510c63b1bb43/"
  }
];

const recognitions: Credential[] = [
  {
    title: "IEEE Computer Society 80th Anniversary – Member",
    issuer: "IEEE Computer Society",
    image: "./certificates/Certificate of Membership IEEE Computer Society 80th Anniversary - Member.jpeg",
    imageWidth: 1280,
    imageHeight: 904,
    category: "Membership Recognition",
    recognitionType: "Membership Recognition",
    credentialUrl: "https://www.credential.net/bb47824b-dc3f-4888-99c9-e628a6791638#acc.wfikeESz"
  }
];

const allCredentials = [...certifications, ...recognitions];

const createTextElement = <K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  className: string,
  text: string
): HTMLElementTagNameMap[K] => {
  const element = document.createElement(tagName);
  element.className = className;
  element.textContent = text;
  return element;
};

const createCredentialCard = (
  credential: Credential,
  index: number,
  isRecognition: boolean,
  onView: (index: number, trigger: HTMLButtonElement) => void
): HTMLElement => {
  const card = document.createElement("article");
  card.className = `credential-card${credential.featured ? " is-featured" : ""}${isRecognition ? " is-recognition" : ""}`;
  if (!isRecognition) {
    card.dataset.category = credential.category;
  }

  const visual = document.createElement("figure");
  visual.className = "credential-visual";
  visual.style.setProperty("--credential-image-ratio", `${credential.imageWidth} / ${credential.imageHeight}`);

  const image = document.createElement("img");
  image.src = credential.image;
  image.alt = `${credential.title} credential preview`;
  image.width = credential.imageWidth;
  image.height = credential.imageHeight;
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => visual.classList.add("is-unavailable"));
  visual.appendChild(image);

  const content = document.createElement("div");
  content.className = "credential-content";
  content.appendChild(createTextElement("span", "credential-category", credential.category));

  const heading = createTextElement("h4", "credential-title", credential.title);
  content.appendChild(heading);
  content.appendChild(createTextElement("p", "credential-issuer", credential.issuer));

  if (credential.year) {
    content.appendChild(createTextElement("p", "credential-year", String(credential.year)));
  } else if (credential.recognitionType) {
    content.appendChild(createTextElement("p", "credential-year", credential.recognitionType));
  }

  const actions = document.createElement("div");
  actions.className = "credential-actions";

  const viewButton = document.createElement("button");
  viewButton.type = "button";
  viewButton.className = "credential-view-button";
  viewButton.append(
    document.createTextNode(isRecognition ? "View Recognition" : "View Certificate"),
    createTextElement("span", "credential-action-arrow", "↗")
  );
  viewButton.addEventListener("click", () => onView(index, viewButton));

  const verifyLink = document.createElement("a");
  verifyLink.className = "credential-verify-link";
  verifyLink.href = credential.credentialUrl;
  verifyLink.target = "_blank";
  verifyLink.rel = "noopener noreferrer";
  verifyLink.append(
    document.createTextNode("Verify Credential"),
    createTextElement("span", "credential-action-arrow", "↗")
  );

  actions.append(viewButton, verifyLink);
  content.appendChild(actions);
  card.append(visual, content);
  return card;
};

export const initializeCertifications = (): void => {
  const filterGroup = document.querySelector<HTMLElement>("[data-certification-filters]");
  const status = document.querySelector<HTMLElement>("[data-certification-status]");
  const certificationGrid = document.querySelector<HTMLElement>("[data-certification-grid]");
  const recognitionGrid = document.querySelector<HTMLElement>("[data-recognition-grid]");
  const dialog = document.querySelector<HTMLDialogElement>("[data-certification-dialog]");

  if (!filterGroup || !status || !certificationGrid || !recognitionGrid || !dialog) {
    return;
  }

  const image = dialog.querySelector<HTMLImageElement>("[data-credential-image]");
  const title = dialog.querySelector<HTMLElement>("[data-credential-title]");
  const meta = dialog.querySelector<HTMLElement>("[data-credential-meta]");
  const count = dialog.querySelector<HTMLElement>("[data-credential-count]");
  const verifyLink = dialog.querySelector<HTMLAnchorElement>("[data-credential-verify]");
  const closeButton = dialog.querySelector<HTMLButtonElement>("[data-credential-close]");
  const previousButton = dialog.querySelector<HTMLButtonElement>("[data-credential-previous]");
  const nextButton = dialog.querySelector<HTMLButtonElement>("[data-credential-next]");
  const stage = dialog.querySelector<HTMLElement>("[data-credential-stage]");

  if (!image || !title || !meta || !count || !verifyLink || !closeButton || !previousButton || !nextButton || !stage) {
    return;
  }

  let activeIndex = 0;
  let activeTrigger: HTMLButtonElement | null = null;
  let previousBodyOverflow = "";
  let touchStartX: number | null = null;

  const showCredential = (index: number): void => {
    activeIndex = (index + allCredentials.length) % allCredentials.length;
    const credential = allCredentials[activeIndex];
    image.src = credential.image;
    image.alt = `${credential.title} credential`;
    image.width = credential.imageWidth;
    image.height = credential.imageHeight;
    image.classList.remove("is-unavailable");
    stage.classList.remove("is-unavailable");
    title.textContent = credential.title;
    meta.textContent = credential.year
      ? `${credential.issuer} · ${credential.year}`
      : `${credential.issuer} · ${credential.recognitionType}`;
    count.textContent = `${activeIndex + 1} / ${allCredentials.length}`;
    verifyLink.href = credential.credentialUrl;
  };

  const openCredential = (index: number, trigger: HTMLButtonElement): void => {
    activeTrigger = trigger;
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    showCredential(index);
    dialog.showModal();
    closeButton.focus();
  };

  const updateCategory = (category: string): void => {
    let visibleCount = 0;
    certificationGrid.querySelectorAll<HTMLElement>(".credential-card").forEach((card) => {
      const isVisible = category === "All" || card.dataset.category === category;
      card.hidden = !isVisible;
      if (isVisible) {
        visibleCount += 1;
        card.classList.remove("is-filtered-in");
        requestAnimationFrame(() => {
          if (!card.hidden) {
            card.classList.add("is-filtered-in");
          }
        });
      } else {
        card.classList.remove("is-filtered-in");
      }
    });

    status.textContent = category === "All"
      ? `Showing all ${visibleCount} technical certifications.`
      : `Showing ${visibleCount} technical certifications in ${category}.`;
  };

  categories.forEach((category, index) => {
    const filter = document.createElement("button");
    filter.type = "button";
    filter.className = `certification-filter certification-filter-${index % 3}`;
    filter.textContent = category;
    filter.setAttribute("aria-pressed", String(index === 0));
    filter.addEventListener("click", () => {
      filterGroup.querySelectorAll<HTMLButtonElement>(".certification-filter").forEach((button) => {
        button.setAttribute("aria-pressed", String(button === filter));
      });
      updateCategory(category);
    });
    filterGroup.appendChild(filter);
  });

  certifications.forEach((credential) => {
    const index = allCredentials.indexOf(credential);
    certificationGrid.appendChild(createCredentialCard(credential, index, false, openCredential));
  });
  recognitions.forEach((credential) => {
    const index = allCredentials.indexOf(credential);
    recognitionGrid.appendChild(createCredentialCard(credential, index, true, openCredential));
  });

  updateCategory("All");

  closeButton.addEventListener("click", () => dialog.close());
  previousButton.addEventListener("click", () => showCredential(activeIndex - 1));
  nextButton.addEventListener("click", () => showCredential(activeIndex + 1));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
  dialog.addEventListener("close", () => {
    document.body.style.overflow = previousBodyOverflow;
    activeTrigger?.focus();
    activeTrigger = null;
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showCredential(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showCredential(activeIndex + 1);
    } else if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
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
      showCredential(activeIndex + (delta < 0 ? 1 : -1));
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

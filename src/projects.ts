type ProjectCategory =
  | "Algorithms & Data Structures"
  | "Automation"
  | "Cybersecurity"
  | "Desktop Applications"
  | "Mobile Applications"
  | "Research & Computing"
  | "Web Applications";

type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type Project = {
  id: string;
  title: string;
  description: string;
  repository: string;
  liveDemo?: string;
  download?: { label: string; url: string };
  technologies: string[];
  concepts: string[];
  categories: ProjectCategory[];
  featured: boolean;
  images: ProjectImage[];
  overview: string;
  objective: string;
  features: string[];
  implementation: string;
};

const projects: Project[] = [
  {
    id: "scholarship-allocation",
    title: "Scholarship Allocation System",
    description: "Compare greedy and knapsack strategies for distributing a limited scholarship budget by student need and marks.",
    repository: "https://github.com/mahinexe/scholarship_allocation_system_project",
    technologies: ["C++"],
    concepts: ["Greedy allocation", "0/1 knapsack", "Selection sort", "Merge sort"],
    categories: ["Algorithms & Data Structures"],
    featured: true,
    images: [{
      src: "./img/project1.png",
      alt: "C++ terminal output showing scholarship allocation options and student results.",
      width: 588,
      height: 400
    }],
    overview: "A menu-driven C++ program that compares scholarship allocation strategies over student marks, financial need, and a fixed scholarship-unit budget.",
    objective: "Explore how different optimization goals change which students receive a limited resource.",
    features: [
      "Greedy allocation ordered by marks-to-need ratio.",
      "0/1 knapsack dynamic programming for maximizing total need or total marks.",
      "Selection sort and merge sort for student marks and need.",
      "Add a student record and compare allocation output."
    ],
    implementation: "The program stores student records in a struct-based array and runs three allocation strategies against the same budget. Its menu also exposes sorting operations and lets a user append student data."
  },
  {
    id: "course-registration",
    title: "University Course Registration System",
    description: "A C console program for planning course selections with credit limits, schedule checks, and undoable changes.",
    repository: "https://github.com/mahinexe/university-course-registration-system_project",
    technologies: ["C"],
    concepts: ["Linked list", "Stacks", "Dynamic memory", "Course scheduling"],
    categories: ["Algorithms & Data Structures"],
    featured: false,
    images: [{
      src: "./img/project2.png",
      alt: "University course registration program running in a terminal window.",
      width: 443,
      height: 521
    }],
    overview: "A console-based course planner that lets a student browse, search, and manage a registered-course list.",
    objective: "Model registration rules and reversible course changes with introductory C data structures.",
    features: [
      "Add and remove courses by course code, subject to a 14-credit limit.",
      "Check for registered courses with matching day and time.",
      "Undo and redo add/remove actions using operation stacks.",
      "Search courses by code or title and view semester suggestions."
    ],
    implementation: "Course records are linked into a dynamically allocated list. Separate stacks record add/remove operations for undo and redo, while validation checks credit totals and matching day/time slots before an addition."
  },
  {
    id: "jarvis",
    title: "J.A.R.V.I.S Voice Assistant",
    description: "A fullscreen Python desktop assistant with voice and text input, spoken responses, and simple website-opening commands.",
    repository: "https://github.com/mahinexe/JARVIS",
    technologies: ["Python", "Tkinter", "SpeechRecognition", "pyttsx3", "Requests"],
    concepts: ["Desktop GUI", "Speech input", "Text-to-speech", "Threading"],
    categories: ["Automation", "Desktop Applications"],
    featured: false,
    images: [{
      src: "./img/project3.png",
      alt: "J.A.R.V.I.S desktop assistant interface showing the conversation log and voice controls.",
      width: 1920,
      height: 1080
    }],
    overview: "A Python desktop assistant with a Tkinter interface for typed or spoken prompts and text-to-speech replies.",
    objective: "Bring basic voice interaction, short web lookups, and website shortcuts together in one desktop UI.",
    features: [
      "Accept spoken input through SpeechRecognition or text through the entry field.",
      "Speak replies with pyttsx3 and stop current speech with a control.",
      "Request DuckDuckGo Instant Answer API results for general queries.",
      "Open a requested website and use Enter/Escape keyboard shortcuts."
    ],
    implementation: "The Tkinter interface coordinates microphone recognition, a DuckDuckGo request, browser opening, and speech synthesis. A queue-backed worker and threads keep longer interactions separate from the UI callbacks."
  },
  {
    id: "aes-encryption",
    title: "AES Encryption & Decryption",
    description: "A browser-based AES-GCM utility that encrypts and decrypts text locally with authenticated encryption.",
    repository: "https://github.com/mahinexe/AES-Encryption-Decryption",
    liveDemo: "https://mahinexe.github.io/AES-Encryption-Decryption/",
    technologies: ["HTML", "CSS", "JavaScript", "Web Crypto API", "Tailwind CSS"],
    concepts: ["AES-GCM", "Authenticated encryption", "Secure random keys", "Base64"],
    categories: ["Cybersecurity", "Web Applications"],
    featured: true,
    images: [{
      src: "./img/project4.png",
      alt: "AES encryption web app showing its browser-based encryption interface.",
      width: 1187,
      height: 1432
    }],
    overview: "A client-side web tool for encrypting text with AES-GCM and decrypting it with the matching key and nonce.",
    objective: "Demonstrate authenticated browser cryptography while keeping plaintext, ciphertext, keys, and nonces on the user's device.",
    features: [
      "Support AES-128, AES-192, and AES-256 keys.",
      "Generate keys and 12-byte nonces with the Web Crypto API.",
      "Import/export encryption data and copy individual results.",
      "Reject decryption when AES-GCM authentication fails."
    ],
    implementation: "The app uses crypto.getRandomValues and crypto.subtle for key generation and AES-GCM operations. It encodes the resulting bytes as Base64, validates imported data, and performs encryption and decryption in the browser without a backend."
  },
  {
    id: "calcnova",
    title: "CalcNova",
    description: "An offline-first Flutter calculator for everyday and scientific math, base arithmetic, and unit conversion.",
    repository: "https://github.com/mahinexe/CalcNova",
    download: {
      label: "Download Android APK",
      url: "https://github.com/mahinexe/CalcNova/releases/latest/download/calcnova_v1.0.0.apk"
    },
    technologies: ["Flutter", "Dart", "SharedPreferences", "url_launcher"],
    concepts: ["Scientific calculation", "Number bases", "Unit conversion", "Local preferences"],
    categories: ["Mobile Applications"],
    featured: true,
    images: [{
      src: "./img/project5.png",
      alt: "CalcNova overview collage showing calculator, number-base, and unit-converter screens.",
      width: 3600,
      height: 1200
    }],
    overview: "A Flutter calculator application with basic and scientific modes, number-base tools, and unit converters. The repository documents Android and Linux builds.",
    objective: "Bring common calculations and computer-science-oriented base operations into one offline-first application.",
    features: [
      "Basic and scientific expression calculators, including trigonometry and logarithms.",
      "Arithmetic and conversion across binary, octal, decimal, and hexadecimal bases.",
      "Length, area, volume, mass, temperature, speed, pressure, and power converters.",
      "Dark, light, and system theme options with locally saved preferences."
    ],
    implementation: "The Flutter app separates calculator and converter features into dedicated screens. Its base-number tools handle fractional values in their selected radix, and SharedPreferences stores local theme and feedback preferences."
  },
  {
    id: "image-svd",
    title: "Image Compression Using SVD",
    description: "A Jupyter notebook experiment using rank-k SVD approximations to compare image storage and reconstruction error.",
    repository: "https://github.com/mahinexe/imageSVD",
    technologies: ["Python", "Jupyter Notebook", "NumPy", "Matplotlib", "Pillow"],
    concepts: ["Singular Value Decomposition", "Low-rank approximation", "Frobenius norm", "Image reconstruction"],
    categories: ["Research & Computing"],
    featured: false,
    images: [{
      src: "./img/project6.png",
      alt: "Jupyter notebook output comparing an original grayscale image with its SVD reconstruction and measurements.",
      width: 1267,
      height: 667
    }],
    overview: "A Python notebook that represents an input image as a grayscale matrix and reconstructs it from a selected number of singular values.",
    objective: "Explore the trade-off between a lower-rank representation, estimated storage, and reconstruction quality.",
    features: [
      "Choose and validate a rank k for the image matrix.",
      "Compute a compact singular value decomposition with NumPy.",
      "Estimate storage ratio and calculate reconstruction error with the Frobenius norm.",
      "Plot the input and rank-k reconstruction side by side."
    ],
    implementation: "The notebook loads the input with Pillow, converts it to grayscale, and computes U, S, and Vᵀ with NumPy. It reconstructs the image from the first k components and reports an estimated matrix-storage ratio and Frobenius error."
  }
];

const projectCategories: ProjectCategory[] = [
  "Algorithms & Data Structures",
  "Automation",
  "Cybersecurity",
  "Desktop Applications",
  "Mobile Applications",
  "Research & Computing",
  "Web Applications"
];

const createElement = <K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  className: string,
  text?: string
): HTMLElementTagNameMap[K] => {
  const element = document.createElement(tagName);
  element.className = className;
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
};

const createExternalLink = (url: string, label: string): HTMLAnchorElement => {
  const link = createElement("a", "project-action-link", label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
};

const createTagList = (items: string[], className: string): HTMLUListElement => {
  const list = createElement("ul", className);
  items.forEach((item) => list.append(createElement("li", "", item)));
  return list;
};

const createProjectCard = (project: Project, onOpen: (project: Project, trigger: HTMLButtonElement) => void): HTMLElement => {
  const card = createElement("article", `project project-card${project.featured ? " is-featured" : ""}`);
  card.dataset.projectId = project.id;

  const image = project.images[0];
  const figure = createElement("figure", "project-image-frame");
  const imageElement = createElement("img", "project-image");
  imageElement.src = image.src;
  imageElement.alt = image.alt;
  imageElement.width = image.width;
  imageElement.height = image.height;
  imageElement.loading = "lazy";
  imageElement.decoding = "async";
  figure.append(imageElement);
  if (project.featured) {
    figure.append(createElement("span", "project-featured-label", "Featured"));
  }
  card.append(figure);

  const content = createElement("div", "project-content");
  content.append(createTagList(project.categories, "project-category-list"));
  content.append(createElement("h3", "", project.title));
  content.append(createElement("p", "project-description", project.description));
  content.append(createTagList(project.technologies, "project-tech-list"));

  const actions = createElement("div", "project-actions");
  const detailsButton = createElement("button", "project-details-button", "Explore details");
  detailsButton.type = "button";
  detailsButton.setAttribute("aria-label", `Explore details for ${project.title}`);
  detailsButton.addEventListener("click", () => onOpen(project, detailsButton));
  actions.append(detailsButton, createExternalLink(project.repository, "GitHub ↗"));
  if (project.liveDemo) {
    actions.append(createExternalLink(project.liveDemo, "Live demo ↗"));
  }
  if (project.download) {
    actions.append(createExternalLink(project.download.url, project.download.label));
  }
  content.append(actions);
  card.append(content);
  return card;
};

const appendDetailSection = (parent: HTMLElement, heading: string, text: string): void => {
  const section = createElement("section", "project-detail-block");
  section.append(createElement("h3", "", heading));
  section.append(createElement("p", "", text));
  parent.append(section);
};

const createProjectDialogContent = (project: Project, closeDialog: () => void): HTMLElement => {
  const shell = createElement("div", "project-dialog-shell");
  const header = createElement("header", "project-dialog-header");
  const title = createElement("h2", "project-dialog-title", project.title);
  title.id = "project-dialog-title";
  header.append(title);

  const closeButton = createElement("button", "project-dialog-close", "Close");
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Close project details");
  closeButton.addEventListener("click", closeDialog);
  header.append(closeButton);
  shell.append(header);

  const gallery = createElement("div", "project-dialog-gallery");
  project.images.forEach((image) => {
    const figure = createElement("figure", "project-dialog-visual");
    const imageElement = createElement("img", "");
    imageElement.src = image.src;
    imageElement.alt = image.alt;
    imageElement.width = image.width;
    imageElement.height = image.height;
    imageElement.loading = "lazy";
    imageElement.decoding = "async";
    figure.append(imageElement);
    gallery.append(figure);
  });
  shell.append(gallery);

  const details = createElement("div", "project-dialog-content");
  appendDetailSection(details, "Overview", project.overview);
  appendDetailSection(details, "Project objective", project.objective);

  const features = createElement("section", "project-detail-block");
  features.append(createElement("h3", "", "Key features"));
  const featureList = createElement("ul", "project-feature-list");
  project.features.forEach((feature) => featureList.append(createElement("li", "", feature)));
  features.append(featureList);
  details.append(features);

  const technical = createElement("section", "project-detail-block");
  technical.append(createElement("h3", "", "Technologies"));
  technical.append(createTagList(project.technologies, "project-tech-list"));
  technical.append(createElement("h3", "project-concepts-heading", "Concepts"));
  technical.append(createTagList(project.concepts, "project-concept-list"));
  details.append(technical);
  appendDetailSection(details, "Implementation", project.implementation);

  const links = createElement("div", "project-dialog-actions");
  links.append(createExternalLink(project.repository, "GitHub repository ↗"));
  if (project.liveDemo) {
    links.append(createExternalLink(project.liveDemo, "Live demo ↗"));
  }
  if (project.download) {
    links.append(createExternalLink(project.download.url, project.download.label));
  }
  details.append(links);
  shell.append(details);
  return shell;
};

export const initializeProjects = (): void => {
  const root = document.querySelector<HTMLElement>("#projects");
  const filters = root?.querySelector<HTMLElement>("[data-project-filters]");
  const grid = root?.querySelector<HTMLElement>("[data-project-grid]");
  const count = root?.querySelector<HTMLElement>("[data-project-count]");
  const emptyState = root?.querySelector<HTMLElement>("[data-project-empty]");
  const dialog = root?.querySelector<HTMLDialogElement>("[data-project-dialog]");
  if (!root || !filters || !grid || !count || !emptyState || !dialog) {
    return;
  }

  let activeCategory: ProjectCategory | null = null;
  let dialogTrigger: HTMLButtonElement | null = null;
  const filterButtons: HTMLButtonElement[] = [];

  const renderFilter = (label: string, category: ProjectCategory | null): void => {
    const button = createElement("button", "project-filter", label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(category === activeCategory));
    button.addEventListener("click", () => {
      activeCategory = category;
      filterButtons.forEach((filterButton) => {
        filterButton.setAttribute("aria-pressed", String(filterButton === button));
      });

      let visibleCount = 0;
      grid.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
        const project = projects.find((item) => item.id === card.dataset.projectId);
        const visible = Boolean(project && (!activeCategory || project.categories.includes(activeCategory)));
        card.hidden = !visible;
        if (visible) {
          visibleCount += 1;
        }
      });
      count.textContent = `${visibleCount} ${visibleCount === 1 ? "project" : "projects"} shown`;
      emptyState.hidden = visibleCount > 0;
    });
    filterButtons.push(button);
    filters.append(button);
  };

  renderFilter("All projects", null);
  projectCategories.forEach((category) => renderFilter(category, category));

  const openDialog = (project: Project, trigger: HTMLButtonElement): void => {
    dialogTrigger = trigger;
    dialog.setAttribute("aria-labelledby", "project-dialog-title");
    dialog.replaceChildren(createProjectDialogContent(project, () => dialog.close()));
    dialog.showModal();
  };

  projects.forEach((project) => {
    grid.append(createProjectCard(project, openDialog));
  });
  filterButtons[0].click();

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
  dialog.addEventListener("close", () => {
    dialogTrigger?.focus();
    dialogTrigger = null;
  });
};

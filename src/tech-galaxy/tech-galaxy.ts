import * as THREE from "three";
import { technologies } from "./tech-data";
import type { Technology } from "./types";

type GalaxyNode = {
  technology: Technology;
  sprite: THREE.Sprite;
  baseY: number;
  phase: number;
};

const globeRadius = 1;
const nodeRadius = 1.27;
const nodeSize = 0.38;
const rotationSpeed = 0.12;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lowPower = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4;

const createTechnologyIcon = (technology: Technology): THREE.CanvasTexture => {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to create the technology icon canvas.");
  }

  const markSize = 78;
  const viewBoxSize = technology.iconViewBoxSize ?? 24;
  context.beginPath();
  context.arc(64, 64, 59, 0, Math.PI * 2);
  context.fillStyle = "#08131d";
  context.fill();
  context.shadowColor = "rgba(0, 231, 255, 0.68)";
  context.shadowBlur = 12;
  context.lineWidth = 3;
  context.strokeStyle = "#c5ff00";
  context.stroke();
  context.shadowBlur = 0;
  context.beginPath();
  context.arc(64, 64, 54, 0, Math.PI * 2);
  context.lineWidth = 1;
  context.strokeStyle = "rgba(0, 231, 255, 0.52)";
  context.stroke();
  context.save();
  context.translate((canvas.width - markSize) / 2, (canvas.height - markSize) / 2);
  context.scale(markSize / viewBoxSize, markSize / viewBoxSize);
  context.fillStyle = technology.iconColor;
  context.strokeStyle = technology.iconColor;
  context.lineWidth = 1.6;
  context.lineCap = "round";
  context.lineJoin = "round";
  const path = new Path2D(technology.iconPath);
  if (technology.iconStyle === "line") {
    context.stroke(path);
  } else {
    context.fill(path, technology.iconFillRule ?? "nonzero");
  }
  context.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 1;
  return texture;
};

const makeLine = (
  points: THREE.Vector3[],
  material: THREE.LineBasicMaterial,
  parent: THREE.Group
): void => {
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  parent.add(new THREE.Line(geometry, material));
};

const createGlobeGrid = (globe: THREE.Group): void => {
  const gridMaterial = new THREE.LineBasicMaterial({
    color: "#00dff5",
    transparent: true,
    opacity: 0.22
  });
  const latitudeMaterial = new THREE.LineBasicMaterial({
    color: "#c5ff00",
    transparent: true,
    opacity: 0.38
  });

  for (let latitude = -2; latitude <= 2; latitude += 1) {
    const angle = latitude * Math.PI / 7;
    const radius = globeRadius * Math.cos(angle);
    const y = globeRadius * Math.sin(angle);
    const points: THREE.Vector3[] = [];
    for (let step = 0; step < 64; step += 1) {
      const theta = step / 64 * Math.PI * 2;
      points.push(new THREE.Vector3(radius * Math.cos(theta), y, radius * Math.sin(theta)));
    }
    const loopGeometry = new THREE.BufferGeometry().setFromPoints(points);
    globe.add(new THREE.LineLoop(loopGeometry, latitude === 0 ? latitudeMaterial : gridMaterial));
  }

  for (let longitude = 0; longitude < 8; longitude += 1) {
    const angle = longitude / 8 * Math.PI;
    const points: THREE.Vector3[] = [];
    for (let step = 0; step < 64; step += 1) {
      const theta = step / 63 * Math.PI * 2;
      points.push(new THREE.Vector3(
        globeRadius * Math.cos(theta) * Math.cos(angle),
        globeRadius * Math.sin(theta),
        globeRadius * Math.cos(theta) * Math.sin(angle)
      ));
    }
    makeLine(points, gridMaterial, globe);
  }
};

const createParticles = (count: number): THREE.Points => {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const color = new THREE.Color();
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let index = 0; index < count; index += 1) {
    const y = 1 - index / Math.max(1, count - 1) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * index;
    const distance = index % 5 === 0
      ? 2.05 + (index % 17) / 16 * 0.55
      : 1.42 + (index % 17) / 16 * 0.9;
    positions[index * 3] = Math.cos(theta) * radius * distance;
    positions[index * 3 + 1] = y * distance;
    positions[index * 3 + 2] = Math.sin(theta) * radius * distance;
    color.set(
      index % 23 === 0 ? "#ffffff" :
        index % 11 === 0 ? "#a78bfa" :
        index % 4 === 0 ? "#c5ff00" :
          index % 3 === 0 ? "#00e7ff" : "#c8d8e8"
    );
    colors[index * 3] = color.r;
    colors[index * 3 + 1] = color.g;
    colors[index * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    size: 0.036,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
    depthWrite: false
  });
  return new THREE.Points(geometry, material);
};

const setIcon = (element: HTMLElement, technology: Technology): void => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const viewBoxSize = technology.iconViewBoxSize ?? 24;
  svg.setAttribute("viewBox", `0 0 ${viewBoxSize} ${viewBoxSize}`);
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", technology.iconPath);
  if (technology.iconStyle === "line") {
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", technology.iconColor);
    path.setAttribute("stroke-width", "1.5");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
  } else {
    path.setAttribute("fill", technology.iconColor);
    path.setAttribute("fill-rule", technology.iconFillRule ?? "nonzero");
  }
  svg.appendChild(path);
  element.replaceChildren(svg);
};

const createButton = (technology: Technology): HTMLButtonElement => {
  const button = document.createElement("button");
  button.className = "technology-option";
  button.type = "button";
  button.dataset.technologyId = technology.id;
  button.setAttribute("aria-pressed", "false");

  const icon = document.createElement("span");
  icon.className = "technology-option-icon";
  setIcon(icon, technology);
  const name = document.createElement("span");
  name.className = "technology-option-name";
  name.textContent = technology.name;
  const category = document.createElement("span");
  category.className = "technology-option-category";
  category.textContent = technology.category;

  button.append(icon, name, category);
  return button;
};

const renderTechnologyDetails = (container: HTMLElement, technology: Technology | null): void => {
  if (!technology) {
    const prompt = document.createElement("p");
    prompt.className = "technology-prompt";
    prompt.textContent = "Select a technology to explore.";
    container.replaceChildren(prompt);
    return;
  }

  const detail = document.createElement("div");
  detail.className = "technology-detail";
  const icon = document.createElement("span");
  icon.className = "technology-detail-icon";
  setIcon(icon, technology);
  const heading = document.createElement("div");
  heading.className = "technology-detail-heading";
  const category = document.createElement("p");
  category.className = "technology-category";
  category.textContent = technology.category;
  const title = document.createElement("h3");
  title.textContent = technology.name;
  heading.append(category, title);

  const description = document.createElement("p");
  description.className = "technology-description";
  description.textContent = technology.description;
  detail.append(icon, heading, description);

  if (technology.usageContext) {
    const context = document.createElement("p");
    context.className = "technology-usage";
    context.textContent = technology.usageContext;
    detail.appendChild(context);
  }

  container.replaceChildren(detail);
};

export const initializeTechGalaxy = (): void => {
  const root = document.querySelector<HTMLElement>("[data-tech-galaxy]");
  const canvasContainer = root?.querySelector<HTMLElement>("[data-galaxy-canvas]");
  const stage = root?.querySelector<HTMLElement>("[data-galaxy-stage]");
  const list = root?.querySelector<HTMLUListElement>("[data-technology-list]");
  const details = root?.querySelector<HTMLElement>("[data-technology-details]");
  const tooltip = root?.querySelector<HTMLElement>("[data-galaxy-tooltip]");
  const status = root?.querySelector<HTMLElement>("[data-galaxy-status]");
  const rotationToggle = root?.querySelector<HTMLButtonElement>("[data-rotation-toggle]");
  const rotationLabel = root?.querySelector<HTMLElement>("[data-rotation-label]");
  const resetButton = root?.querySelector<HTMLButtonElement>("[data-reset-globe]");
  const clearButton = root?.querySelector<HTMLButtonElement>("[data-clear-selection]");

  if (!root || !canvasContainer || !stage || !list || !details || !tooltip || !status ||
      !rotationToggle || !rotationLabel || !resetButton || !clearButton) {
    return;
  }

  const buttons = new Map<string, HTMLButtonElement>();
  const nodes: GalaxyNode[] = [];
  let webglAvailable = false;
  let renderScene = (): void => {};
  technologies.forEach((technology) => {
    const button = createButton(technology);
    buttons.set(technology.id, button);
    const item = document.createElement("li");
    item.appendChild(button);
    list.appendChild(item);
  });

  let selectedTechnology: Technology | null = null;
  let hoveredNode: GalaxyNode | null = null;

  const updateSelection = (technology: Technology | null): void => {
    selectedTechnology = technology;
    renderTechnologyDetails(details, technology);
    clearButton.disabled = technology === null;
    buttons.forEach((button, id) => {
      const selected = id === technology?.id;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    updateNodeAppearance();
    renderScene();
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const technology = technologies.find((item) => item.id === button.dataset.technologyId);
      if (technology) {
        updateSelection(selectedTechnology?.id === technology.id ? null : technology);
      }
    });
  });
  clearButton.addEventListener("click", () => updateSelection(null));

  let renderer: THREE.WebGLRenderer;
  let animationFrame = 0;
  let isVisible = false;
  let isPaused = reducedMotion;
  let lastFrameTime = 0;
  let resizeObserver: ResizeObserver | null = null;
  let visibilityObserver: IntersectionObserver | null = null;

  const showFallback = (error: unknown): void => {
    console.warn("The technology globe could not start; the accessible list remains available.", error);
    webglAvailable = false;
    stage.classList.add("is-static");
    status.textContent = "3D preview unavailable · explore the technology list below";
    rotationToggle.disabled = true;
    resetButton.disabled = true;
    tooltip.classList.remove("is-visible");
    stage.classList.remove("is-hovering");
    canvasContainer.replaceChildren();
  };

  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !lowPower,
      powerPreference: "low-power"
    });
  } catch (error) {
    showFallback(error);
    rotationToggle.disabled = true;
    resetButton.disabled = true;
    rotationToggle.setAttribute("aria-pressed", "true");
    rotationToggle.setAttribute("aria-label", "Globe rotation unavailable");
    rotationLabel.textContent = "Rotation unavailable";
    return;
  }

  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  webglAvailable = true;
  canvasContainer.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.setAttribute("role", "presentation");
  renderer.domElement.style.touchAction = "pan-y";

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
  camera.position.set(0, 0, 5.2);
  const globe = new THREE.Group();
  scene.add(globe);

  const sphereGeometry = new THREE.SphereGeometry(globeRadius, 32, 24);
  const sphereMaterial = new THREE.MeshStandardMaterial({
    color: "#08131d",
    roughness: 0.94,
    metalness: 0.08,
    emissive: "#071c2b",
    emissiveIntensity: 0.72
  });
  globe.add(new THREE.Mesh(sphereGeometry, sphereMaterial));
  createGlobeGrid(globe);

  scene.add(new THREE.AmbientLight("#9ec8ff", 1.05));
  const keyLight = new THREE.PointLight("#c5ff00", 7, 8);
  keyLight.position.set(-2.2, 2.4, 3.1);
  scene.add(keyLight);
  const fillLight = new THREE.PointLight("#00e7ff", 5, 7);
  fillLight.position.set(2.4, -1.7, -2.6);
  scene.add(fillLight);

  const orbitMaterial = new THREE.MeshBasicMaterial({
    color: "#00e7ff",
    transparent: true,
    opacity: 0.3,
    depthWrite: false
  });
  const orbit = new THREE.Mesh(new THREE.TorusGeometry(1.47, 0.004, 5, 144), orbitMaterial);
  orbit.rotation.set(1.18, -0.24, 0.22);
  scene.add(orbit);

  const accentOrbitMaterial = new THREE.MeshBasicMaterial({
    color: "#a78bfa",
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });
  const accentOrbit = new THREE.Mesh(
    new THREE.TorusGeometry(1.54, 0.006, 5, 96, Math.PI * 0.48),
    accentOrbitMaterial
  );
  accentOrbit.rotation.set(0.58, 0.62, -0.76);
  scene.add(accentOrbit);

  const particleCount = lowPower ? 180 : window.innerWidth <= 760 ? 320 : 640;
  const particles = createParticles(particleCount);
  particles.rotation.x = 0.28;
  scene.add(particles);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  technologies.forEach((technology, index) => {
    const y = 1 - 2 * (index + 0.5) / technologies.length;
    const radial = Math.sqrt(1 - y * y);
    const angle = index * goldenAngle;
    const x = radial * Math.cos(angle);
    const z = radial * Math.sin(angle);
    const spriteMaterial = new THREE.SpriteMaterial({
      map: createTechnologyIcon(technology),
      transparent: true,
      depthWrite: false,
      sizeAttenuation: true
    });
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.position.set(x * nodeRadius, y * nodeRadius, z * nodeRadius);
    sprite.scale.setScalar(nodeSize);
    globe.add(sprite);
    nodes.push({
      technology,
      sprite,
      baseY: sprite.position.y,
      phase: index * 0.91
    });
  });

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const projectedPosition = new THREE.Vector3();
  const cameraDirection = new THREE.Vector3();
  const initialRotation = new THREE.Euler(0, 0, 0);
  const touchPosition = { x: 0, y: 0, pointerId: -1, node: null as GalaxyNode | null };
  let didDrag = false;

  const updateNodeAppearance = (): void => {
    nodes.forEach(({ technology, sprite }) => {
      const selected = technology.id === selectedTechnology?.id;
      const hovered = technology.id === hoveredNode?.technology.id;
      sprite.scale.setScalar(nodeSize * (selected ? 1.16 : hovered ? 1.22 : 1));
      (sprite.material as THREE.SpriteMaterial).opacity = selectedTechnology && !selected ? 0.48 : 1;
      (sprite.material as THREE.SpriteMaterial).color.set(selected ? "#efffbd" : "#ffffff");
    });
  };

  renderScene = (): void => {
    if (webglAvailable) {
      renderer.render(scene, camera);
    }
  };

  const renderFrame = (time: number): void => {
    animationFrame = 0;
    if (!isVisible || isPaused) {
      return;
    }

    if (time - lastFrameTime >= 32) {
      const delta = Math.min((time - lastFrameTime) / 1000, 0.08);
      lastFrameTime = time;
      globe.rotation.y += rotationSpeed * delta;
      nodes.forEach((node) => {
        node.sprite.position.y = node.baseY + Math.sin(time / 1600 + node.phase) * 0.012;
      });
      particles.rotation.y += delta * 0.012;
      renderScene();
    }

    animationFrame = window.requestAnimationFrame(renderFrame);
  };

  const startAnimation = (): void => {
    if (!isVisible || isPaused || animationFrame !== 0) {
      return;
    }
    lastFrameTime = performance.now() - 34;
    animationFrame = window.requestAnimationFrame(renderFrame);
  };

  const stopAnimation = (): void => {
    if (animationFrame !== 0) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
  };

  const resize = (): void => {
    const bounds = stage.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) {
      return;
    }
    const pixelRatio = Math.min(window.devicePixelRatio || 1, lowPower || bounds.width <= 540 ? 1 : 1.5);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(bounds.width, bounds.height, false);
    camera.aspect = bounds.width / bounds.height;
    camera.updateProjectionMatrix();
    renderScene();
  };

  const pickNode = (clientX: number, clientY: number): GalaxyNode | null => {
    const bounds = renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - bounds.left) / bounds.width) * 2 - 1;
    pointer.y = -((clientY - bounds.top) / bounds.height) * 2 + 1;
    globe.updateMatrixWorld(true);
    raycaster.setFromCamera(pointer, camera);
    const intersections = raycaster.intersectObjects(nodes.map((node) => node.sprite), false);
    camera.getWorldDirection(cameraDirection);
    cameraDirection.negate();
    for (const intersection of intersections) {
      const node = nodes.find((item) => item.sprite === intersection.object);
      if (!node) {
        continue;
      }
      node.sprite.getWorldPosition(projectedPosition);
      const facing = projectedPosition.normalize().dot(cameraDirection);
      if (facing > 0.08) {
        return node;
      }
    }
    return null;
  };

  const showTooltip = (node: GalaxyNode, clientX: number, clientY: number): void => {
    const bounds = stage.getBoundingClientRect();
    tooltip.textContent = `${node.technology.name} · ${node.technology.category}`;
    tooltip.style.left = `${Math.max(10, Math.min(clientX - bounds.left, bounds.width - 210))}px`;
    tooltip.style.top = `${Math.max(10, Math.min(clientY - bounds.top - 46, bounds.height - 44))}px`;
    tooltip.classList.add("is-visible");
  };

  const updateHoveredNode = (node: GalaxyNode | null, clientX: number, clientY: number): void => {
    if (hoveredNode !== node) {
      hoveredNode = node;
    }
    updateNodeAppearance();
    if (node) {
      stage.classList.add("is-hovering");
      showTooltip(node, clientX, clientY);
    } else {
      stage.classList.remove("is-hovering");
      tooltip.classList.remove("is-visible");
    }
    renderScene();
  };

  renderer.domElement.addEventListener("pointermove", (event: PointerEvent) => {
    if (touchPosition.pointerId === event.pointerId) {
      const deltaX = event.clientX - touchPosition.x;
      const deltaY = event.clientY - touchPosition.y;
      if (Math.abs(deltaX) + Math.abs(deltaY) > 5) {
        didDrag = true;
        if (!touchPosition.node) {
          globe.rotation.y += deltaX * 0.006;
          globe.rotation.x = THREE.MathUtils.clamp(globe.rotation.x + deltaY * 0.004, -0.65, 0.65);
          renderScene();
        }
        touchPosition.x = event.clientX;
        touchPosition.y = event.clientY;
      }
      return;
    }
    if (event.pointerType === "mouse") {
      updateHoveredNode(pickNode(event.clientX, event.clientY), event.clientX, event.clientY);
    }
  });

  renderer.domElement.addEventListener("pointerdown", (event: PointerEvent) => {
    touchPosition.x = event.clientX;
    touchPosition.y = event.clientY;
    touchPosition.pointerId = event.pointerId;
    touchPosition.node = pickNode(event.clientX, event.clientY);
    didDrag = false;
    renderer.domElement.setPointerCapture(event.pointerId);
  });

  renderer.domElement.addEventListener("pointerup", (event: PointerEvent) => {
    if (touchPosition.pointerId !== event.pointerId) {
      return;
    }
    if (!didDrag) {
      const node = pickNode(event.clientX, event.clientY) ?? touchPosition.node;
      if (node) {
        updateSelection(selectedTechnology?.id === node.technology.id ? null : node.technology);
      }
    }
    touchPosition.pointerId = -1;
    touchPosition.node = null;
  });

  renderer.domElement.addEventListener("pointercancel", () => {
    touchPosition.pointerId = -1;
    touchPosition.node = null;
  });

  renderer.domElement.addEventListener("pointerleave", () => {
    if (touchPosition.pointerId === -1) {
      updateHoveredNode(null, 0, 0);
    }
  });

  rotationToggle.setAttribute("aria-pressed", String(isPaused));
  rotationLabel.textContent = isPaused ? "Resume rotation" : "Pause rotation";
  if (reducedMotion) {
    status.textContent = "Rotation paused by reduced-motion preference · select a node to explore";
  }

  rotationToggle.addEventListener("click", () => {
    isPaused = !isPaused;
    rotationToggle.setAttribute("aria-pressed", String(isPaused));
    rotationToggle.setAttribute("aria-label", isPaused ? "Resume globe rotation" : "Pause globe rotation");
    rotationLabel.textContent = isPaused ? "Resume rotation" : "Pause rotation";
    if (isPaused) {
      stopAnimation();
    } else {
      startAnimation();
    }
  });

  resetButton.addEventListener("click", () => {
    globe.rotation.copy(initialRotation);
    nodes.forEach((node) => {
      node.sprite.position.y = node.baseY;
    });
    renderScene();
  });

  visibilityObserver = typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) {
        startAnimation();
      } else {
        stopAnimation();
      }
    }, { threshold: 0.12 })
    : null;
  visibilityObserver?.observe(stage);
  if (!visibilityObserver) {
    isVisible = true;
    startAnimation();
  }

  if (typeof ResizeObserver !== "undefined") {
    resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);
  } else {
    window.addEventListener("resize", resize);
  }

  renderer.domElement.addEventListener("webglcontextlost", (event: Event) => {
    event.preventDefault();
    stopAnimation();
    showFallback(new Error("The WebGL context was lost."));
    isPaused = true;
    visibilityObserver?.disconnect();
    resizeObserver?.disconnect();
    rotationToggle.setAttribute("aria-pressed", "true");
    rotationToggle.setAttribute("aria-label", "Globe rotation unavailable");
    rotationLabel.textContent = "Rotation unavailable";
    renderer.dispose();
  });

  resize();
  if (isPaused || !isVisible) {
    renderScene();
  }

  const dispose = (): void => {
    stopAnimation();
    visibilityObserver?.disconnect();
    resizeObserver?.disconnect();
    window.removeEventListener("resize", resize);
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) {
        object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach((material) => {
          if ("map" in material && material.map) {
            material.map.dispose();
          }
          material.dispose();
        });
      } else if (object instanceof THREE.Sprite) {
        object.material.map?.dispose();
        object.material.dispose();
      }
    });
    renderer.dispose();
  };
  window.addEventListener("pagehide", dispose, { once: true });
};

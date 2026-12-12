/* Portfolio navigation, project details, photo lightbox and Islands adventure. */

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const sections = [...document.querySelectorAll(".section-anchor")];
const navLinks = [...document.querySelectorAll(".nav-link")];

const updateActiveSection = () => {
  const marker = window.scrollY + 180;
  let currentId = "home";
  sections.forEach((section) => {
    if (section.offsetTop <= marker) currentId = section.id;
  });
  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
};

window.addEventListener("scroll", updateActiveSection, { passive: true });
updateActiveSection();

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxClose = document.querySelector("#lightbox-close");

if (lightbox && lightboxImage && lightboxClose) {
  document.querySelectorAll(".photo-button").forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;
      lightbox.showModal();
    });
  });
  lightboxClose.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

const projectData = {
  logic: {
    kicker: "Project 01",
    title: "Logic Gates",
    description: "Construction of simple logic gates using transistors and other electronic components.",
    role: "Edited the video recordings, introduced the team members, and prepared and presented the conclusion.",
    skills: "Electronics, transistors, video editing, teamwork and presentation"
  },
  hour: {
    kicker: "Project 02",
    title: "Hour of Code",
    description: "Organized an event to introduce coding to a community and teach children programming.",
    role: "Explained Bug Arena, taught children three algorithm levels, supervised the children, and narrated parts of the project video.",
    skills: "Programming concepts, teaching, supervision and presentation"
  },
  robotics: {
    kicker: "Project 03",
    title: "LEGO Line-Following Robot",
    description: "Programmed a LEGO robot to follow a line using a LEGO Mindstorms EV3 setup.",
    role: "Created the robot code, controlled the robot during experiments, managed the EV3 brick, connected wires and handled testing.",
    skills: "LEGO Mindstorms EV3, programming, electronics and experimentation"
  },
  website: {
    kicker: "Project 04",
    title: "Personal Website",
    description: "Designed and developed a personal portfolio website and hosted it on GitHub.",
    role: "Completed the project individually, designed the layout and structure, developed the website and organized its content.",
    skills: "HTML, CSS, JavaScript and GitHub Pages"
  }
};

const projectDialog = document.querySelector("#project-dialog");
const projectDialogClose = document.querySelector("#project-dialog-close");

document.querySelectorAll(".learn-button").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectData[button.dataset.project];
    if (!project || !projectDialog) return;
    document.querySelector("#project-dialog-kicker").textContent = project.kicker;
    document.querySelector("#project-dialog-title").textContent = project.title;
    document.querySelector("#project-dialog-description").textContent = project.description;
    document.querySelector("#project-dialog-role").textContent = project.role;
    document.querySelector("#project-dialog-skills").textContent = project.skills;
    projectDialog.showModal();
  });
});

if (projectDialogClose && projectDialog) {
  projectDialogClose.addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) projectDialog.close();
  });
}

const githubLink = document.querySelector("#github-link");
if (githubLink) {
  githubLink.href = "https://github.com/DenizNaghi/Personal-Portfolio";
  githubLink.target = "_blank";
  githubLink.rel = "noopener";
}
/* Islands game: an original pixel-art broom flight through a storybook sky. */
const canvas = document.querySelector("#island-canvas");
const welcome = document.querySelector("#game-welcome");
const startButton = document.querySelector("#start-adventure");
const islandPanel = document.querySelector("#island-panel");
const closeIslandPanel = document.querySelector("#close-island-panel");
const completionPanel = document.querySelector("#completion-panel");
const replayButton = document.querySelector("#replay-adventure");
const restartButton = document.querySelector("#restart-game");
const progressText = document.querySelector("#island-progress");
const progressBar = document.querySelector("#progress-bar");
const heartProgress = document.querySelector("#heart-progress");
const visitButton = document.querySelector("#visit-island");

if (canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const WORLD = { width: 2480, height: 1180 };
  const islands = [
    { id: "about", x: 210, y: 475, radius: 115, width: 190, color: "#f5c2d0", stone: "#a889a8", icon: "✿", title: "About Me", kicker: "The story begins", copy: "I am an Electrical and Electronics Engineering student at ADA University, interested in technology, programming, and robotics. I enjoy practical projects, discovering how things work, and building skills to solve real-world problems.", landmark: "garden" },
    { id: "education", x: 660, y: 260, radius: 120, width: 205, color: "#f6df9a", stone: "#b59e84", icon: "✦", title: "Education", kicker: "A place to learn", copy: "ADA University — Electrical and Electronics Engineering (2026–2030). My academic interests include robotics, electronics, programming, and automation, especially the ways hardware and software work together.", landmark: "academy" },
    { id: "skills", x: 1110, y: 650, radius: 120, width: 205, color: "#cfc5ef", stone: "#9286b6", icon: "❋", title: "Skills & Interests", kicker: "Tools in my satchel", copy: "Programming: Python and Blender. Robotics: LEGO Mindstorms EV3 and Arduino. I am proficient in Microsoft Office programs, and enjoy computer games, tennis, and volunteering.", landmark: "grove" },
    { id: "projects", x: 1640, y: 285, radius: 135, width: 225, color: "#bde6d2", stone: "#739b8d", icon: "⚙", title: "Projects", kicker: "Made with curiosity", copy: "Four projects from my learning journey: transistor logic gates, a community Hour of Code, a LEGO line-following robot, and this personal portfolio. Explore the snapshots and summaries below.", landmark: "workshop" },
    { id: "dreams", x: 2200, y: 550, radius: 125, width: 215, color: "#aee2e8", stone: "#709ca7", icon: "☾", title: "Dreams & Activities", kicker: "The next chapter", copy: "I have volunteered at the U17 World Championship Wrestling, Baku City Circuit, and Sabah FK Champions League games. I hope to grow into a successful engineer, gain experience in robotics and automation, and apply what I learn to real-world challenges.", landmark: "lighthouse" }
  ];
  const projectShowcase = [
    { title: "Logic Gates", image: "images/logic-gates.jpg", alt: "Transistor and electronic components used for logic gates", detail: "Built simple logic gates from transistors and electronic components. Edited the video, introduced teammates, and presented the conclusion." },
    { title: "Hour of Code", image: "images/hour-of-code.jpg", alt: "Children learning programming at a community event", detail: "Helped introduce coding to children: explained Bug Arena, taught three algorithm levels, supervised coding, and narrated parts of the video." },
    { title: "LEGO Line-Following Robot", image: "images/line-following-robot.jpg", alt: "LEGO Mindstorms robot following a black line", detail: "Programmed a LEGO Mindstorms EV3 robot to follow a line, then managed the brick and connections during experiments." },
    { title: "Personal Portfolio", image: "images/personal-website.jpg", alt: "Illustrated portfolio website concept", detail: "Designed and built this portfolio individually, organized its content, and hosted it with GitHub Pages." }
  ];
  const discovered = new Set();
  const keys = Object.create(null);
  const stars = Array.from({ length: 92 }, (_, index) => ({
    x: (index * 197 + 41) % WORLD.width,
    y: (index * 113 + 29) % WORLD.height,
    size: index % 7 === 0 ? 3 : 2,
    phase: index * 0.73
  }));
  const motes = Array.from({ length: 24 }, (_, index) => ({
    x: (index * 149 + 67) % WORLD.width,
    y: (index * 211 + 90) % WORLD.height,
    phase: index * 1.37,
    hue: index % 3
  }));
  let started = false;
  let panelOpen = false;
  let lastTime = 0;
  let nearestIsland = null;
  let completionTimer = 0;
  let camera = { x: 0, y: 0 };

  const player = {
    x: 120,
    y: 420,
    vx: 0,
    vy: 0,
    facing: 1,
    radius: 18,
    speed: 310
  };

  const setProgress = () => {
    const count = discovered.size;
    progressText.textContent = `${count} / ${islands.length}`;
    progressBar.style.width = `${(count / islands.length) * 100}%`;
    heartProgress.textContent = Array.from({ length: islands.length }, (_, index) => index < count ? "♥" : "♡").join(" ");
    heartProgress.setAttribute("aria-label", `${count} of ${islands.length} islands discovered`);
  };

  const clearKeys = () => {
    Object.keys(keys).forEach((key) => { keys[key] = false; });
  };

  const resetGame = () => {
    window.clearTimeout(completionTimer);
    discovered.clear();
    player.x = 120;
    player.y = 420;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    camera.x = 0;
    camera.y = 0;
    started = true;
    panelOpen = false;
    nearestIsland = null;
    clearKeys();
    if (islandPanel) islandPanel.hidden = true;
    if (completionPanel) completionPanel.hidden = true;
    if (welcome) welcome.hidden = true;
    if (visitButton) visitButton.hidden = true;
    setProgress();
  };

  const renderProjectShowcase = () => {
    const container = document.querySelector("#island-projects");
    if (!container) return;
    container.innerHTML = projectShowcase.map((project) => `
      <article class="island-project-card">
        <img src="${project.image}" alt="${project.alt}" loading="lazy">
        <div><h4>${project.title}</h4><p>${project.detail}</p></div>
      </article>
    `).join("");
    container.hidden = false;
  };

  const showIsland = (island) => {
    if (!islandPanel || panelOpen || !island) return;
    discovered.add(island.id);
    setProgress();
    document.querySelector("#island-panel-icon").textContent = island.icon;
    document.querySelector("#island-panel-kicker").textContent = island.kicker;
    document.querySelector("#island-panel-title").textContent = island.title;
    document.querySelector("#island-panel-copy").textContent = island.copy;
    const projectContainer = document.querySelector("#island-projects");
    if (projectContainer) projectContainer.hidden = island.id !== "projects";
    if (island.id === "projects") renderProjectShowcase();
    islandPanel.hidden = false;
    panelOpen = true;
    clearKeys();

    if (discovered.size === islands.length) {
      completionTimer = window.setTimeout(() => {
        islandPanel.hidden = true;
        panelOpen = false;
        completionPanel.hidden = false;
      }, 1300);
    }
  };

  const closePanel = () => {
    if (!islandPanel) return;
    islandPanel.hidden = true;
    panelOpen = false;
  };

  const getNearestIsland = () => {
    let nearest = null;
    let distance = Infinity;
    islands.forEach((island) => {
      const currentDistance = Math.hypot(player.x - island.x, player.y - (island.y - 16));
      if (currentDistance < island.radius + 78 && currentDistance < distance) {
        nearest = island;
        distance = currentDistance;
      }
    });
    return nearest;
  };

  const interact = () => {
    if (started && !panelOpen && nearestIsland) showIsland(nearestIsland);
  };

  const fillRect = (x, y, width, height, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(width), Math.round(height));
  };

  const drawCloud = (x, y, scale, alpha) => {
    ctx.globalAlpha = alpha;
    fillRect(x + 12 * scale, y, 46 * scale, 12 * scale, "#fffdf9");
    fillRect(x, y + 10 * scale, 76 * scale, 15 * scale, "#fffdf9");
    fillRect(x + 9 * scale, y + 20 * scale, 58 * scale, 8 * scale, "#fffdf9");
    ctx.globalAlpha = 1;
  };

  const drawCastle = (x, y, time) => {
    const twinkle = Math.sin(time * 0.004 + x) > 0.6;
    fillRect(x + 8, y - 54, 46, 54, "#b8a7c7");
    fillRect(x, y - 38, 62, 38, "#d4c4d9");
    fillRect(x + 15, y - 67, 14, 13, "#8d7aab");
    fillRect(x + 10, y - 79, 24, 12, "#8d7aab");
    fillRect(x + 44, y - 59, 12, 12, "#8d7aab");
    fillRect(x + 39, y - 72, 22, 13, "#8d7aab");
    fillRect(x + 28, y - 23, 12, 23, "#79678f");
    fillRect(x + 5, y - 27, 8, 8, twinkle ? "#fff4b1" : "#f4e3a8");
    fillRect(x + 48, y - 27, 8, 8, "#f4e3a8");
  };

  const drawTree = (x, y, scale = 1) => {
    fillRect(x - 4 * scale, y - 28 * scale, 9 * scale, 30 * scale, "#765a56");
    fillRect(x - 17 * scale, y - 44 * scale, 34 * scale, 13 * scale, "#648f7a");
    fillRect(x - 11 * scale, y - 54 * scale, 24 * scale, 15 * scale, "#7ca990");
    fillRect(x - 5 * scale, y - 61 * scale, 13 * scale, 12 * scale, "#9ac3a5");
    fillRect(x - 12 * scale, y - 44 * scale, 5 * scale, 4 * scale, "#f3dd91");
  };

  const drawFlowers = (x, y, time, seed) => {
    for (let i = 0; i < 4; i++) {
      const px = x + (i - 1.5) * 17;
      const sway = Math.sin(time * 0.003 + seed + i) * 2;
      fillRect(px + sway, y - 13, 3, 13, "#568b70");
      fillRect(px - 3 + sway, y - 19, 4, 4, i % 2 ? "#f5a9ba" : "#f6df9a");
      fillRect(px + 1 + sway, y - 19, 4, 4, "#fff2cc");
      fillRect(px + sway, y - 15, 4, 4, "#fffdf1");
    }
  };

  const drawIsland = (island, time) => {
    const bob = Math.sin(time * 0.001 + island.x) * 5;
    const x = island.x - camera.x;
    const y = island.y - camera.y + bob;
    if (x < -island.width || x > W + island.width || y < -180 || y > H + 180) return;

    // Floating rock strata and grass-topped, stepped island.
    fillRect(x - island.width / 2 + 14, y + 15, island.width - 28, 12, island.stone);
    fillRect(x - island.width / 2 + 30, y + 27, island.width - 60, 12, "#887d9b");
    fillRect(x - island.width / 2 + 49, y + 39, island.width - 98, 9, "#746b89");
    fillRect(x - island.width / 2, y, island.width, 16, island.color);
    fillRect(x - island.width / 2 + 12, y - 7, island.width - 24, 8, "#e5f2d5");
    fillRect(x - island.width / 2 + 28, y - 12, island.width - 56, 6, "#f4f4d5");

    // Sparkling waterfall ribbons under islands with a waterfall landmark.
    if (island.landmark === "lighthouse" || island.landmark === "garden") {
      for (let i = 0; i < 4; i++) {
        const fall = (time * 0.055 + i * 19) % 74;
        fillRect(x - 26 + i * 16, y + 28 + fall, 4, 14, i % 2 ? "#a8e7f2" : "#d2f6f7");
      }
    }

    if (island.landmark === "academy") drawCastle(x - 26, y - 9, time);
    if (island.landmark === "garden" || island.landmark === "grove") {
      drawTree(x - 47, y - 7, 0.9);
      drawTree(x + 46, y - 7, 0.72);
    }
    if (island.landmark === "workshop") {
      drawCastle(x - 34, y - 7, time);
      fillRect(x + 48, y - 35, 18, 28, "#c58489");
      fillRect(x + 44, y - 43, 26, 10, "#9b6b87");
      fillRect(x + 55, y - 28, 6, 8, "#fff0bc");
    }
    if (island.landmark === "lighthouse") {
      fillRect(x - 8, y - 39, 16, 40, "#fff0d2");
      fillRect(x - 12, y - 47, 24, 9, "#db8790");
      fillRect(x - 5, y - 32, 7, 8, "#f1bf79");
      ctx.globalAlpha = 0.25 + (Math.sin(time * 0.004) + 1) * 0.12;
      fillRect(x - 57, y - 43, 48, 4, "#fff1b1");
      ctx.globalAlpha = 1;
    }

    drawFlowers(x + 8, y - 7, time, island.x);
    ctx.textAlign = "center";
    ctx.font = "bold 13px Trebuchet MS";
    ctx.fillStyle = "#314a61";
    ctx.fillText(discovered.has(island.id) ? `♥ ${island.title}` : island.title, x, y - 28);
    ctx.fillStyle = "#fff9e9";
    ctx.fillRect(x - 8, y - 4, 16, 4);
    ctx.fillRect(x - 4, y - 8, 8, 4);
    ctx.fillStyle = "#e9a1b5";
    ctx.fillRect(x - 4, y - 4, 8, 4);
  };

  const drawStudent = (time) => {
    const bob = Math.sin(time * 0.012) * 2 + Math.min(Math.abs(player.vx + player.vy) * 0.006, 2);
    const angle = Math.max(-0.2, Math.min(0.2, player.vy * 0.00055 - player.vx * 0.00015));
    const x = Math.round(player.x - camera.x);
    const y = Math.round(player.y - camera.y + bob);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(player.facing, 1);
    ctx.rotate(angle);

    // Broom handle, tied bristles and subtle motion trail.
    fillRect(-35, 11, 66, 4, "#79563e");
    fillRect(-43, 8 + Math.sin(time * 0.02) * 1.5, 12, 4, "#c99a61");
    fillRect(-47, 5 + Math.sin(time * 0.02) * 1.5, 5, 12, "#d8b576");
    fillRect(-39, 6, 5, 3, "#e6c88c");
    if (Math.abs(player.vx) + Math.abs(player.vy) > 80) {
      ctx.globalAlpha = 0.32;
      fillRect(-65, 16, 22, 2, "#fff8d8");
      fillRect(-59, 21, 15, 2, "#d4f4f2");
      ctx.globalAlpha = 1;
    }

    // Student robe and fluttering scarf.
    fillRect(-7, -4, 22, 20, "#75689c");
    fillRect(-12, 2 + Math.sin(time * 0.018) * 2, 7, 13, "#8e80b1");
    fillRect(13, 0, 6, 12, "#665d8a");
    fillRect(1, -3, 5, 16, "#f4d487");
    fillRect(4, 1, 3, 13, "#e7a9bd");
    fillRect(11, -11, 13, 4, "#9a644f");
    fillRect(20, -14 + Math.sin(time * 0.016) * 2, 8, 4, "#9a644f");

    // Face, wind-blown hair and a small original student cap.
    fillRect(-1, -17, 17, 14, "#f2c99e");
    fillRect(-4, -19, 19, 5, "#4f3d54");
    fillRect(-7, -15, 6, 10, "#4f3d54");
    fillRect(1, -13, 2, 2, "#3b3443");
    fillRect(9, -13, 2, 2, "#3b3443");
    fillRect(5, -8, 4, 2, "#be7481");
    fillRect(-4, -22, 19, 4, "#665887");
    fillRect(-1, -26, 13, 4, "#665887");
    fillRect(10, -23, 8, 3, "#e5c27c");

    // Feet and robe details.
    fillRect(-5, 15, 8, 4, "#493d5c");
    fillRect(7, 15, 8, 4, "#493d5c");
    fillRect(3, 4, 3, 3, "#f8e9b9");
    ctx.restore();

    // Warm pixel shadow/glow beneath the flyer.
    ctx.globalAlpha = 0.22;
    fillRect(x - 15, y + 25, 30, 3, "#fff2c6");
    ctx.globalAlpha = 1;
  };

  const drawSky = (time) => {
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#8bcde9");
    sky.addColorStop(0.55, "#c3e8f1");
    sky.addColorStop(1, "#f5e7ee");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Distant watercolor cloud banks.
    drawCloud(40 - camera.x * 0.11, 90 - camera.y * 0.08, 1.3, 0.55);
    drawCloud(470 - camera.x * 0.09, 205 - camera.y * 0.1, 1.05, 0.48);
    drawCloud(760 - camera.x * 0.13, 65 - camera.y * 0.07, 1.2, 0.55);
    for (let i = 0; i < 6; i++) {
      const driftX = ((i * 181 - camera.x * 0.2 + time * (0.006 + i * 0.0002)) % (W + 190)) - 95;
      const driftY = 315 + (i % 3) * 78 - camera.y * 0.12;
      drawCloud(driftX, driftY, 0.62 + (i % 2) * 0.18, 0.28);
    }

    stars.forEach((star) => {
      const sx = star.x - camera.x * 0.28;
      const sy = star.y - camera.y * 0.24;
      if (sx < -5 || sx > W + 5 || sy < -5 || sy > H + 5) return;
      const alpha = 0.38 + (Math.sin(time * 0.002 + star.phase) + 1) * 0.28;
      ctx.globalAlpha = alpha;
      fillRect(sx, sy, star.size, star.size, star.size === 3 ? "#fff6be" : "#fffdf0");
      if (star.size === 3) {
        fillRect(sx - 3, sy + 1, 8, 1, "#fffdf0");
        fillRect(sx + 1, sy - 3, 1, 8, "#fffdf0");
      }
      ctx.globalAlpha = 1;
    });

    motes.forEach((mote) => {
      const sx = (mote.x - camera.x * 0.72 + time * 0.012) % WORLD.width;
      const sy = mote.y - camera.y * 0.7 + Math.sin(time * 0.002 + mote.phase) * 9;
      if (sx < -4 || sx > W + 4 || sy < -4 || sy > H + 4) return;
      ctx.globalAlpha = 0.35 + (Math.sin(time * 0.004 + mote.phase) + 1) * 0.3;
      fillRect(sx, sy, 3, 3, mote.hue === 0 ? "#fff3ad" : mote.hue === 1 ? "#f7b7cc" : "#fffdf3");
      ctx.globalAlpha = 1;
    });
  };

  const update = (dt, time) => {
    if (!started || panelOpen) {
      player.vx *= 0.85;
      player.vy *= 0.85;
      return;
    }

    let dx = 0;
    let dy = 0;
    if (keys.ArrowLeft || keys.KeyA) dx -= 1;
    if (keys.ArrowRight || keys.KeyD) dx += 1;
    if (keys.ArrowUp || keys.KeyW) dy -= 1;
    if (keys.ArrowDown || keys.KeyS) dy += 1;
    if (dx !== 0 && dy !== 0) {
      dx *= Math.SQRT1_2;
      dy *= Math.SQRT1_2;
    }

    const response = Math.min(1, dt * 5.5);
    player.vx += (dx * player.speed - player.vx) * response;
    player.vy += (dy * player.speed - player.vy) * response;
    if (dx === 0) player.vx *= Math.max(0, 1 - dt * 1.7);
    if (dy === 0) player.vy *= Math.max(0, 1 - dt * 1.7);
    if (dx !== 0) player.facing = dx < 0 ? -1 : 1;
    player.x = Math.max(36, Math.min(WORLD.width - 36, player.x + player.vx * dt));
    player.y = Math.max(55, Math.min(WORLD.height - 65, player.y + player.vy * dt));

    const targetX = Math.max(0, Math.min(WORLD.width - W, player.x - W * 0.48));
    const targetY = Math.max(0, Math.min(WORLD.height - H, player.y - H * 0.52));
    camera.x += (targetX - camera.x) * Math.min(1, dt * 3.2);
    camera.y += (targetY - camera.y) * Math.min(1, dt * 3.2);

    nearestIsland = getNearestIsland();
    if (visitButton) {
      visitButton.hidden = !nearestIsland;
      if (nearestIsland) visitButton.textContent = `Visit ${nearestIsland.title} · E`;
    }
  };

  const draw = (time) => {
    ctx.clearRect(0, 0, W, H);
    drawSky(time);
    islands.forEach((island) => drawIsland(island, time));
    drawStudent(time);

    if (nearestIsland && !panelOpen) {
      const promptX = nearestIsland.x - camera.x;
      const promptY = nearestIsland.y - camera.y - 60;
      fillRect(promptX - 68, promptY - 13, 136, 23, "rgba(255,250,240,0.9)");
      ctx.fillStyle = "#4c5571";
      ctx.font = "bold 12px Trebuchet MS";
      ctx.textAlign = "center";
      ctx.fillText("E  ·  Visit island", promptX, promptY + 3);
    }
    if (!started) {
      ctx.fillStyle = "rgba(73, 83, 117, 0.88)";
      ctx.font = "bold 13px Trebuchet MS";
      ctx.textAlign = "center";
      ctx.fillText("A world of little wonders is waiting", W / 2, H - 22);
    }
  };

  const loop = (time) => {
    const dt = Math.min((time - lastTime) / 1000 || 0, 0.032);
    lastTime = time;
    update(dt, time);
    draw(time);
    requestAnimationFrame(loop);
  };

  window.addEventListener("keydown", (event) => {
    const movementKeys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"];
    if (movementKeys.includes(event.code)) event.preventDefault();
    keys[event.code] = true;
    if (event.code === "KeyE") interact();
  });
  window.addEventListener("keyup", (event) => {
    keys[event.code] = false;
  });
  window.addEventListener("blur", clearKeys);

  document.querySelectorAll(".mobile-controls button[data-control]").forEach((button) => {
    const control = button.dataset.control;
    const code = {
      up: "ArrowUp",
      down: "ArrowDown",
      left: "ArrowLeft",
      right: "ArrowRight"
    }[control];
    const press = (event) => {
      event.preventDefault();
      if (control === "interact") interact();
      else if (code) keys[code] = true;
    };
    const release = (event) => {
      event.preventDefault();
      if (code) keys[code] = false;
    };
    button.addEventListener("pointerdown", press);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("pointerleave", release);
  });

  if (startButton) startButton.addEventListener("click", resetGame);
  if (replayButton) replayButton.addEventListener("click", resetGame);
  if (restartButton) restartButton.addEventListener("click", resetGame);
  if (closeIslandPanel) closeIslandPanel.addEventListener("click", closePanel);
  if (visitButton) visitButton.addEventListener("click", interact);

  setProgress();
  requestAnimationFrame(loop);
}

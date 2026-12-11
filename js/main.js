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
    title: "Logic gates",
    description: "[Describe what you built or demonstrated with logic gates, the problem you explored, and what you learned.]",
    role: "[Your contribution]",
    skills: "[Logic concepts, tools, software or other skills]"
  },
  hour: {
    kicker: "Project 02",
    title: "Hour of Code",
    description: "[Describe your Hour of Code activity, the audience, what you taught, and what you learned.]",
    role: "[Your contribution]",
    skills: "[Programming concepts, presentation or teaching tools]"
  },
  robotics: {
    kicker: "Project 03",
    title: "Robotics Project",
    description: "[Describe the robot or system you created, how it worked, and the challenge it solved.]",
    role: "[Your contribution]",
    skills: "[Robotics, electronics, programming or teamwork skills]"
  },
  website: {
    kicker: "Project 04",
    title: "Personal Website",
    description: "[Describe this portfolio website, its design direction, and the features you implemented.]",
    role: "Designed and developed the complete portfolio experience",
    skills: "HTML, CSS, JavaScript"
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
/* Islands game */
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

if (canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const floorY = 420;
  const islands = [
    { id: "about", x: 92, y: 354, w: 145, h: 66, color: "#f3a9ba", accent: "#d97891", icon: "🌼", title: "About Me Island", kicker: "My story", copy: "[A short personal introduction and background.]" },
    { id: "education", x: 250, y: 312, w: 150, h: 108, color: "#f7d66d", accent: "#d5ae4d", icon: "🎓", title: "Education Island", kicker: "My learning journey", copy: "[University, degree or major, and subjects you are studying.]" },
    { id: "skills", x: 408, y: 346, w: 145, h: 74, color: "#bdb2df", accent: "#8d80b9", icon: "✨", title: "Skills Island", kicker: "What I can do", copy: "[Technical skills, soft skills, interests and strengths.]" },
    { id: "projects", x: 563, y: 300, w: 150, h: 120, color: "#73b56a", accent: "#518d4a", icon: "🛠️", title: "Projects Island", kicker: "Things I’ve created", copy: "[Project achievements, contributions and things you have made.]" },
    { id: "dreams", x: 718, y: 348, w: 145, h: 72, color: "#72c7c0", accent: "#479b94", icon: "🚀", title: "Dreams & Activities Island", kicker: "Where I’m going", copy: "[Volunteering, hobbies, extracurricular activities and future goals.]" }
  ];
  const discovered = new Set();
  const keys = {};
  let started = false;
  let panelOpen = false;
  let lastTime = 0;
  let frameId = 0;

  const player = {
    x: 32,
    y: floorY - 48,
    w: 38,
    h: 48,
    vx: 0,
    vy: 0,
    speed: 210,
    jumpSpeed: 510,
    grounded: true,
    facing: 1,
    landTime: 0
  };

  const setProgress = () => {
    const count = discovered.size;
    progressText.textContent = `${count} / 5`;
    progressBar.style.width = `${count * 20}%`;
  };

  const resetGame = () => {
    discovered.clear();
    player.x = 32;
    player.y = floorY - player.h;
    player.vx = 0;
    player.vy = 0;
    player.grounded = true;
    player.landTime = 0;
    started = true;
    panelOpen = false;
    if (islandPanel) islandPanel.hidden = true;
    if (completionPanel) completionPanel.hidden = true;
    if (welcome) welcome.hidden = true;
    setProgress();
  };

  const showIsland = (island) => {
    if (!islandPanel || panelOpen) return;
    discovered.add(island.id);
    setProgress();
    document.querySelector("#island-panel-icon").textContent = island.icon;
    document.querySelector("#island-panel-kicker").textContent = island.kicker;
    document.querySelector("#island-panel-title").textContent = island.title;
    document.querySelector("#island-panel-copy").textContent = island.copy;
    islandPanel.hidden = false;
    panelOpen = true;

    if (discovered.size === islands.length) {
      window.setTimeout(() => {
        islandPanel.hidden = true;
        panelOpen = false;
        completionPanel.hidden = false;
      }, 900);
    }
  };

  const closePanel = () => {
    if (!islandPanel) return;
    islandPanel.hidden = true;
    panelOpen = false;
  };

  const interact = () => {
    if (!started || panelOpen) return;
    let nearest = null;
    let nearestDistance = 82;
    islands.forEach((island) => {
      const islandCenter = island.x + island.w / 2;
      const playerCenter = player.x + player.w / 2;
      const distance = Math.abs(playerCenter - islandCenter);
      if (distance < nearestDistance) {
        nearest = island;
        nearestDistance = distance;
      }
    });
    if (nearest) showIsland(nearest);
  };

  const drawCloud = (x, y, scale = 1) => {
    ctx.fillStyle = "rgba(255,255,255,0.82)";
    ctx.beginPath();
    ctx.arc(x, y, 17 * scale, 0, Math.PI * 2);
    ctx.arc(x + 24 * scale, y - 8 * scale, 25 * scale, 0, Math.PI * 2);
    ctx.arc(x + 52 * scale, y, 18 * scale, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawPalm = (x, y, scale = 1) => {
    ctx.strokeStyle = "#8b6247";
    ctx.lineWidth = 7 * scale;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 5 * scale, y - 35 * scale, x + 3 * scale, y - 67 * scale);
    ctx.stroke();
    ctx.fillStyle = "#4f9653";
    for (let i = 0; i < 5; i++) {
      const angle = -2.4 + i * 1.2;
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(angle) * 24 * scale, y - 66 * scale + Math.sin(angle) * 14 * scale, 30 * scale, 9 * scale, angle, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawIsland = (island, time) => {
    const bob = Math.sin(time * 0.0015 + island.x) * 3;
    ctx.fillStyle = "#5d9d56";
    ctx.beginPath();
    ctx.ellipse(island.x + island.w / 2, island.y + island.h - 8 + bob, island.w / 2, island.h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e9ce83";
    ctx.beginPath();
    ctx.ellipse(island.x + island.w / 2, island.y + island.h - 14 + bob, island.w * 0.42, island.h * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = island.accent;
    ctx.beginPath();
    ctx.arc(island.x + island.w * 0.72, island.y + 18 + bob, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = island.color;
    ctx.beginPath();
    ctx.arc(island.x + island.w * 0.72, island.y + 13 + bob, 19, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.arc(island.x + island.w * 0.72, island.y + 13 + bob, 6, 0, Math.PI * 2);
    ctx.fill();

    drawPalm(island.x + island.w * 0.24, island.y + 62 + bob, 0.55);

    ctx.fillStyle = discovered.has(island.id) ? "#fff" : "#26353a";
    ctx.font = "700 15px Trebuchet MS";
    ctx.textAlign = "center";
    ctx.fillText(discovered.has(island.id) ? "✓ " + island.title : island.title, island.x + island.w / 2, island.y - 42 + bob);

    ctx.strokeStyle = "#26353a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(island.x + island.w / 2 - 18, island.y + island.h - 30 + bob);
    ctx.lineTo(island.x + island.w / 2 - 18, island.y + island.h - 82 + bob);
    ctx.lineTo(island.x + island.w / 2 + 34, island.y + island.h - 82 + bob);
    ctx.lineTo(island.x + island.w / 2 + 18, island.y + island.h - 66 + bob);
    ctx.lineTo(island.x + island.w / 2 + 34, island.y + island.h - 50 + bob);
    ctx.closePath();
    ctx.fillStyle = discovered.has(island.id) ? "#ef7f70" : "#fff0a4";
    ctx.fill();
    ctx.stroke();
  };

  const drawPlayer = (time) => {
    const walking = Math.abs(player.vx) > 10 && player.grounded;
    const jumping = !player.grounded;
    const idleBob = !walking && !jumping ? Math.sin(time * 0.003) * 1.1 : 0;
    const walkBounce = walking ? Math.abs(Math.sin(time * 0.018)) * 3.2 : 0;
    const blinkCycle = (time * 0.001) % 4.2;
    const blinking = blinkCycle > 3.75 && blinkCycle < 3.92;
    const landing = player.landTime > 0;
    const landingScale = landing ? Math.sin((player.landTime / 0.18) * Math.PI) : 0;
    const scaleX = 1 + landingScale * 0.13;
    const scaleY = 1 - landingScale * 0.16;
    const earLift = jumping ? Math.min(Math.max(-player.vy / 520, -0.12), 0.38) : 0;
    const earPhase = walking ? Math.sin(time * 0.018) * 0.07 : Math.sin(time * 0.003) * 0.025;

    ctx.save();
    ctx.translate(
      player.x + player.w / 2,
      player.y + player.h / 2 + idleBob + walkBounce
    );
    ctx.scale(player.facing, 1);
    ctx.scale(scaleX, scaleY);

    // Soft shadow stays level while the bunny squashes, bounces or jumps.
    ctx.fillStyle = "rgba(38, 53, 58, 0.16)";
    ctx.beginPath();
    ctx.ellipse(0, 24 - walkBounce, 17, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fluffy cream body.
    ctx.fillStyle = "#fff1da";
    ctx.beginPath();
    ctx.ellipse(0, 7, 16, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tiny pink cheek tufts and fluffy tail.
    ctx.fillStyle = "#f7bfd0";
    ctx.beginPath();
    ctx.arc(-14, 5, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(14, 10, 6.5, 0, Math.PI * 2);
    ctx.fill();

    // Short legs with little feet.
    const step = walking ? Math.sin(time * 0.018) * 3 : 0;
    ctx.fillStyle = "#fff1da";
    ctx.beginPath();
    ctx.ellipse(-8 + step, 21, 7, 4.5, -0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(8 - step, 21, 7, 4.5, 0.12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f1b6c7";
    ctx.beginPath();
    ctx.ellipse(-8 + step, 22.5, 3.5, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(8 - step, 22.5, 3.5, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Long, naturally animated floppy ears.
    const drawEar = (side) => {
      ctx.save();
      ctx.translate(side * 8, -12);
      ctx.rotate(side * (0.12 + earLift + earPhase));
      ctx.fillStyle = "#fff1da";
      ctx.beginPath();
      ctx.ellipse(0, -18, 6.5, 22, side * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f3b6c5";
      ctx.beginPath();
      ctx.ellipse(0, -19, 3, 15, side * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawEar(-1);
    drawEar(1);

    // Round head and soft crown fur.
    ctx.fillStyle = "#fff7e8";
    ctx.beginPath();
    ctx.arc(0, -15, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-5, -29, 5.5, 0, Math.PI * 2);
    ctx.arc(1, -31, 5.5, 0, Math.PI * 2);
    ctx.arc(7, -29, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Expressive eyes, blush and sweet smile.
    ctx.fillStyle = "#4b4247";
    if (blinking) {
      ctx.strokeStyle = "#4b4247";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-9, -16);
      ctx.quadraticCurveTo(-6.5, -14.5, -4, -16);
      ctx.moveTo(4, -16);
      ctx.quadraticCurveTo(6.5, -14.5, 9, -16);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(-7, -17, 3.1, 0, Math.PI * 2);
      ctx.arc(7, -17, 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(-6, -18.2, 1, 0, Math.PI * 2);
      ctx.arc(8, -18.2, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#ef9eb5";
    ctx.beginPath();
    ctx.ellipse(-11, -10, 4.2, 2.5, 0, 0, Math.PI * 2);
    ctx.ellipse(11, -10, 4.2, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#df91a7";
    ctx.beginPath();
    ctx.moveTo(-2, -12);
    ctx.quadraticCurveTo(0, -9.5, 2, -12);
    ctx.quadraticCurveTo(0, -7.5, -2, -12);
    ctx.fill();
    ctx.strokeStyle = "#8d5968";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-4, -8);
    ctx.quadraticCurveTo(0, -4.5, 4, -8);
    ctx.stroke();

    ctx.restore();
  };

  const draw = (time) => {
    ctx.clearRect(0, 0, W, H);
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#75bdd2");
    sky.addColorStop(0.7, "#9eddea");
    sky.addColorStop(1, "#61b7c9");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    drawCloud(80, 75, 0.8);
    drawCloud(420, 55, 1);
    drawCloud(760, 90, 0.65);

    ctx.fillStyle = "rgba(255,255,255,0.22)";
    for (let x = -20; x < W; x += 130) {
      const y = 438 + Math.sin(time * 0.002 + x) * 5;
      ctx.beginPath();
      ctx.ellipse(x, y, 55, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    islands.forEach((island) => drawIsland(island, time));
    drawPlayer(time);

    ctx.fillStyle = "#26353a";
    ctx.font = "700 13px Trebuchet MS";
    ctx.textAlign = "left";
    ctx.fillText(started ? "Press E near an island" : "Start the adventure", 18, H - 18);
  };

  const update = (dt) => {
    if (!started || panelOpen) {
      player.vx = 0;
      if (player.landTime > 0) player.landTime = Math.max(0, player.landTime - dt);
      return;
    }
    const wasGrounded = player.grounded;
    let direction = 0;
    if (keys.ArrowLeft || keys.KeyA) direction -= 1;
    if (keys.ArrowRight || keys.KeyD) direction += 1;
    player.vx = direction * player.speed;
    if (direction !== 0) player.facing = direction;

    player.vy += 1500 * dt;
    player.x += player.vx * dt;
    player.y += player.vy * dt;

    if (player.x < 8) player.x = 8;
    if (player.x + player.w > W - 8) player.x = W - 8 - player.w;
    if (player.y + player.h >= floorY) {
      player.y = floorY - player.h;
      player.vy = 0;
      player.grounded = true;
      if (!wasGrounded) player.landTime = 0.18;
    } else {
      player.grounded = false;
    }
    if (player.landTime > 0) {
      player.landTime = Math.max(0, player.landTime - dt);
    }
  };

  const loop = (time) => {
    const dt = Math.min((time - lastTime) / 1000 || 0, 0.032);
    lastTime = time;
    update(dt);
    draw(time);
    frameId = requestAnimationFrame(loop);
  };

  const jump = () => {
    if (started && !panelOpen && player.grounded) {
      player.vy = -player.jumpSpeed;
      player.grounded = false;
    }
  };

  window.addEventListener("keydown", (event) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space"].includes(event.code)) {
      event.preventDefault();
    }
    keys[event.code] = true;
    if (event.code === "ArrowUp" || event.code === "Space") jump();
    if (event.code === "KeyE") interact();
  });
  window.addEventListener("keyup", (event) => {
    keys[event.code] = false;
  });

  document.querySelectorAll(".mobile-controls button").forEach((button) => {
    const control = button.dataset.control;
    const press = (event) => {
      event.preventDefault();
      if (control === "left") keys.ArrowLeft = true;
      if (control === "right") keys.ArrowRight = true;
      if (control === "jump") jump();
      if (control === "interact") interact();
    };
    const release = (event) => {
      event.preventDefault();
      if (control === "left") keys.ArrowLeft = false;
      if (control === "right") keys.ArrowRight = false;
    };
    button.addEventListener("pointerdown", press);
    button.addEventListener("pointerup", release);
    button.addEventListener("pointerleave", release);
  });

  if (startButton) startButton.addEventListener("click", resetGame);
  if (replayButton) replayButton.addEventListener("click", resetGame);
  if (restartButton) restartButton.addEventListener("click", resetGame);
  if (closeIslandPanel) closeIslandPanel.addEventListener("click", closePanel);

  setProgress();
  frameId = requestAnimationFrame(loop);
}

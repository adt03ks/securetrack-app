'use strict';
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));document.querySelectorAll('.flip').forEach(card=>{const front=card.querySelector('.front'),back=card.querySelector('.back');back.setAttribute('aria-hidden','true');card.addEventListener('click',()=>{const flip=card.getAttribute('aria-pressed')!=='true';card.setAttribute('aria-pressed',String(flip));front.setAttribute('aria-hidden',String(flip));back.setAttribute('aria-hidden',String(!flip));});});if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target);}}),{threshold:.15});document.querySelectorAll('.section h2,.industry,.benefits article').forEach(e=>observer.observe(e));}

/* ==========================================
   SECURETRACK OP
   THREE-VIDEO CINEMATIC PLAYBACK ENGINE
========================================== */

(() => {

  const hero = document.querySelector(".hero");

  const videos = Array.from(
    document.querySelectorAll(".cinematic-video")
  );

  const toggle = document.getElementById(
    "cinematic-toggle"
  );

  if (!hero || !videos.length) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let current = 0;
  let paused = false;
  let transitioning = false;
  let sequence = 0;

  /* Configure all cinematic videos */

  videos.forEach(video => {

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = false;

  });

  /* Update pause/play button */

  function updateControl() {

    hero.dataset.paused = String(paused);

    if (!toggle) return;

    toggle.textContent = paused
      ? "Play cinematic"
      : "Pause cinematic";

  }

  /* Play the requested cinematic scene */

  async function playScene(index, restart = true) {

    if (
      transitioning ||
      paused ||
      reducedMotion.matches
    ) return;

    transitioning = true;

    const ticket = ++sequence;
    const next = videos[index];

    try {

      if (restart) {
        next.currentTime = 0;
      }

      await next.play();

      if (ticket !== sequence) return;

      if (paused || reducedMotion.matches) {
        next.pause();
        return;
      }

      /* Display the active video */

      videos.forEach((video, i) => {

        video.classList.toggle(
          "is-active",
          i === index
        );

        if (i !== index) {
          video.pause();
        }

      });

      current = index;

      /* Identify the current scene */

      hero.dataset.scene = String(index + 1);

      /* Prepare the upcoming scene */

      const upcoming = videos[
        (index + 1) % videos.length
      ];

      upcoming.preload = "auto";

      if (toggle) {
        toggle.hidden = false;
      }

      updateControl();

      console.log(
        "SecureTrack cinematic scene:",
        index + 1
      );

    } catch (error) {

      if (ticket !== sequence) return;

      console.warn(
        "Cinematic playback unavailable:",
        error
      );

      paused = true;

      delete hero.dataset.scene;

      videos.forEach(video => {
        video.pause();
        video.classList.remove("is-active");
      });

      if (toggle) {
        toggle.hidden = false;
      }

      updateControl();

    } finally {

      if (ticket === sequence) {
        transitioning = false;
      }

    }

  }

  /* Automatically advance to the next video */

  videos.forEach((video, index) => {

    video.addEventListener("ended", () => {

      if (paused || current !== index) return;

      const nextIndex =
        (index + 1) % videos.length;

      playScene(nextIndex);

    });

  });

  /* Visitor pause and resume controls */

  if (toggle) {

    toggle.addEventListener("click", () => {

      if (paused) {

        paused = false;

        updateControl();

        playScene(
          current,
          videos[current].ended
        );

      } else {

        paused = true;
        sequence++;
        transitioning = false;

        videos.forEach(video => video.pause());

        updateControl();

      }

    });

  }

  /* Respect reduced-motion preferences */

  reducedMotion.addEventListener("change", event => {

    sequence++;
    transitioning = false;

    if (event.matches) {

      paused = true;

      videos.forEach(video => {
        video.pause();
        video.classList.remove("is-active");
      });

      delete hero.dataset.scene;

      if (toggle) {
        toggle.hidden = true;
      }

      updateControl();

    } else {

      paused = false;

      updateControl();

      playScene(0);

    }

  });

  /* Launch the cinematic homepage */

  if (!reducedMotion.matches) {

    playScene(0);

  }

})();

/* ==========================================
   SECURETRACK OP
   PREMIUM SCROLL EXPERIENCE
========================================== */

(() => {

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (
    reducedMotion.matches ||
    !("IntersectionObserver" in window)
  ) return;

  const elements = document.querySelectorAll(
    ".visual-image, .visual-copy, .flip"
  );

  const observer = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("reveal");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.15
    }
  );

  elements.forEach(element => {

    observer.observe(element);

  });

})();

/* ==========================================
   SECURETRACK OP
   WORKFLOW CARD HOVER INTERACTION
========================================== */

(() => {

  const desktopHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );

  document.querySelectorAll(".flip").forEach(card => {

    const front = card.querySelector(".front");
    const back = card.querySelector(".back");

    if (!front || !back) return;

    function setFlipped(flipped) {

      card.setAttribute(
        "aria-pressed", String(flipped)
      );

      front.setAttribute(
        "aria-hidden", String(flipped)
      );

      back.setAttribute(
        "aria-hidden", String(!flipped)
      );

    }

    card.addEventListener("mouseenter", () => {

      if (desktopHover.matches) {
        setFlipped(true);
      }

    });

    card.addEventListener("mouseleave", () => {

      if (desktopHover.matches) {
        setFlipped(false);
      }

    });

    card.addEventListener("click", event => {

      if (desktopHover.matches && event.detail > 0) {
        setFlipped(card.matches(":hover"));
      }

    });

  });

})();

// =========================================================
// SECURETRACK OP — GOLDEN PRESENCE ENGINE
// =========================================================

(function () {

  "use strict";

  if (document.getElementById("securetrack-presence")) {
    return;
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const canvas = document.createElement("canvas");

  canvas.id = "securetrack-presence";

  canvas.setAttribute("aria-hidden", "true");

  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");

  if (!ctx) {
    canvas.remove();
    return;
  }

  // ================================================
  // ANIMATION SETTINGS
  // ================================================

  const settings = {

    passDuration: 2400,

    // Limit flight starts to 55% of the original continuous-scroll rate.
    passInterval: 2400 / 0.55,

    scrollIdleDelay: 220,

    orbRadius: 9,

    haloRadius: 127.5,

    trailDensity: 4,

    trailLife: 850,

    maxParticles: 220,

    maxPixelRatio: 2

  };

  let width = 0;
  let height = 0;

  let running = false;

  let frameId = 0;

  let passStart = 0;

  let lastPassStart = -Infinity;

  let lastScrollTime = -Infinity;

  let lastScrollY = window.scrollY;

  let direction = 1;

  let particles = [];

  let startY = 0;
  let endY = 0;
  let curveHeight = 0;

  let previousFrameTime = 0;


  // ================================================
  // RESPONSIVE CANVAS
  // ================================================

  function resizeCanvas() {

    width = window.innerWidth;

    height = window.innerHeight;

    const pixelRatio = Math.min(
      window.devicePixelRatio || 1,
      settings.maxPixelRatio
    );

    canvas.width = Math.round(
      width * pixelRatio
    );

    canvas.height = Math.round(
      height * pixelRatio
    );

    ctx.setTransform(
      pixelRatio,
      0,
      0,
      pixelRatio,
      0,
      0
    );

  }

  resizeCanvas();

  window.addEventListener(
    "resize",
    resizeCanvas,
    { passive: true }
  );


  // ================================================
  // GENERATE A NEW FLIGHT PATH
  // ================================================

  function createFlightPath(now) {

    passStart = now;
    lastPassStart = now;

    startY =
      height * (0.22 + Math.random() * 0.24);

    endY =
      height * (0.48 + Math.random() * 0.26);

    curveHeight = Math.min(
      height * 0.15,
      130
    );

    if (Math.random() > 0.5) {
      curveHeight *= -1;
    }

  }


  // ================================================
  // GOLD PARTICLE TRAIL
  // ================================================

  function emitParticles(x, y, now) {

    const density =
      width < 768
        ? 2
        : settings.trailDensity;

    for (let i = 0; i < density; i++) {

      particles.push({

        x: x + (Math.random() - 0.5) * 12,

        y: y + (Math.random() - 0.5) * 12,

        vx: (Math.random() - 0.5) * 28,

        vy: (Math.random() - 0.5) * 28,

        radius: 0.5 + Math.random() * 1.8,

        born: now,

        life:
          settings.trailLife *
          (0.6 + Math.random() * 0.4)

      });

    }

    if (
      particles.length > settings.maxParticles
    ) {

      particles.splice(
        0,
        particles.length - settings.maxParticles
      );

    }

  }


function drawParticles(now, delta) {

  particles = particles.filter(
    point => now - point.born < point.life
  );

  if (particles.length < 2) {
    return;
  }

  const first = particles[0];

  const last = particles[particles.length - 1];

  const fade = Math.max(
    0,
    1 - (now - last.born) / settings.trailLife
  );

  ctx.save();

  ctx.globalCompositeOperation = "source-over";

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  function drawEnergyStream(
    lineWidth,
    blur,
    intensity,
    offset
  ) {

    const gradient = ctx.createLinearGradient(
      first.x,
      first.y,
      last.x,
      last.y
    );

    gradient.addColorStop(
      0,
      "rgba(185,155,98,0)"
    );

    gradient.addColorStop(
      0.25,
      `rgba(185,155,98,${0.15 * intensity})`
    );

    gradient.addColorStop(
      0.55,
      `rgba(224,189,120,${0.45 * intensity})`
    );

    gradient.addColorStop(
      0.85,
      `rgba(244,223,185,${0.85 * intensity})`
    );

    gradient.addColorStop(
      1,
      `rgba(255,245,229,${intensity})`
    );

    ctx.globalAlpha = fade;

    ctx.strokeStyle = gradient;

    ctx.lineWidth = lineWidth;

    ctx.filter = `blur(${blur}px)`;

    ctx.beginPath();

    ctx.moveTo(
      first.x,
      first.y
    );

    for (
      let i = 1;
      i < particles.length - 1;
      i++
    ) {

      const current = particles[i];

      const next = particles[i + 1];

      const progress =
        i / (particles.length - 1);

      const separation =
        Math.sin(progress * Math.PI) * offset;

      ctx.quadraticCurveTo(

        current.x,

        current.y + separation,

        (current.x + next.x) / 2,

        (current.y + next.y) / 2 +
          separation

      );

    }

    ctx.lineTo(last.x, last.y);

    ctx.stroke();

  }

  // Broad cinematic atmospheric illumination.

  drawEnergyStream(
    110,
    42,
    0.22,
    0
  );

  // Soft champagne-gold light bloom.

  drawEnergyStream(
    48,
    20,
    0.40,
    0
  );

  // Main flowing energy stream.

  drawEnergyStream(
    15,
    6,
    0.85,
    0
  );

  // Secondary flowing light ribbons.

  drawEnergyStream(
    5,
    4,
    0.40,
    -13
  );

  drawEnergyStream(
    7,
    5,
    0.35,
    15
  );

  // Brilliant central light beam.

  drawEnergyStream(
    4,
    1.5,
    1,
    0
  );

  ctx.restore();

}



  // ================================================
  // DRAW THE LUMINOUS GOLDEN ORB
  // ================================================

  function drawOrb(x, y, opacity, now) {

    const pulse =
      1 + Math.sin(now * 0.006) * 0.08;

    const radius =
      settings.haloRadius *
      pulse *
      (width < 768 ? 0.7 : 1);

    ctx.save();

    ctx.globalAlpha = opacity;

    const halo = ctx.createRadialGradient(
      x, y, 0,
      x, y, radius
    );

    halo.addColorStop(
      0,
      "rgba(255,255,245,1)"
    );

    halo.addColorStop(
      0.06,
      "rgba(255,246,199,1)"
    );

    halo.addColorStop(
      0.13,
      "rgba(255,211,105,0.95)"
    );

    halo.addColorStop(
      0.25,
      "rgba(255,183,40,0.45)"
    );

    halo.addColorStop(
      0.55,
      "rgba(220,150,25,0.12)"
    );

    halo.addColorStop(
      1,
      "rgba(220,150,25,0)"
    );

    ctx.fillStyle = halo;

    ctx.fillRect(
      x - radius,
      y - radius,
      radius * 2,
      radius * 2
    );

    // Brilliant center.

    ctx.beginPath();

    ctx.fillStyle = "#fff9df";

    ctx.shadowColor = "#ffc94d";

    ctx.shadowBlur = 33;

    ctx.arc(
      x,
      y,
      settings.orbRadius * pulse,
      0,
      Math.PI * 2
    );

    ctx.fill();

    ctx.restore();

  }


  // ================================================
  // STOP THE ANIMATION
  // ================================================

  function stopPresence() {

    running = false;

    cancelAnimationFrame(frameId);

    canvas.classList.remove("is-active");

    particles = [];

    ctx.clearRect(
      0, 0, width, height
    );

  }


  // ================================================
  // MAIN ANIMATION ENGINE
  // ================================================

  function animate(now) {

    if (
      reducedMotion.matches ||
      document.hidden
    ) {

      stopPresence();

      return;

    }

    const delta = Math.min(
      (now - previousFrameTime) / 1000,
      0.05
    );

    previousFrameTime = now;

    ctx.clearRect(
      0, 0, width, height
    );

    ctx.globalCompositeOperation =
      "lighter";

    const progress = Math.min(
      (now - passStart) /
      settings.passDuration,
      1
    );

    const margin =
      settings.haloRadius + 20;

    const travel =
      width + margin * 2;

    const x =
      direction === 1

        ? -margin + travel * progress

        : width + margin - travel * progress;

    const y =

      startY +

      (endY - startY) * progress +

      Math.sin(progress * Math.PI * 2) *
      curveHeight;

    const opacity = Math.min(

      1,

      progress * 12,

      (1 - progress) * 12

    );

    if (progress < 1) {

      emitParticles(x, y, now);

      drawParticles(now, delta);

      drawOrb(
        x,
        y,
        opacity,
        now
      );

    } else {

      drawParticles(now, delta);

      const stillScrolling =

        now - lastScrollTime <
        settings.scrollIdleDelay;

      if (stillScrolling && now - lastPassStart >= settings.passInterval) {

        direction *= -1;

        createFlightPath(now);

      } else if (!stillScrolling && particles.length === 0) {

        stopPresence();

        return;

      }

    }

    ctx.globalCompositeOperation =
      "source-over";

    frameId =
      requestAnimationFrame(animate);

  }


  // ================================================
  // START ONLY WHEN THE VISITOR SCROLLS
  // ================================================

  function handleScroll() {

    const currentY = window.scrollY;

    const scrollDistance = Math.abs(
      currentY - lastScrollY
    );

    if (scrollDistance < 1) {
      return;
    }

    lastScrollY = currentY;

    if (
      reducedMotion.matches ||
      document.hidden
    ) {
      return;
    }

    const now = performance.now();

    lastScrollTime = now;

    // Do not restart an active flight.

    if (running || now - lastPassStart < settings.passInterval) {
      return;
    }

    running = true;

    direction *= -1;

    particles = [];

    previousFrameTime = now;

    createFlightPath(now);

    canvas.classList.add("is-active");

    frameId =
      requestAnimationFrame(animate);

  }

  window.addEventListener(

    "scroll",

    handleScroll,

    { passive: true }

  );


  // ================================================
  // ACCESSIBILITY AND PERFORMANCE
  // ================================================

  document.addEventListener(

    "visibilitychange",

    function () {

      if (document.hidden) {

        stopPresence();

      } else {

        lastScrollY = window.scrollY;

      }

    }

  );

  reducedMotion.addEventListener(

    "change",

    function (event) {

      if (event.matches) {

        stopPresence();

      }

    }

  );

})();

/* ==============================================
   SECURETRACK OP
   INTERACTIVE VISION PRINCIPLES
============================================== */

(() => {

  "use strict";

  const section = document.querySelector(".st-vision");

  if (!section) return;

  const tabs = section.querySelectorAll(
    ".st-principle-tab"
  );

  const content = section.querySelector(
    ".st-principle-content"
  );

  const label = section.querySelector(
    "#st-principle-label"
  );

  const title = section.querySelector(
    "#st-principle-title"
  );

  const description = section.querySelector(
    "#st-principle-description"
  );

  if (!tabs.length || !content ||
      !label || !title || !description) return;

  const principles = {

    innovation: {

      label: "PURPOSEFUL INNOVATION",

      title: "Technology with a reason to exist.",

      description:
        "Innovation should never exist simply for the " +
        "sake of being new. It should solve real " +
        "challenges, eliminate unnecessary complexity " +
        "and create meaningful opportunities for " +
        "organizations to move forward."

    },

    integrity: {

      label: "INTEGRITY & ACCOUNTABILITY",

      title: "Confidence begins with trust.",

      description:
        "We believe accountability should be built " +
        "into the way organizations operate. By " +
        "creating greater clarity, responsibility " +
        "and transparency, technology can help " +
        "strengthen the foundation upon which " +
        "lasting organizational success is built."

    },

    people: {

      label: "PEOPLE & MEANINGFUL CONNECTION",

      title: "Technology should elevate people.",

      description:
        "Every process, every connection and every " +
        "innovation should ultimately empower the " +
        "people responsible for organizational success. " +
        "We believe technology should bridge gaps " +
        "between frontline personnel, departments " +
        "and leadership rather than create new barriers."

    },

    excellence: {

      label: "OPERATIONAL EXCELLENCE",

      title: "Raise the standard of what is possible.",

      description:
        "Excellence is not a destination. It is a " +
        "continuous commitment to improving the way " +
        "people work, communicate and lead. SecureTrack " +
        "OP is designed around the belief that better " +
        "information and more connected processes " +
        "can support better outcomes."

    },

    progress: {

      label: "FORWARD-THINKING LEADERSHIP",

      title: "Anticipate tomorrow. Lead today.",

      description:
        "We envision organizations that are equipped " +
        "to recognize opportunities, identify emerging " +
        "challenges and make informed decisions before " +
        "uncertainty becomes a limitation. The future " +
        "of leadership should be defined by preparedness, " +
        "not reaction."

    }

  };

  function activatePrinciple(key) {

    const principle = principles[key];

    if (!principle) return;

    tabs.forEach(tab => {

      const active = tab.dataset.principle === key;

      tab.classList.toggle("is-active", active);

      tab.setAttribute(
        "aria-pressed",
        String(active)
      );

    });

    content.classList.remove(
      "st-content-reveal"
    );

    label.textContent = principle.label;

    title.textContent = principle.title;

    description.textContent = principle.description;

    // Restart the subtle content transition.

    void content.offsetWidth;

    content.classList.add(
      "st-content-reveal"
    );

  }

  tabs.forEach(tab => {

    tab.addEventListener("click", () => {

      activatePrinciple(
        tab.dataset.principle
      );

    });

  });

})();

/* Homepage challenge explorer and calculator */
if (document.getElementById("st-employees")) {
(()=>{const challenges={time:['Searching through emails, spreadsheets and paper records for answers.','Bring essential operational information into one accessible environment.'],account:['Unclear ownership of tasks, equipment and responsibilities.','Create documented workflows that make responsibilities and equipment custody easier to review.'],cost:['Repeated administrative work and preventable operational inefficiencies.','Simplify routine processes and identify opportunities to recover productive time.'],teams:['Departments working from different records and disconnected updates.','Connect frontline personnel and leadership through shared operational workflows.'],lead:['Having to be physically present or constantly follow up to know what is happening.','Access essential information from your phone, tablet or computer.']};document.querySelectorAll('[data-challenge]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-challenge]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));const [problem,answer]=challenges[b.dataset.challenge];document.getElementById('st-problem').textContent=problem;document.getElementById('st-answer').textContent=answer;}));const get=id=>document.getElementById('st-'+id);const n=id=>{const e=get(id);return Math.min(Number(e.max),Math.max(Number(e.min),Number(e.value)||0));};const money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});const count=new Intl.NumberFormat('en-US',{maximumFractionDigits:0});function update(){const minutes=n('minutes'),recovery=n('recovery'),hours=n('employees')*minutes/60*n('days'),lost=hours*n('rate');get('min-label').textContent=minutes+' minutes';get('recovery-label').textContent=recovery+'%';get('lost').textContent=money.format(lost);get('saved').textContent=money.format(lost*recovery/100);get('hours').textContent=count.format(hours*recovery/100)+' hours potentially recovered annually';}['employees','rate','days','minutes','recovery'].forEach(id=>get(id).addEventListener('input',update));update();})();
}

/* ==========================================
   SECURETRACK OP
   OPERATIONAL TRANSFORMATION ENGINE
========================================== */

(() => {

  "use strict";

  const section = document.querySelector(
    ".st-transform"
  );

  if (!section) return;

  const selectors = section.querySelectorAll(
    ".st-transform-selector"
  );

  const content = section.querySelector(
    ".st-transform-content"
  );

  const problemTitle = section.querySelector(
    "#st-transform-problem-title"
  );

  const problemDescription = section.querySelector(
    "#st-transform-problem-description"
  );

  const solutionTitle = section.querySelector(
    "#st-transform-solution-title"
  );

  const solutionDescription = section.querySelector(
    "#st-transform-solution-description"
  );

  const outcomeA = section.querySelector(
    "#st-transform-outcome-a"
  );

  const outcomeB = section.querySelector(
    "#st-transform-outcome-b"
  );

  const outcomeC = section.querySelector(
    "#st-transform-outcome-c"
  );

  if (
    !selectors.length ||
    !content ||
    !problemTitle ||
    !problemDescription ||
    !solutionTitle ||
    !solutionDescription ||
    !outcomeA ||
    !outcomeB ||
    !outcomeC
  ) return;

  /* ========================================
     OPERATIONAL CHALLENGE CONTENT
  ========================================= */

  const challenges = {

    time: {

      problemTitle:
        "Information everywhere. Answers nowhere.",

      problemDescription:
        "Searching through emails, spreadsheets " +
        "and paper records for essential information " +
        "consumes valuable time and interrupts " +
        "productive work. Employees spend time " +
        "locating information instead of acting on it.",

      solutionTitle:
        "One connection. Greater clarity.",

      solutionDescription:
        "Bring essential operational information " +
        "together in one accessible environment, " +
        "making it easier to find answers, review " +
        "responsibilities and keep work moving.",

      outcomes: [

        "Less administrative friction",

        "Faster access to information",

        "More productive workdays"

      ]

    },

    accountability: {

      problemTitle:
        "When ownership is unclear, accountability suffers.",

      problemDescription:
        "Responsibilities, equipment custody, " +
        "completed assignments and operational " +
        "decisions can become difficult to verify " +
        "when documentation is scattered across " +
        "multiple systems.",

      solutionTitle:
        "Make responsibility visible.",

      solutionDescription:
        "Connect assignments, equipment records " +
        "and documented operational activity through " +
        "structured workflows that support clearer " +
        "ownership, responsibility and accountability.",

      outcomes: [

        "Clearer responsibilities",

        "Documented equipment custody",

        "Stronger operational oversight"

      ]

    },

    cost: {

      problemTitle:
        "Small inefficiencies can become expensive.",

      problemDescription:
        "Duplicated work, manual documentation, " +
        "repeated follow-ups and fragmented processes " +
        "consume resources that could otherwise be " +
        "directed toward more valuable activities.",

      solutionTitle:
        "Make every resource count.",

      solutionDescription:
        "Simplify recurring workflows, organize " +
        "essential information and strengthen visibility " +
        "into the responsibilities and resources " +
        "that support everyday operations.",

      outcomes: [

        "Less duplicated effort",

        "Better resource visibility",

        "Potential productivity gains"

      ]

    },

    teams: {

      problemTitle:
        "Different teams. Different information.",

      problemDescription:
        "Communication gaps between departments, " +
        "personnel and shifts can result in missed " +
        "updates, inconsistent expectations and " +
        "responsibilities that fall through the cracks.",

      solutionTitle:
        "One connected workforce.",

      solutionDescription:
        "Connect frontline personnel, supervisors " +
        "and leadership through centralized operational " +
        "workflows, accessible information and " +
        "documented activity that supports a more " +
        "coordinated organization.",

      outcomes: [

        "Stronger collaboration",

        "More consistent communication",

        "Clearer shift transitions"

      ]

    },

    leadership: {

      problemTitle:
        "Leadership should never be left guessing.",

      problemDescription:
        "Relying on phone calls, physical presence " +
        "and repeated follow-ups to understand daily " +
        "operations makes it difficult for leadership " +
        "to remain informed, prepared and confident.",

      solutionTitle:
        "Lead from a position of knowledge.",

      solutionDescription:
        "Access essential operational information " +
        "from your phone, tablet or computer. " +
        "Review documented activity, responsibilities " +
        "and operational records so leadership can " +
        "enter conversations prepared and make " +
        "better-informed decisions.",

      outcomes: [

        "Greater operational awareness",

        "More purposeful meetings",

        "Better-informed decisions"

      ]

    }

  };

  /* ========================================
     ACTIVATE SELECTED CHALLENGE
  ========================================= */

  function activateChallenge(key, animate = true) {

    const challenge = challenges[key];

    if (!challenge) return;

    selectors.forEach(selector => {

      const active =
        selector.dataset.challenge === key;

      selector.classList.toggle(
        "is-active",
        active
      );

      selector.setAttribute(
        "aria-pressed",
        String(active)
      );

    });

    content.classList.remove("is-revealing");

    /* Update challenge */

    problemTitle.textContent =
      challenge.problemTitle;

    problemDescription.textContent =
      challenge.problemDescription;

    /* Update smarter approach */

    solutionTitle.textContent =
      challenge.solutionTitle;

    solutionDescription.textContent =
      challenge.solutionDescription;

    /* Update organizational impact */

    outcomeA.textContent =
      challenge.outcomes[0];

    outcomeB.textContent =
      challenge.outcomes[1];

    outcomeC.textContent =
      challenge.outcomes[2];

    /* Restart content reveal animation */

    if (animate) {

      void content.offsetWidth;

      content.classList.add(
        "is-revealing"
      );

    }

  }

  /* ========================================
     USER INTERACTION
  ========================================= */

  selectors.forEach(selector => {

    selector.addEventListener("click", () => {

      activateChallenge(
        selector.dataset.challenge
      );

    });

  });

  /* Initialize the default challenge */

  const initial = section.querySelector(
    ".st-transform-selector.is-active"
  );

  activateChallenge(
    initial ? initial.dataset.challenge : "time",
    false
  );

})();


/* ===========================================
   SECURETRACK OP
   CINEMATIC AUTOMATIC PERSPECTIVE ENGINE
=========================================== */

(() => {

  "use strict";

  const section = document.querySelector(
    ".st-perspective"
  );

  if (!section) return;

  const stage = section.querySelector(
    ".st-perspective-stage"
  );

  const slider = section.querySelector(
    ".st-perspective-slider"
  );

  const buttons = section.querySelectorAll(
    "[data-perspective]"
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (!stage || !slider) return;

  /* =========================================
     CINEMATIC ANIMATION SETTINGS
  ========================================= */

  const settings = {

    // Time to travel across the image.
    travelDuration: 8000,

    // Pause at each end.
    endPause: 3000,

    // Resume after manual interaction.
    resumeDelay: 5000,

    // Speed of manual quick-selection buttons.
    buttonDuration: 1200

  };

  let animationFrame = 0;
  let timer = 0;

  let position = 100;
  let direction = 0;

  let hovering = false;
  let dragging = false;
  let focused = false;
  let visible = false;

  /* =========================================
     UPDATE IMAGE REVEAL
  ========================================= */

  function updatePerspective(value) {

    position = Math.max(
      0,
      Math.min(100, Number(value))
    );

    slider.value = String(position);

    stage.style.setProperty(
      "--position",
      position + "%"
    );

    let description;

    if (position <= 0) {

      description =
        "Connected organization fully visible";

    } else if (position >= 100) {

      description =
        "Fragmented organization fully visible";

    } else {

      description =
        Math.round(100 - position) +
        "% connected organization visible";

    }

    slider.setAttribute(
      "aria-valuetext",
      description
    );

  }

  /* =========================================
     STOP CURRENT MOVEMENT
  ========================================= */

  function stopAnimation() {

    cancelAnimationFrame(animationFrame);

    clearTimeout(timer);

    animationFrame = 0;
    timer = 0;

  }

  /* =========================================
     CHECK AUTOMATIC PLAYBACK CONDITIONS
  ========================================= */

  function canAutoplay() {

    return (

      visible &&
      !hovering &&
      !dragging &&
      !focused &&
      !document.hidden &&
      !reducedMotion.matches

    );

  }

  /* =========================================
     SMOOTH CINEMATIC TRANSITION
  ========================================= */

  function animateTo(
    target,
    duration,
    onComplete
  ) {

    stopAnimation();

    if (reducedMotion.matches) {

      updatePerspective(target);

      if (onComplete) onComplete();

      return;

    }

    const start = position;

    const startTime = performance.now();

    function animate(now) {

      const progress = Math.min(

        (now - startTime) / duration,

        1

      );

      // Smooth acceleration and deceleration.

      const eased =

        (1 - Math.cos(Math.PI * progress)) / 2;

      const nextPosition =

        start + (target - start) * eased;

      updatePerspective(nextPosition);

      if (progress < 1) {

        animationFrame =
          requestAnimationFrame(animate);

      } else {

        animationFrame = 0;

        updatePerspective(target);

        if (onComplete) onComplete();

      }

    }

    animationFrame =
      requestAnimationFrame(animate);

  }

  /* =========================================
     CONTINUOUS AUTOMATIC MOVEMENT
  ========================================= */

  function runAutomaticCycle() {

    if (!canAutoplay()) return;

    const target = direction;

    const distance = Math.abs(
      target - position
    );

    const duration = Math.max(

      500,

      settings.travelDuration *
      (distance / 100)

    );

    animateTo(target, duration, () => {

      // Reverse direction after reaching
      // either end of the image.

      direction = target === 0 ? 100 : 0;

      if (!canAutoplay()) return;

      timer = setTimeout(

        runAutomaticCycle,

        settings.endPause

      );

    });

  }

  /* =========================================
     RESUME AFTER VISITOR INTERACTION
  ========================================= */

  function scheduleResume(
    delay = settings.resumeDelay
  ) {

    stopAnimation();

    if (!canAutoplay()) return;

    timer = setTimeout(() => {

      if (!canAutoplay()) return;

      runAutomaticCycle();

    }, delay);

  }

  /* =========================================
     PAUSE WHEN VISITOR HOVERS
  ========================================= */

  stage.addEventListener(
    "mouseenter",
    () => {

      hovering = true;

      stopAnimation();

    }
  );

  stage.addEventListener(
    "mouseleave",
    () => {

      hovering = false;

      scheduleResume();

    }
  );

  /* =========================================
     MANUAL DRAGGING
  ========================================= */

  slider.addEventListener(
    "pointerdown",
    () => {

      dragging = true;

      stopAnimation();

      stage.classList.add("is-sliding");

    }
  );

  slider.addEventListener(
    "input",
    () => {

      stopAnimation();

      updatePerspective(slider.value);

      stage.classList.add("is-sliding");

    }
  );

  function endDrag() {

    if (!dragging) return;

    dragging = false;

    stage.classList.remove("is-sliding");

    scheduleResume();

  }

  window.addEventListener(
    "pointerup",
    endDrag
  );

  window.addEventListener(
    "pointercancel",
    endDrag
  );

  slider.addEventListener(
    "change",
    () => {

      dragging = false;

      stage.classList.remove("is-sliding");

      scheduleResume();

    }
  );

  /* =========================================
     KEYBOARD ACCESSIBILITY
  ========================================= */

  slider.addEventListener(
    "focus",
    () => {

      focused = true;

      stopAnimation();

    }
  );

  slider.addEventListener(
    "blur",
    () => {

      focused = false;

      dragging = false;

      stage.classList.remove("is-sliding");

      scheduleResume();

    }
  );

  /* =========================================
     QUICK-SELECTION BUTTONS
  ========================================= */

  buttons.forEach(button => {

    button.addEventListener("click", () => {

      const target = Number(
        button.dataset.perspective
      );

      animateTo(

        target,

        settings.buttonDuration,

        () => {

          direction =
            target === 0 ? 100 : 0;

          scheduleResume();

        }

      );

    });

  });

  /* =========================================
     PLAY ONLY WHEN SECTION IS VISIBLE
  ========================================= */

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

      entries => {

        entries.forEach(entry => {

          visible = entry.isIntersecting;

          if (visible) {

            scheduleResume(1200);

          } else {

            stopAnimation();

          }

        });

      },

      {
        threshold: 0.25
      }

    );

    observer.observe(stage);

  } else {

    visible = true;

    scheduleResume(1200);

  }

  /* =========================================
     PERFORMANCE & ACCESSIBILITY
  ========================================= */

  document.addEventListener(
    "visibilitychange",
    () => {

      if (document.hidden) {

        stopAnimation();

      } else {

        scheduleResume(1200);

      }

    }
  );

  reducedMotion.addEventListener(
    "change",
    () => {

      if (reducedMotion.matches) {

        stopAnimation();

        updatePerspective(50);

      } else {

        scheduleResume(1200);

      }

    }
  );

  /* =========================================
     INITIAL PRESENTATION
  ========================================= */

  updatePerspective(
    reducedMotion.matches ? 50 : 100
  );

})();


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


/* =========================================================
   QAMAR MGOUNA
   HOTEL & RESTAURANT
   COMPLETE JAVASCRIPT
   OSMO PARALLAX + DERMEXCEL 3D EXPERIENCE
========================================================= */


/* =========================================================
   01. INITIALIZATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  // Register GSAP plugins
  if (typeof gsap === "undefined") {
    console.error("GSAP is not loaded.");
    return;
  }

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const isTouchDevice =
    window.matchMedia("(pointer: coarse)").matches;

  const nav = document.querySelector("#nav");
  const hero = document.querySelector(".parallax");
  const experience = document.querySelector(".experience-section");

  const cards = gsap.utils.toArray(".card");
  const galleryCards = gsap.utils.toArray(".t-card");

  const yearElement = document.querySelector("#currentYear");


  // Automatically update copyright year
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // Stop animation if reduced motion is requested
  if (reducedMotion) {
    gsap.set(
      [
        "#nav",
        ".parallax__hero-content",
        ".small-team .word > span",
        ".big-results .letter",
        ".card",
        ".subline",
        ".t-card",
        ".about-content",
        ".service-card",
        ".facility-item",
        ".contact-heading",
        ".final-cta-content"
      ],
      {
        clearProps: "all"
      }
    );

    if (typeof ScrollTrigger !== "undefined") {
      ScrollTrigger.refresh();
    }

    initializeBasicInteractions();
    return;
  }


  /* =======================================================
     02. LENIS - SMOOTH SCROLL
  ======================================================= */

  let lenis = null;

  if (typeof Lenis !== "undefined") {

    lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1,
      infinite: false,
      anchors: true
    });

    // Update ScrollTrigger whenever Lenis scrolls
    if (typeof ScrollTrigger !== "undefined") {
      lenis.on("scroll", ScrollTrigger.update);
    }

    // Connect Lenis to GSAP ticker
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Prevent GSAP lag accumulation
    gsap.ticker.lagSmoothing(0);

  }


  /* =======================================================
     03. NAVIGATION ANIMATION
  ======================================================= */

  gsap.set(nav, {
    opacity: 0,
    y: -25
  });

  const introTimeline = gsap.timeline({
    defaults: {
      ease: "power3.out"
    }
  });

  introTimeline.to(nav, {
    opacity: 1,
    y: 0,
    duration: 1
  }, 0.2);


  // Navigation background on scroll
  function updateNavigation() {

    if (!nav) return;

    const scrollPosition =
      window.scrollY ||
      (lenis ? lenis.scroll : 0);

    nav.classList.toggle(
      "scrolled",
      scrollPosition > 60
    );

  }

  window.addEventListener(
    "scroll",
    updateNavigation,
    { passive: true }
  );

  if (lenis) {
    lenis.on("scroll", updateNavigation);
  }

  updateNavigation();


  /* =======================================================
     04. OSMO PARALLAX - MAIN HOTEL LANDING PAGE
  ======================================================= */

  const parallaxLayers = document.querySelectorAll(
    "[data-parallax-layers]"
  );

  parallaxLayers.forEach((triggerElement) => {

    if (typeof ScrollTrigger === "undefined") return;

    const parallaxTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".parallax__header",
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
        invalidateOnRefresh: true
      }
    });


    // Each layer moves at a different speed
    const layers = [
      {
        layer: "1",
        yPercent: 35
      },
      {
        layer: "2",
        yPercent: 45
      },
      {
        layer: "3",
        yPercent: 18
      },
      {
        layer: "4",
        yPercent: 10
      }
    ];


    layers.forEach((layer, index) => {

      const element = triggerElement.querySelector(
        `[data-parallax-layer="${layer.layer}"]`
      );

      if (!element) return;

      parallaxTimeline.to(
        element,
        {
          yPercent: layer.yPercent,
          ease: "none"
        },
        index === 0 ? 0 : "<"
      );

    });

  });


  /* =======================================================
     05. LANDING PAGE INTRO ANIMATION
  ======================================================= */

  const heroContent = document.querySelector(
    ".parallax__hero-content"
  );

  const heroEyebrow = document.querySelector(
    ".parallax__eyebrow"
  );

  const heroTitle = document.querySelector(
    ".parallax__title"
  );

  const heroSubtitle = document.querySelector(
    ".parallax__subtitle"
  );

  const discoverButton = document.querySelector(
    ".hero-discover"
  );

  if (heroContent) {

    gsap.set(heroContent, {
      opacity: 0,
      y: 50
    });

    const landingTimeline = gsap.timeline({
      defaults: {
        ease: "power3.out"
      }
    });

    landingTimeline.to(heroContent, {
      opacity: 1,
      y: 0,
      duration: 1.5
    }, 0.45);

    if (heroEyebrow) {
      landingTimeline.from(heroEyebrow, {
        opacity: 0,
        y: 25,
        duration: 0.9
      }, 0.55);
    }

    if (heroTitle) {
      landingTimeline.from(heroTitle, {
        opacity: 0,
        y: 55,
        scale: 0.94,
        duration: 1.3,
        ease: "power3.out"
      }, 0.75);
    }

    if (heroSubtitle) {
      landingTimeline.from(heroSubtitle, {
        opacity: 0,
        y: 20,
        duration: 0.8
      }, 1.15);
    }

    if (discoverButton) {
      landingTimeline.from(discoverButton, {
        opacity: 0,
        y: 25,
        duration: 0.9
      }, 1.35);
    }

  }


  // Slight image zoom during the opening
  const hotelImage = document.querySelector(
    ".parallax__layer-img"
  );

  if (hotelImage) {

    gsap.fromTo(
      hotelImage,
      {
        scale: 1.12
      },
      {
        scale: 1.02,
        duration: 2.5,
        ease: "power2.out"
      }
    );

  }


  /* =======================================================
     06. HERO SCROLL TRANSITION
  ======================================================= */

  if (
    heroContent &&
    typeof ScrollTrigger !== "undefined"
  ) {

    gsap.to(heroContent, {
      opacity: 0,
      y: -80,
      scale: 0.96,

      ease: "none",

      scrollTrigger: {
        trigger: ".parallax__header",
        start: "top top",
        end: "bottom 30%",
        scrub: 0.8
      }
    });

  }


  /* =======================================================
     07. EXPERIENCE INTRO - SMALL TEAM / BIG RESULTS
  ======================================================= */

  const smallTeamWords = gsap.utils.toArray(
    ".small-team .word > span"
  );

  const bigLetters = gsap.utils.toArray(
    ".big-results .letter"
  );

  const subline = document.querySelector("#subline");


  // Initial states
  gsap.set(smallTeamWords, {
    y: "110%"
  });

  gsap.set(bigLetters, {
    y: 90,
    opacity: 0
  });

  if (subline) {
    gsap.set(subline, {
      opacity: 0,
      y: 25
    });
  }


  // Experience introduction timeline
  const experienceIntro = gsap.timeline({
    defaults: {
      ease: "power3.out"
    }
  });


  experienceIntro.to(
    smallTeamWords,
    {
      y: "0%",
      duration: 0.9,
      stagger: 0.12
    },
    0.2
  );


  experienceIntro.to(
    bigLetters,
    {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.07,
      ease: "back.out(1.5)"
    },
    0.45
  );


  /* =======================================================
     08. 3D CARDS - INITIAL ANIMATION
  ======================================================= */

  cards.forEach((card) => {

    const rotation =
      parseFloat(card.dataset.rot) || 0;

    card.dataset.restRot = rotation;

    // Cards begin above the screen
    gsap.set(card, {
      y: -550,
      x: 0,
      rotation: rotation + 25,
      rotateX: 0,
      rotateY: 0,
      opacity: 0,
      scale: 0.7,
      transformPerspective: 900,
      transformOrigin: "center center"
    });

  });


  // Cards appear from the center outward
  experienceIntro.to(
    cards,
    {
      y: 0,
      opacity: 1,
      scale: 1,

      rotation: (index, element) => {
        return parseFloat(element.dataset.restRot) || 0;
      },

      duration: 1.2,

      stagger: {
        each: 0.09,
        from: "center"
      },

      ease: "back.out(1.35)"
    },
    0.75
  );


  // Description appears after cards
  const description = document.querySelector(
    ".experience-description"
  );

  if (description) {
    experienceIntro.from(description, {
      opacity: 0,
      y: 20,
      duration: 0.8
    }, 1.2);
  }


  // Button and subtitle
  if (subline) {
    experienceIntro.to(subline, {
      opacity: 1,
      y: 0,
      duration: 0.8
    }, 1.5);
  }


  // Start the experience animation when the section enters
  experienceIntro.pause();

  if (typeof ScrollTrigger !== "undefined") {

    ScrollTrigger.create({
      trigger: experience,
      start: "top 65%",
      once: true,

      onEnter: () => {
        experienceIntro.play();
      }
    });

  } else {
    experienceIntro.play();
  }


  /* =======================================================
     09. FLOATING CARDS + MOUSE PARALLAX
  ======================================================= */

  let mouseX = 0;
  let mouseY = 0;

  let smoothX = 0;
  let smoothY = 0;


  // Capture mouse movement in experience section
  if (experience && !isTouchDevice) {

    experience.addEventListener("mousemove", (event) => {

      const rect = experience.getBoundingClientRect();

      mouseX =
        ((event.clientX - rect.left) / rect.width - 0.5) * 2;

      mouseY =
        ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    });

    experience.addEventListener("mouseleave", () => {

      mouseX = 0;
      mouseY = 0;

    });

  }


  // Floating animation runs independently
  // from GSAP transform and ScrollTrigger.
  function floatingCards(time) {

    smoothX += (mouseX - smoothX) * 0.045;

    smoothY += (mouseY - smoothY) * 0.045;

    cards.forEach((card, index) => {

      const depth =
        parseFloat(card.dataset.depth) || 8;

      const floatingY =
        Math.sin(time * 1.15 + index * 0.8) *
        (5 + (index % 3) * 2);

      const parallaxX =
        isTouchDevice ? 0 : smoothX * depth;

      const parallaxY =
        isTouchDevice ? 0 : smoothY * depth * 0.5;

      // CSS translate is independent from GSAP transform
      card.style.translate =
        `${parallaxX}px ${parallaxY + floatingY}px`;

    });

  }

  gsap.ticker.add(floatingCards);


  /* =======================================================
     10. CARD 3D TILT ON MOUSE HOVER
  ======================================================= */

  if (!isTouchDevice) {

    cards.forEach((card) => {

      card.addEventListener("mousemove", (event) => {

        const rect = card.getBoundingClientRect();

        const px =
          (event.clientX - rect.left) / rect.width - 0.5;

        const py =
          (event.clientY - rect.top) / rect.height - 0.5;

        gsap.to(card, {

          rotateX: -py * 18,

          rotateY: px * 18,

          scale: 1.1,

          zIndex: 30,

          duration: 0.35,

          ease: "power2.out",

          transformPerspective: 900,

          overwrite: "auto"

        });

      });


      card.addEventListener("mouseleave", () => {

        gsap.to(card, {

          rotateX: 0,

          rotateY: 0,

          scale: 1,

          duration: 0.75,

          ease: "elastic.out(1, 0.6)",

          overwrite: "auto",

          onComplete: () => {
            card.style.zIndex = "";
          }

        });

      });

    });

  }


  /* =======================================================
     11. CLICK ANIMATION ON CARDS
  ======================================================= */

  cards.forEach((card) => {

    card.addEventListener("click", () => {

      gsap.fromTo(
        card,

        {
          scale: 1.08
        },

        {
          scale: 1,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto"
        }

      );

    });

  });


  /* =======================================================
     12. SCROLL - CARDS FAN OUT
  ======================================================= */

  if (
    typeof ScrollTrigger !== "undefined" &&
    cards.length === 8
  ) {

    const fanMoves = [
      {
        x: -250,
        y: -35,
        rot: -25
      },
      {
        x: -195,
        y: 10,
        rot: -18
      },
      {
        x: -120,
        y: 65,
        rot: -11
      },
      {
        x: -40,
        y: 100,
        rot: -5
      },
      {
        x: 40,
        y: 100,
        rot: 5
      },
      {
        x: 120,
        y: 65,
        rot: 12
      },
      {
        x: 195,
        y: 10,
        rot: 22
      },
      {
        x: 250,
        y: -35,
        rot: 28
      }
    ];


    ScrollTrigger.create({

      trigger: experience,

      start: "top top",

      end: "bottom top",

      scrub: 0.8,

      invalidateOnRefresh: true,

      onUpdate: (self) => {

        const progress = self.progress;

        cards.forEach((card, index) => {

          const movement = fanMoves[index];

          const restRotation =
            parseFloat(card.dataset.restRot) || 0;

          gsap.set(card, {

            x: movement.x * progress,

            y: movement.y * progress,

            rotation:
              restRotation + movement.rot * progress

          });

        });


        // Big text gradually disappears
        gsap.set(".big-results", {

          scale: 1 + 0.15 * progress,

          opacity: 1 - 0.4 * progress

        });


        // Small heading rises
        gsap.set(".small-team", {

          y: -60 * progress,

          opacity: Math.max(0, 1 - progress * 1.5)

        });


        // Subline fades
        if (subline) {

          gsap.set(subline, {

            opacity: Math.max(0, 1 - progress * 2)

          });

        }

      }

    });

  }


  /* =======================================================
     13. BIG RESULTS - LETTER HOVER
  ======================================================= */

  const bigResultsWrap = document.querySelector(
    ".big-results-wrap"
  );

  if (bigResultsWrap && !isTouchDevice) {

    bigResultsWrap.addEventListener("mouseenter", () => {

      gsap.to(bigLetters, {

        y: -9,

        duration: 0.5,

        stagger: 0.035,

        ease: "back.out(1.6)"

      });

    });


    bigResultsWrap.addEventListener("mouseleave", () => {

      gsap.to(bigLetters, {

        y: 0,

        duration: 0.65,

        stagger: 0.035,

        ease: "elastic.out(1, 0.6)"

      });

    });

  }


  /* =======================================================
     14. SECTION REVEALS ON SCROLL
  ======================================================= */

  if (typeof ScrollTrigger !== "undefined") {

    // About section
    gsap.from(".about-visual", {

      opacity: 0,

      x: -70,

      duration: 1.2,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".about-container",
        start: "top 75%",
        once: true
      }

    });


    gsap.from(".about-content > *", {

      opacity: 0,

      y: 35,

      duration: 0.9,

      stagger: 0.12,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".about-content",
        start: "top 80%",
        once: true
      }

    });


    // Gallery heading
    gsap.from(".team-head > *", {

      opacity: 0,

      y: 35,

      duration: 1,

      stagger: 0.15,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".team-head",
        start: "top 80%",
        once: true
      }

    });


    // Gallery cards initial states
    gsap.set(galleryCards, {
      opacity: 0,
      y: 75,
      scale: 0.92
    });


    // Gallery cards reveal
    gsap.to(galleryCards, {

      opacity: 1,

      y: 0,

      scale: 1,

      rotation: (index) => {
        return index % 2 === 0 ? -1.5 : 1.5;
      },

      duration: 1,

      stagger: 0.1,

      ease: "back.out(1.25)",

      scrollTrigger: {
        trigger: ".team-grid",
        start: "top 82%",
        once: true
      }

    });


    // Services heading
    gsap.from(".services-heading > *", {

      opacity: 0,

      y: 35,

      duration: 0.9,

      stagger: 0.12,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".services-heading",
        start: "top 80%",
        once: true
      }

    });


    // Services cards
    gsap.from(".service-card", {

      opacity: 0,

      y: 60,

      scale: 0.94,

      duration: 0.9,

      stagger: 0.12,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".services-grid",
        start: "top 80%",
        once: true
      }

    });


    // Facilities section
    gsap.from(".facilities-title", {

      opacity: 0,

      x: -50,

      duration: 1,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".facilities-inner",
        start: "top 80%",
        once: true
      }

    });


    gsap.from(".facility-item", {

      opacity: 0,

      x: 45,

      duration: 0.8,

      stagger: 0.12,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".facilities-list",
        start: "top 85%",
        once: true
      }

    });


    // Contact section
    gsap.from(".contact-heading", {

      opacity: 0,

      y: 45,

      duration: 1,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".contact-heading",
        start: "top 80%",
        once: true
      }

    });


    gsap.from(".contact-item", {

      opacity: 0,

      y: 30,

      duration: 0.8,

      stagger: 0.15,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".contact-details",
        start: "top 85%",
        once: true
      }

    });


    gsap.from(".contact-button", {

      opacity: 0,

      y: 25,

      duration: 0.7,

      stagger: 0.12,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".contact-actions",
        start: "top 90%",
        once: true
      }

    });


    // Final CTA
    gsap.from(".final-cta-content", {

      opacity: 0,

      y: 60,

      scale: 0.96,

      duration: 1.2,

      ease: "power3.out",

      scrollTrigger: {
        trigger: ".final-cta",
        start: "top 80%",
        once: true
      }

    });

  }


  /* =======================================================
     15. BUTTON MICRO INTERACTIONS
  ======================================================= */

  const interactiveButtons = document.querySelectorAll(
    ".nav-cta, .arrow-pill, .contact-button, .final-cta-button, .hero-discover"
  );


  interactiveButtons.forEach((button) => {

    button.addEventListener("pointerdown", () => {

      gsap.to(button, {

        scale: 0.96,

        duration: 0.12,

        ease: "power2.out"

      });

    });


    button.addEventListener("pointerup", () => {

      gsap.to(button, {

        scale: 1,

        duration: 0.25,

        ease: "back.out(2)"

      });

    });


    button.addEventListener("pointerleave", () => {

      gsap.to(button, {

        scale: 1,

        duration: 0.25,

        ease: "power2.out"

      });

    });

  });


  /* =======================================================
     16. NAVIGATION LINK INTERACTIONS
  ======================================================= */

  const navigationLinks = document.querySelectorAll(
    '.nav-links a, .logo, .footer-logo, .back-to-top'
  );


  navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

      if (lenis) {
        // Let Lenis handle smooth anchor navigation
        lenis.start();
      }

    });

  });


  /* =======================================================
     17. IMAGE ERROR DETECTION
  ======================================================= */

  document.querySelectorAll("img").forEach((image) => {

    image.addEventListener("error", () => {

      console.warn(
        "Image could not be loaded:",
        image.getAttribute("src")
      );

      image.classList.add("image-error");

    });

  });


  /* =======================================================
     18. REFRESH SCROLLTRIGGER AFTER IMAGE LOADING
  ======================================================= */

  window.addEventListener("load", () => {

    if (typeof ScrollTrigger !== "undefined") {

      ScrollTrigger.refresh();

    }

  });


  /* =======================================================
     19. RESIZE HANDLING
  ======================================================= */

  let resizeTimer = null;

  window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

      if (typeof ScrollTrigger !== "undefined") {

        ScrollTrigger.refresh();

      }

    }, 250);

  });


  /* =======================================================
     20. INITIAL REFRESH
  ======================================================= */

  if (typeof ScrollTrigger !== "undefined") {

    ScrollTrigger.refresh();

  }


  console.log(
    "%c QAMAR MGOUNA ",
    "background:#9c6d35;color:#17130f;padding:8px 15px;font-weight:bold;"
  );

  console.log(
    "Hotel & Restaurant website initialized successfully."
  );


});


/* =========================================================
   21. BASIC INTERACTIONS
   Used when reduced motion is enabled
========================================================= */

function initializeBasicInteractions() {

  const nav = document.querySelector("#nav");

  if (!nav) return;

  function updateNavigation() {

    nav.classList.toggle(
      "scrolled",
      window.scrollY > 60
    );

  }

  window.addEventListener(
    "scroll",
    updateNavigation,
    { passive: true }
  );

  updateNavigation();

}

/* ==========================================================================
   LIVORA — script.js
   All interactions are front-end only and use example data to demonstrate
   how the product could behave. No backend, no real user data.
   ========================================================================== */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ---------------------------------------------------------------------
     1. Sticky nav: add blur/translucent background once the page scrolls
  --------------------------------------------------------------------- */
  var nav = document.getElementById("nav");
  function onScrollNav() {
    if (window.scrollY > 12) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  /* ---------------------------------------------------------------------
     2. Mobile menu toggle
  --------------------------------------------------------------------- */
  var burger = document.getElementById("burger");
  var mobileMenu = document.getElementById("mobile-menu");

  function closeMobileMenu() {
    mobileMenu.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }

  burger.addEventListener("click", function () {
    var isOpen = mobileMenu.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMobileMenu);
  });

  /* ---------------------------------------------------------------------
     3. Mouse-follow parallax on the hero 3D mockup (desktop only)
  --------------------------------------------------------------------- */
  var stage = document.querySelector(".hero__stage");
  var mockup = document.getElementById("mockup");

  if (stage && mockup && !isTouchDevice && !prefersReducedMotion) {
    var maxTilt = 10; // degrees — kept subtle and premium, not aggressive

    stage.addEventListener("mousemove", function (e) {
      var rect = stage.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width;  // 0 -> 1
      var y = (e.clientY - rect.top) / rect.height;  // 0 -> 1

      var rotateY = (x - 0.5) * maxTilt * 2;   // left/right
      var rotateX = (0.5 - y) * maxTilt;       // up/down

      // Combine with the base resting tilt so the floating animation still applies.
      mockup.style.transform =
        "rotateX(" + (8 + rotateX) + "deg) rotateY(" + (-14 + rotateY) + "deg)";
    });

    stage.addEventListener("mouseleave", function () {
      mockup.style.transform = "";
    });
  }

  /* ---------------------------------------------------------------------
     4. Hero mockup micro-interaction: "Find Your Match" search demo
  --------------------------------------------------------------------- */
  var mockupSearchBtn = document.getElementById("mockup-search-btn");
  var mockupStatus = document.getElementById("mockup-status");
  var mockupCards = document.getElementById("mockup-cards");
  var heroCta = document.getElementById("hero-cta");

  var originalCardsHTML = mockupCards ? mockupCards.innerHTML : "";

  function runMockupSearch() {
    if (!mockupStatus || !mockupCards) return;

    mockupCards.style.opacity = "0.35";
    mockupStatus.textContent = "Searching for compatible people…";

    window.setTimeout(function () {
      mockupCards.innerHTML = originalCardsHTML;
      mockupCards.style.opacity = "1";
      mockupStatus.textContent = "Match found — recommended for you";

      // Re-trigger the ring fill animation for a satisfying reveal.
      mockupCards.querySelectorAll(".ring__fill").forEach(function (ring) {
        var pct = ring.style.getPropertyValue("--pct");
        ring.style.setProperty("--pct", 0);
        // Force reflow, then restore, so the CSS transition replays.
        void ring.offsetWidth;
        ring.style.setProperty("--pct", pct);
      });
    }, 900);
  }

  if (mockupSearchBtn) mockupSearchBtn.addEventListener("click", runMockupSearch);
  if (heroCta) heroCta.addEventListener("click", function () {
    runMockupSearch();
    stage.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
  });

  var finalCtaBtn = document.getElementById("final-cta-btn");
  if (finalCtaBtn) {
    finalCtaBtn.addEventListener("click", function () {
      document.getElementById("discover").scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------------------------------------------------------------------
     5. Scroll-reveal animation for sections marked .reveal-in
  --------------------------------------------------------------------- */
  var revealTargets = document.querySelectorAll(".reveal-in");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
  } else {
    // No IntersectionObserver support, or reduced motion: show everything immediately.
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------------------------------------------------------------------
     6. Interactive match demo (filters -> example profile cards)
  --------------------------------------------------------------------- */
  var demoLocation = document.getElementById("demo-location");
  var demoType = document.getElementById("demo-type");
  var demoBudget = document.getElementById("demo-budget");
  var demoBudgetLabel = document.getElementById("demo-budget-label");
  var demoResults = document.getElementById("demo-results");

  // Example-only dataset used purely to demonstrate the interaction.
  var DEMO_PROFILES = [
    { name: "Rahul", loc: "Delhi", type: "Roommate", budget: 8000, match: 94, note: "Non-smoker, early riser, works from home." },
    { name: "Priya", loc: "Delhi", type: "Roommate", budget: 7500, match: 89, note: "Vegetarian household, quiet evenings." },
    { name: "Aman", loc: "Delhi", type: "Roommate", budget: 9000, match: 82, note: "Night-shift schedule, tidy, shared kitchen." },
    { name: "Sunita", loc: "Delhi", type: "Cook", type2: "Cook", budget: 6000, match: 91, note: "North Indian home cooking, 6 days a week." },
    { name: "Geeta", loc: "Delhi", type: "Maid", budget: 4500, match: 87, note: "Daily cleaning, available mornings." },
    { name: "Neha", loc: "Mumbai", type: "Roommate", budget: 12000, match: 92, note: "Works in media, keeps a plant-filled flat." },
    { name: "Farhan", loc: "Mumbai", type: "Cook", budget: 8000, match: 88, note: "Specialises in coastal and Mughlai food." },
    { name: "Lata", loc: "Mumbai", type: "Maid", budget: 5000, match: 85, note: "Experienced, available six days a week." },
    { name: "Vikram", loc: "Bengaluru", type: "Roommate", budget: 15000, match: 90, note: "Startup engineer, mostly out on weekdays." },
    { name: "Deepa", loc: "Bengaluru", type: "Cook", budget: 7000, match: 93, note: "South Indian meals, evening slots preferred." },
    { name: "Ramesh", loc: "Bengaluru", type: "Maid", budget: 4800, match: 84, note: "Reliable, prefers longer-term arrangements." },
    { name: "Ayesha", loc: "Pune", type: "Roommate", budget: 9500, match: 90, note: "Grad student, calm and organised." },
    { name: "Kiran", loc: "Pune", type: "Cook", budget: 6500, match: 86, note: "Comfortable with both veg and non-veg meals." },
    { name: "Meena", loc: "Pune", type: "Maid", budget: 4200, match: 88, note: "Flexible hours, available on short notice." }
  ];

  /* ---------------------------------------------------------------------
     7. Showcase filters and profile details
  --------------------------------------------------------------------- */
  var showcaseSearch = document.getElementById("showcase-search");
  var showcaseCards = document.querySelectorAll(".showcase__grid .match-card");
  var showcaseChips = document.querySelectorAll("[data-showcase-type]");
  var activeShowcaseType = "Roommate";

  function filterShowcase() {
    var query = showcaseSearch ? showcaseSearch.value.trim().toLowerCase() : "";

    showcaseCards.forEach(function (card) {
      var matchesType = card.dataset.showcaseType === activeShowcaseType;
      var matchesQuery = !query || card.textContent.toLowerCase().indexOf(query) !== -1;
      card.hidden = !(matchesType && matchesQuery);
    });
  }

  showcaseChips.forEach(function (chip) {
    if (!chip.classList.contains("chip")) return;
    chip.addEventListener("click", function () {
      activeShowcaseType = chip.dataset.showcaseType;
      document.querySelectorAll(".showcase__filters .chip").forEach(function (item) {
        item.classList.toggle("chip--active", item === chip);
      });
      filterShowcase();
    });
  });

  if (showcaseSearch) showcaseSearch.addEventListener("input", filterShowcase);
  filterShowcase();

  var profileDialog = document.getElementById("profile-dialog");
  var dialogClose = document.getElementById("dialog-close");
  var dialogTitle = document.getElementById("dialog-title");
  var dialogMeta = document.getElementById("dialog-meta");
  var dialogBody = document.getElementById("dialog-body");
  var dialogAvatar = document.getElementById("dialog-avatar");
  var dialogAction = document.getElementById("dialog-action");

  function openProfile(name) {
    var profile = DEMO_PROFILES.find(function (item) { return item.name === name; });
    if (!profile || !profileDialog) return;

    dialogTitle.textContent = profile.name;
    dialogMeta.textContent = profile.loc + " · " + profile.type + " · " + profile.match + "% match";
    dialogBody.textContent = profile.note;
    dialogAvatar.textContent = profile.name.charAt(0);
    dialogAvatar.style.background = profile.name === "Priya" ? "linear-gradient(135deg,#E8A33D,#C97B2E)" : "linear-gradient(135deg,#8B5FA8,#5B3B7C)";
    dialogAction.textContent = "Start a conversation";
    profileDialog.showModal();
  }

  document.addEventListener("click", function (event) {
    var profileTrigger = event.target.closest(".profile-trigger, .profile-card__link");
    if (profileTrigger) {
      event.preventDefault();
      openProfile(profileTrigger.dataset.profile);
    }
  });

  if (dialogClose) dialogClose.addEventListener("click", function () { profileDialog.close(); });
  if (profileDialog) profileDialog.addEventListener("click", function (event) {
    if (event.target === profileDialog) profileDialog.close();
  });
  if (dialogAction) dialogAction.addEventListener("click", function () {
    if (dialogAction.textContent === "Close") {
      profileDialog.close();
      return;
    }
    dialogAction.textContent = "Demo only — no message sent";
  });

  document.querySelectorAll(".info-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      if (!profileDialog) return;
      dialogTitle.textContent = trigger.dataset.info;
      dialogMeta.textContent = "Livora demo information";
      dialogBody.textContent = trigger.dataset.info === "Privacy"
        ? "This front-end demo does not collect, store, or transmit personal information."
        : "Livora is a front-end demonstration. Any future service terms would appear here before launch.";
      dialogAvatar.textContent = "L";
      dialogAvatar.style.background = "linear-gradient(135deg,#8B5FA8,#5B3B7C)";
      dialogAction.textContent = "Close";
      profileDialog.showModal();
    });
  });

  function formatRupees(n) {
    return "₹" + n.toLocaleString("en-IN");
  }

  function renderDemoResults() {
    if (!demoResults) return;

    var loc = demoLocation.value;
    var type = demoType.value;
    var maxBudget = Number(demoBudget.value);

    demoBudgetLabel.textContent = "Up to " + formatRupees(maxBudget);

    var matches = DEMO_PROFILES.filter(function (p) {
      return p.loc === loc && p.type === type && p.budget <= maxBudget;
    });

    demoResults.innerHTML = "";

    if (matches.length === 0) {
      var empty = document.createElement("p");
      empty.className = "demo__empty";
      empty.textContent = "No example profiles match these filters yet — try raising the budget.";
      demoResults.appendChild(empty);
      return;
    }

    matches.forEach(function (p) {
      var card = document.createElement("article");
      card.className = "match-card";
      card.innerHTML =
        '<div class="match-card__top">' +
          '<div class="profile-card__avatar" style="background:linear-gradient(135deg,#8B5FA8,#5B3B7C)">' + p.name.charAt(0) + "</div>" +
          '<span class="ring ring--md"><svg viewBox="0 0 36 36"><circle class="ring__track" cx="18" cy="18" r="15.5"/><circle class="ring__fill" cx="18" cy="18" r="15.5" style="--pct:' + p.match + '"/></svg><strong>' + p.match + "%</strong></span>" +
        "</div>" +
        '<p class="match-card__name">' + p.name + "</p>" +
        '<p class="match-card__meta">' + p.loc + " · " + formatRupees(p.budget) + " budget</p>" +
        '<p class="match-card__desc">' + p.note + "</p>" +
          '<button class="btn btn--outline btn--sm profile-trigger" type="button" data-profile="' + p.name + '">View Profile →</button>';
      demoResults.appendChild(card);
    });
  }

  if (demoLocation && demoType && demoBudget) {
    [demoLocation, demoType, demoBudget].forEach(function (el) {
      el.addEventListener("input", renderDemoResults);
    });
    renderDemoResults();
  }

    /* ---------------------------------------------------------------------
      8. Easter egg: click the logo five times
  --------------------------------------------------------------------- */
  var easterEgg = document.getElementById("easter-egg");
  var logoTargets = [document.getElementById("logo"), document.getElementById("footer-logo")];
  var clickCount = 0;
  var clickTimer = null;

  function handleLogoClick() {
    clickCount++;
    window.clearTimeout(clickTimer);
    clickTimer = window.setTimeout(function () { clickCount = 0; }, 1500);

    if (clickCount >= 5) {
      clickCount = 0;
      easterEgg.classList.add("is-visible");
      window.setTimeout(function () { easterEgg.classList.remove("is-visible"); }, 2600);
    }
  }

  logoTargets.forEach(function (el) {
    if (el) el.addEventListener("click", handleLogoClick);
  });

})();

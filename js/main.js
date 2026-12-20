/* ============================================================
   HEERA HARDWARE — site behaviour (vanilla JS, no dependencies)
   Reads: SITE_CONFIG (js/config.js), REVIEWS / AWARDS / AWARD_ICONS (js/data.js)
   Contents:
     1. Config hydration (WhatsApp, phone, maps, email)
     2. Years-of-service + hero counter
     3. Header, mobile menu, back-to-top, active nav
     4. Scroll reveals + gold rule draw
     5. Products accordion (horizontal >=1040px, vertical below)
     6. Customer reviews (responsive pagination; data in js/data.js)
     7. Milestones (award grid, odometer detail, lightbox; data in js/data.js)
     8. FAQ accordion
     9. Consultation form -> WhatsApp
   ============================================================ */
(() => {
  "use strict";

  const $  = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const config = SITE_CONFIG;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const currentYear = new Date().getFullYear();
  const yearsOfBusiness = Math.max(0, currentYear - config.established);

  /* ---------- 1. Hydrate contact links from SITE_CONFIG ---------- */
  const waNumber = String(config.whatsappNumber).replace(/\D/g, "");
  const waLink = (message) => `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

  $$("[data-wa]").forEach((a) => {
    a.href = waLink(a.dataset.wa || `Hello ${config.name}!`);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
  $$("[data-tel]").forEach((a) => {
    a.href = `tel:+${waNumber}`;
    if (a.dataset.tel === "text") a.textContent = config.phoneDisplay;
  });
  $$("[data-email]").forEach((a) => {
    a.href = `mailto:${config.email}`;
    a.textContent = config.email;
  });
  $$("[data-address]").forEach((el) => { el.textContent = config.address; });
  $$("[data-maps-query]").forEach((a) => {
    a.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(a.dataset.mapsQuery);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });

  /* ---------- 2. Years of service + hero counter ---------- */
  // Computed from the current year so "43 years" becomes 44, 45 ... automatically.
  $$("[data-years]").forEach((el) => { el.textContent = String(yearsOfBusiness); });
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(currentYear);

  const counterEl = $("[data-count-years]");
  if (counterEl) {
    const target = yearsOfBusiness;
    const runCounter = () => {
      if (reduceMotion) { counterEl.textContent = String(target); return; }
      const duration = 1600;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        counterEl.textContent = String(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(tick);
        else counterEl.textContent = String(target);
      };
      requestAnimationFrame(tick);
    };

    if (reduceMotion || !("IntersectionObserver" in window)) {
      runCounter();
    } else {
      counterEl.textContent = "0";
      const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { observer.disconnect(); runCounter(); }
        });
      }, { threshold: 0.4 });
      counterObserver.observe(counterEl);
    }
  }

  /* ---------- 3. Header, mobile menu, back-to-top, active nav ---------- */
  const header = $("#siteHeader");
  const backTop = $("#backTop");
  let scrollQueued = false;

  const onScrollFrame = () => {
    const y = window.scrollY || window.pageYOffset || 0;
    header.classList.toggle("is-scrolled", y > 24);
    backTop.classList.toggle("is-visible", y > 720);
    scrollQueued = false;
  };
  window.addEventListener("scroll", () => {
    if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(onScrollFrame); }
  }, { passive: true });
  onScrollFrame();

  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  const navToggle = $("#navToggle");
  const mobileMenu = $("#mobileMenu");

  const setMenu = (open) => {
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.classList.toggle("is-open", open);
  };
  navToggle.addEventListener("click", () => {
    setMenu(navToggle.getAttribute("aria-expanded") !== "true");
  });
  $$("a", mobileMenu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", (event) => {
    if (!mobileMenu.classList.contains("is-open")) return;
    if (!mobileMenu.contains(event.target) && !navToggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
      setMenu(false);
      navToggle.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1080 && mobileMenu.classList.contains("is-open")) setMenu(false);
  }, { passive: true });

  // Highlight the desktop nav link for the section currently in view.
  const navLinks = $$(".nav-desktop a");
  const navSections = navLinks
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  if ("IntersectionObserver" in window && navSections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-38% 0px -55% 0px", threshold: 0 });
    navSections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- 4. Scroll reveals + gold rule draw ---------- */
  const revealEls = $$(".reveal, .rule-draw");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- 5. Products accordion ---------- */
  const productShowcase = $("#productShowcase");
  if (productShowcase) {
    const productPanels = $$(".product-panel", productShowcase);
    const isDesktopProducts = () => window.matchMedia("(min-width: 1040px)").matches;

    const setPanelState = (panel, open) => {
      panel.classList.toggle("is-open", open);
      $(".panel-toggle", panel).setAttribute("aria-expanded", String(open));
    };
    const closeAllProducts = () => productPanels.forEach((p) => setPanelState(p, false));
    const openProduct = (index) => productPanels.forEach((p, i) => setPanelState(p, i === index));

    productPanels.forEach((panel, index) => {
      const toggle = $(".panel-toggle", panel);

      // Click/tap: on desktop, the open panel stays open and other panels expand;
      // in the vertical layout (<=1039px) the open panel can also collapse.
      toggle.addEventListener("click", () => {
        if (panel.classList.contains("is-open")) {
          if (!isDesktopProducts()) closeAllProducts();
          return;
        }
        openProduct(index);
      });

      // Keyboard: arrow keys move through ranges, Home/End jump to first/last.
      toggle.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % productPanels.length;
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + productPanels.length) % productPanels.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = productPanels.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        openProduct(nextIndex);
        $(".panel-toggle", productPanels[nextIndex]).focus();
      });

      // Hover-to-expand on mouse-driven desktop only.
      panel.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "mouse") return;
        if (!isDesktopProducts() || !window.matchMedia("(hover: hover)").matches) return;
        if (!panel.classList.contains("is-open")) openProduct(index);
      });
    });

    // If the viewport grows past 1040px while every panel is collapsed, reopen the first.
    window.addEventListener("resize", () => {
      if (isDesktopProducts() && !productPanels.some((p) => p.classList.contains("is-open"))) openProduct(0);
    }, { passive: true });
  }

  /* ---------- 6. Customer reviews (20 cards, responsive pagination) ---------- */
  const reviewsGrid = $("#reviewsGrid");
  if (reviewsGrid) {
    const reviewsStatus = $("#reviewsStatus");
    const reviewsPrev = $("#reviewsPrev");
    const reviewsNext = $("#reviewsNext");
    const reviewsProgress = $("#reviewsProgress");
    let reviewPage = 1;
    let reviewCols = 4;
    let reviewTimer = null;
    let resizeFrame = null;

    // 4 columns at full width (>1200px), 3 at medium, 2 on tablet, 1 on mobile — always 2 rows per page.
    const getReviewCols = () => {
      const w = window.innerWidth;
      if (w >= 1200) return 4;
      if (w >= 900) return 3;
      if (w >= 600) return 2;
      return 1;
    };
    const initialsOf = (name) => name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();

    const starsMarkup = (rating) => {
      let stars = "";
      for (let i = 1; i <= 5; i += 1) stars += `<span${i <= rating ? "" : ' class="dim"'} aria-hidden="true">★</span>`;
      return `<div class="review-stars" role="img" aria-label="${rating} out of 5 stars">${stars}</div>`;
    };

    const reviewMarkup = (review) => `
      <article class="review-card">
        <div class="review-top">
          <span class="avatar" aria-hidden="true">${initialsOf(review.name)}</span>
          <div class="review-who">
            <h3 class="review-name">${review.name}</h3>
            <p class="review-branch">${review.branch}</p>
          </div>
        </div>
        ${starsMarkup(review.stars)}
        <p class="review-text">“${review.text}”</p>
        <div class="review-foot">
          <a href="${config.mapsUrl}" target="_blank" rel="noopener noreferrer" aria-label="See reviews on Google for ${review.name} (opens in a new tab)">See reviews on Google <span aria-hidden="true">↗</span></a>
          <span class="review-verified">Google review</span>
        </div>
      </article>`;

    const paintReviews = () => {
      const perPage = reviewCols * 2;
      const totalPages = Math.ceil(REVIEWS.length / perPage);
      reviewPage = Math.min(Math.max(1, reviewPage), totalPages);
      const start = (reviewPage - 1) * perPage;
      const pageReviews = REVIEWS.slice(start, start + perPage);

      reviewsGrid.style.setProperty("--cols", String(reviewCols));
      reviewsGrid.innerHTML = pageReviews.map(reviewMarkup).join("");
      reviewsGrid.setAttribute("aria-busy", "false");

      reviewsStatus.innerHTML = `Showing reviews <strong>${start + 1}–${start + pageReviews.length}</strong> of ${REVIEWS.length} · Page <strong>${reviewPage}</strong> of ${totalPages}`;
      reviewsPrev.disabled = reviewPage <= 1;
      reviewsNext.disabled = reviewPage >= totalPages;
      reviewsProgress.style.setProperty("--progress", (reviewPage / totalPages).toFixed(3));
    };

    const renderReviews = (animate = true) => {
      if (!animate || reduceMotion) { clearTimeout(reviewTimer); reviewsGrid.classList.remove("is-switching"); paintReviews(); return; }
      clearTimeout(reviewTimer);
      reviewsGrid.classList.add("is-switching");
      reviewsGrid.setAttribute("aria-busy", "true");
      reviewTimer = setTimeout(() => {
        paintReviews();
        reviewsGrid.classList.remove("is-switching");
      }, 180);
    };

    const goToReviewPage = (nextPage) => {
      const totalPages = Math.ceil(REVIEWS.length / (reviewCols * 2));
      const target = Math.min(Math.max(1, nextPage), totalPages);
      if (target === reviewPage) return;
      reviewPage = target;
      renderReviews(true);
    };

    reviewsPrev.addEventListener("click", () => goToReviewPage(reviewPage - 1));
    reviewsNext.addEventListener("click", () => goToReviewPage(reviewPage + 1));

    // Initial paint
    reviewCols = getReviewCols();
    renderReviews(false);

    // Recalculate columns/per-page on resize and keep the reader near the same reviews.
    window.addEventListener("resize", () => {
      if (resizeFrame) cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = null;
        const nextCols = getReviewCols();
        if (nextCols === reviewCols) return;
        const firstVisibleIndex = (reviewPage - 1) * reviewCols * 2;
        reviewCols = nextCols;
        reviewPage = Math.floor(firstVisibleIndex / (reviewCols * 2)) + 1;
        renderReviews(false);
      });
    }, { passive: true });
  }

  /* ---------- 7. Milestones: award grid, odometer detail, lightbox ---------- */
  const awardsGrid = $("#awardsGrid");
  if (awardsGrid) {
    const detailBody = $("#awardDetail");
    const odo = $("#awardOdo");
    const awardsCount = AWARDS.length;
    const pad2 = (n) => String(n).padStart(2, "0");

    const awardCountEl = $("#awardCount");
    const awardYearSr = $("#awardYearSr");
    const awardKicker = $("#awardKicker");
    const awardTitle = $("#awardTitle");
    const awardIssuer = $("#awardIssuer");
    const awardDesc = $("#awardDesc");
    const awardPrev = $("#awardPrev");
    const awardNext = $("#awardNext");
    const awardViewBtn = $("#awardViewBtn");

    const lightbox = $("#awardLightbox");
    const lightboxClose = $("#lightboxClose");
    const lightboxArt = $("#lightboxArt");
    const lightboxKicker = $("#lightboxKicker");
    const lightboxTitle = $("#lightboxTitle");
    const lightboxCaption = $("#lightboxCaption");
    const lightboxCount = $("#lightboxCount");
    const lightboxPrev = $("#lightboxPrev");
    const lightboxNext = $("#lightboxNext");

    let awardIndex = 0;
    let detailTimer = null;
    let lightboxIndex = 0;
    let lightboxOpen = false;
    let lastFocused = null;
    let awardThumbs = [];

    const awardArtMarkup = (i) => `
      <span class="award-art award-art--${i}">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="63" fill="none" stroke="rgba(241,227,184,.28)"/>
          <circle cx="100" cy="100" r="53" fill="rgba(13,13,14,.34)" stroke="rgba(201,162,75,.66)" stroke-width="1.3"/>
          <circle cx="100" cy="100" r="47" fill="none" stroke="rgba(241,227,184,.2)" stroke-dasharray="1 5"/>
          <path d="M100 28v10M100 162v10M28 100h10M162 100h10" stroke="rgba(241,227,184,.5)" stroke-width="1.2" stroke-linecap="round"/>
          <g fill="none" stroke="#f1e3b8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${AWARD_ICONS[i]}"/></g>
        </svg>
        <span class="award-year">${AWARDS[i].year}</span>
      </span>`;

    // Build the 0–9 digit strips once, then slide each column to the required digit.
    const buildOdometer = () => {
      odo.innerHTML = [0, 1, 2, 3].map(() => `
        <span class="odo-digit"><span class="odo-strip">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `<span>${d}</span>`).join("")}</span></span>`).join("");
    };
    const setOdometer = (year) => {
      const digits = String(year).padStart(4, "0").split("");
      $$(".odo-strip", odo).forEach((strip, i) => {
        strip.style.transform = `translateY(-${Number(digits[i])}em)`;
      });
    };

    const updateAwardDetail = (animate = true) => {
      const award = AWARDS[awardIndex];
      const apply = () => {
        awardCountEl.textContent = `${pad2(awardIndex + 1)} / ${pad2(awardsCount)}`;
        awardYearSr.textContent = `Year ${award.year}`;
        setOdometer(award.year);
        awardKicker.textContent = award.kicker;
        awardTitle.textContent = award.title;
        awardIssuer.textContent = award.issuer;
        awardDesc.textContent = award.desc;
        detailBody.classList.remove("is-swapping");
      };
      if (animate && !reduceMotion) {
        clearTimeout(detailTimer);
        detailBody.classList.add("is-swapping");
        detailTimer = setTimeout(apply, 190);
      } else {
        clearTimeout(detailTimer);
        apply();
      }
    };

    const selectAward = (nextIndex, animate = true) => {
      awardIndex = (nextIndex + awardsCount) % awardsCount;
      awardThumbs.forEach((thumb, i) => {
        const selected = i === awardIndex;
        thumb.classList.toggle("is-selected", selected);
        thumb.setAttribute("aria-pressed", String(selected));
      });
      updateAwardDetail(animate);
    };

    /* ----- Lightbox ----- */
    const updateLightbox = () => {
      const award = AWARDS[lightboxIndex];
      lightboxArt.innerHTML = awardArtMarkup(lightboxIndex) + '<span class="slot-note">Award photo · 16:9</span>';
      lightboxArt.setAttribute("aria-label", `Award artwork: ${award.title}, ${award.year}`);
      lightboxKicker.textContent = `Award ${pad2(lightboxIndex + 1)} of ${pad2(awardsCount)} · ${award.year}`;
      lightboxTitle.textContent = award.title;
      lightboxCaption.textContent = `${award.issuer}. ${award.desc}`;
      lightboxCount.textContent = `${pad2(lightboxIndex + 1)} / ${pad2(awardsCount)}`;
    };
    const openLightbox = (index) => {
      lightboxIndex = (index + awardsCount) % awardsCount;
      updateLightbox();
      lastFocused = document.activeElement;
      lightboxOpen = true;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
      lightboxClose.focus();
    };
    const closeLightbox = () => {
      if (!lightboxOpen) return;
      lightboxOpen = false;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("no-scroll");
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    };
    const stepLightbox = (direction) => {
      lightboxIndex = (lightboxIndex + direction + awardsCount) % awardsCount;
      updateLightbox();
    };

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    lightboxNext.addEventListener("click", () => stepLightbox(1));
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (!lightboxOpen) return;
      if (event.key === "Escape") { event.preventDefault(); closeLightbox(); return; }
      if (event.key === "ArrowLeft") { event.preventDefault(); stepLightbox(-1); return; }
      if (event.key === "ArrowRight") { event.preventDefault(); stepLightbox(1); return; }
      if (event.key === "Tab") {
        // Keep keyboard focus inside the dialog while it is open.
        const focusable = $$("button", lightbox).filter((el) => !el.disabled);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!lightbox.contains(document.activeElement)) { event.preventDefault(); first.focus(); }
        else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });

    /* ----- Build award thumbnails + wire controls ----- */
    awardsGrid.innerHTML = AWARDS.map((award, i) => `
      <button class="award-thumb${i === 0 ? " is-selected" : ""}" type="button" data-award-index="${i}"
              aria-pressed="${i === 0}"
              aria-label="Select ${award.year} award: ${award.title}. Click again to open the full view."
              title="Select award — click again to open the full view">
        ${awardArtMarkup(i)}
        <span class="award-caption">${award.title}</span>
      </button>`).join("");

    awardThumbs = $$(".award-thumb", awardsGrid);
    awardThumbs.forEach((thumb, i) => {
      thumb.addEventListener("click", () => {
        if (i === awardIndex) openLightbox(i);
        else selectAward(i);
      });
      thumb.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const step = event.key === "ArrowRight" ? 1 : -1;
        const next = (i + step + awardsCount) % awardsCount;
        selectAward(next);
        awardThumbs[next].focus();
      });
    });

    awardPrev.addEventListener("click", () => selectAward(awardIndex - 1));
    awardNext.addEventListener("click", () => selectAward(awardIndex + 1));
    awardViewBtn.addEventListener("click", () => openLightbox(awardIndex));

    buildOdometer();
    selectAward(0, false);
  }

  /* ---------- 8. FAQ accordion (one open at a time) ---------- */
  const faqItems = $$(".faq-item");
  faqItems.forEach((item) => {
    const button = $(".faq-q", item);
    const panel = $(".faq-a", item);
    button.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      faqItems.forEach((other) => {
        if (other === item) return;
        other.classList.remove("is-open");
        $(".faq-q", other).setAttribute("aria-expanded", "false");
        $(".faq-a", other).setAttribute("aria-hidden", "true");
      });
      item.classList.toggle("is-open", willOpen);
      button.setAttribute("aria-expanded", String(willOpen));
      panel.setAttribute("aria-hidden", String(!willOpen));
    });
  });

  /* ---------- 9. Consultation form -> prefilled WhatsApp message ---------- */
  const consultForm = $("#consultForm");
  if (consultForm) {
    const formStatus = $("#formStatus");
    consultForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!consultForm.checkValidity()) {
        consultForm.reportValidity();
        return;
      }
      const name = $("#cf-name").value.trim();
      const phone = $("#cf-phone").value.trim();
      const interest = $("#cf-interest").value;
      const message = $("#cf-message").value.trim();

      const lines = [
        `Hello ${config.name}! I'd like to book a consultation.`,
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Interested in: ${interest}`
      ];
      if (message) lines.push(`Project details: ${message}`);
      lines.push("", "Sent from the website.");

      const url = waLink(lines.join("\n"));
      formStatus.textContent = "Opening WhatsApp with your message…";
      const newWindow = window.open(url, "_blank");
      if (newWindow) {
        newWindow.opener = null;
        formStatus.textContent = "WhatsApp opened in a new tab — press send there to reach us.";
      } else {
        // Pop-up blocked: hand off to WhatsApp in this tab instead.
        window.location.href = url;
      }
    });
  }
})();

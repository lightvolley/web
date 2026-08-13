(function () {
  "use strict";

  var i18n = window.LV_I18N || {};

  /* Menu mobile */
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
      document.body.style.overflow = !isOpen ? "hidden" : "";
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        document.body.style.overflow = "";
      }
    });
  }

  /* Visualizzazione a schermo intero: schema del campo (SVG) e foto della galleria */
  var expandButtons = document.querySelectorAll("[data-expand-svg], [data-expand-img]");
  if (expandButtons.length) {
    var lightbox = document.createElement("div");
    lightbox.className = "svg-lightbox";
    lightbox.hidden = true;
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", i18n.fullscreen_image_label || "Fullscreen image");
    lightbox.innerHTML =
      '<button type="button" class="svg-lightbox__close" aria-label="' + (i18n.close || "Close") + '">' +
      '<svg class="icon" aria-hidden="true"><use href="#icon-close"></use></svg>' +
      "</button>" +
      '<button type="button" class="svg-lightbox__nav svg-lightbox__nav--prev" aria-label="' + (i18n.previous_photo || "Previous photo") + '">' +
      '<svg class="icon" aria-hidden="true"><use href="#icon-arrow-right"></use></svg>' +
      "</button>" +
      '<button type="button" class="svg-lightbox__nav svg-lightbox__nav--next" aria-label="' + (i18n.next_photo || "Next photo") + '">' +
      '<svg class="icon" aria-hidden="true"><use href="#icon-arrow-right"></use></svg>' +
      "</button>" +
      '<div class="svg-lightbox__frame"><img alt=""><p class="svg-lightbox__caption"></p></div>';
    document.body.appendChild(lightbox);

    var lightboxImg = lightbox.querySelector("img");
    var lightboxCaption = lightbox.querySelector(".svg-lightbox__caption");
    var closeBtn = lightbox.querySelector(".svg-lightbox__close");
    var prevBtn = lightbox.querySelector(".svg-lightbox__nav--prev");
    var nextBtn = lightbox.querySelector(".svg-lightbox__nav--next");
    var lastFocused = null;
    var gallerySet = null;
    var galleryIndex = -1;

    function setCaption(text) {
      lightboxCaption.textContent = text || "";
      lightboxCaption.hidden = !text;
    }

    function showIndex(index) {
      var total = gallerySet.length;
      galleryIndex = (index + total) % total;
      var item = gallerySet[galleryIndex];
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt || "";
      setCaption(item.caption);
    }

    function openLightbox(src, alt, caption, set) {
      lastFocused = document.activeElement;
      if (set && set.length > 1) {
        gallerySet = set;
        galleryIndex = set.findIndex(function (item) { return item.src === src; });
        if (galleryIndex === -1) galleryIndex = 0;
        showIndex(galleryIndex);
      } else {
        gallerySet = null;
        lightboxImg.src = src;
        lightboxImg.alt = alt || "";
        setCaption(caption);
      }
      lightbox.classList.toggle("has-nav", !!gallerySet);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
      lightboxImg.src = "";
      gallerySet = null;
      if (lastFocused) lastFocused.focus();
    }

    expandButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.hasAttribute("data-expand-svg")) {
          var frame = btn.closest(".field-figure").querySelector(".field-figure__frame img");
          openLightbox(btn.getAttribute("data-expand-svg"), frame ? frame.alt : "", btn.getAttribute("data-caption"), null);
        } else {
          var group = btn.closest(".gallery-grid");
          var set = group
            ? Array.prototype.map.call(group.querySelectorAll("[data-expand-img]"), function (el) {
                var img = el.querySelector("img");
                return { src: el.getAttribute("data-expand-img"), alt: img ? img.alt : "", caption: el.getAttribute("data-caption") };
              })
            : null;
          var photo = btn.querySelector("img");
          openLightbox(btn.getAttribute("data-expand-img"), photo ? photo.alt : "", btn.getAttribute("data-caption"), set);
        }
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", function () { if (gallerySet) showIndex(galleryIndex - 1); });
    nextBtn.addEventListener("click", function () { if (gallerySet) showIndex(galleryIndex + 1); });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (gallerySet) {
        if (event.key === "ArrowLeft") showIndex(galleryIndex - 1);
        if (event.key === "ArrowRight") showIndex(galleryIndex + 1);
      }
    });
  }

  /* Animazioni leggere allo scroll: rivela gli elementi [data-reveal] quando entrano in vista */
  var revealItems = document.querySelectorAll("[data-reveal]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealItems.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealItems.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var delay = entry.target.getAttribute("data-reveal-delay");
              entry.target.style.transitionDelay = delay ? delay + "ms" : "0ms";
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
      );
      revealItems.forEach(function (el) { observer.observe(el); });
    }
  }
})();

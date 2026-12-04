(function () {
  "use strict";

  var formatter = new Intl.NumberFormat("fr-FR");

  function formatFr(n) {
    return formatter.format(Math.round(n));
  }

  function filterWorks(items, filter) {
    if (!filter || filter === "all") {
      return items.slice();
    }
    return items.filter(function (item) {
      return item.cat === filter;
    });
  }

  window.Portfolio = {
    formatFr: formatFr,
    filterWorks: filterWorks,
  };

  if (typeof document === "undefined") {
    return;
  }

  var root = document.documentElement;
  root.classList.add("js");

  var reducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Footer year ---- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    var currentYear = new Date().getFullYear();
    if (currentYear > 2026) {
      yearEl.textContent = String(currentYear);
    }
  }

  /* ---- Mobile navigation ---- */
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.getElementById("nav-menu");

  function setNavOpen(open) {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navMenu.classList.toggle("is-open", open);
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!isOpen);
    });

    navMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setNavOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (dialog && dialog.open) return;
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setNavOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ---- Scroll reveal ---- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reducedMotion || typeof IntersectionObserver === "undefined") {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---- Animated counters ---- */
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));

  function animateCounter(el) {
    var target = Number(el.getAttribute("data-count"));
    var prefix = el.getAttribute("data-prefix") || "";
    if (!Number.isFinite(target)) return;

    if (reducedMotion || typeof requestAnimationFrame === "undefined") {
      el.textContent = prefix + formatFr(target);
      return;
    }

    var duration = 1100;
    var start = null;

    function tick(now) {
      if (start === null) start = now;
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + formatFr(target * eased);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = prefix + formatFr(target);
      }
    }

    requestAnimationFrame(tick);
  }

  if (counters.length > 0) {
    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      counters.forEach(animateCounter);
    } else {
      var counterObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );
      counters.forEach(function (el) {
        counterObserver.observe(el);
      });
    }
  }

  /* ---- Gallery filters ---- */
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filters button[data-filter]"));
  var workItems = Array.prototype.slice.call(document.querySelectorAll(".gallery .work")).map(function (el) {
    return { el: el, cat: el.getAttribute("data-cat") || "" };
  });

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var selected = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      var visibleSet = new Set(
        filterWorks(workItems, selected).map(function (item) {
          return item.el;
        })
      );
      workItems.forEach(function (item) {
        item.el.hidden = !visibleSet.has(item.el);
      });
    });
  });

  /* ---- Lightbox (<dialog>) ---- */
  var dialog = document.getElementById("lightbox");
  var lbImg = dialog ? dialog.querySelector(".lb-img") : null;
  var lbCaption = dialog ? dialog.querySelector(".lb-caption") : null;
  var lbClose = dialog ? dialog.querySelector(".lb-close") : null;
  var lbPrev = dialog ? dialog.querySelector(".lb-prev") : null;
  var lbNext = dialog ? dialog.querySelector(".lb-next") : null;

  var activeButtons = [];
  var currentIndex = -1;
  var openerButton = null;

  function visibleWorkButtons() {
    return workItems
      .filter(function (item) {
        return !item.el.hidden;
      })
      .map(function (item) {
        return item.el.querySelector(".work-btn");
      })
      .filter(Boolean);
  }

  function showAt(index) {
    if (!dialog || !lbImg || !lbCaption || activeButtons.length === 0) return;
    currentIndex = (index + activeButtons.length) % activeButtons.length;
    var btn = activeButtons[currentIndex];
    var img = btn.querySelector("img");
    var caption = btn.parentElement ? btn.parentElement.querySelector(".work-caption") : null;
    if (img) {
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
    }
    lbCaption.textContent = caption ? caption.textContent : img ? img.alt : "";
    var single = activeButtons.length <= 1;
    if (lbPrev) lbPrev.hidden = single;
    if (lbNext) lbNext.hidden = single;
  }

  function openLightbox(btn) {
    if (!dialog || typeof dialog.showModal !== "function") return;
    openerButton = btn;
    activeButtons = visibleWorkButtons();
    var idx = activeButtons.indexOf(btn);
    if (idx === -1) return;
    showAt(idx);
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  function closeLightbox() {
    if (dialog && dialog.open) {
      dialog.close();
    }
  }

  if (dialog) {
    workItems.forEach(function (item) {
      var btn = item.el.querySelector(".work-btn");
      if (btn) {
        btn.addEventListener("click", function () {
          openLightbox(btn);
        });
      }
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        showAt(currentIndex - 1);
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", function () {
        showAt(currentIndex + 1);
      });
    }

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) {
        closeLightbox();
      }
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showAt(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showAt(currentIndex + 1);
      }
    });

    dialog.addEventListener("close", function () {
      if (openerButton && typeof openerButton.focus === "function") {
        openerButton.focus();
      }
    });
  }
})();

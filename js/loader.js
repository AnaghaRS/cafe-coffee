/**
 * Standalone loader: PNG + GSAP bubbles + progress (no WebGL).
 */
/* global gsap */

(function () {
  "use strict";

  if (typeof gsap === "undefined") {
    console.error("GSAP failed to load.");
    return;
  }

  function runLoader() {
    const wrap = document.querySelector(".site-loader");
    const img = document.getElementById("loader-product-img");
    const bubbleRoot = document.querySelector(".loader-bubbles");
    const progressEl = document.querySelector(".site-loader__progress");
    const donePanel = document.getElementById("loader-done");

    if (!wrap || !img) return;

    let progress = 0;
    let rafId;
    let stopped = false;
    const start = performance.now();

    function shakeLoop(now) {
      if (stopped) return;
      rafId = requestAnimationFrame(shakeLoop);
      const t = (now - start) / 1000;
      const eased = Math.pow(progress / 100, 1.8);
      const intensity = 0.01 + eased * 0.09;
      const freq = 0.35 + eased * 1.6;
      const s1 = Math.sin(t * freq * Math.PI * 2) * intensity * 40;
      const s2 = Math.sin(t * freq * Math.PI * 2 * 1.3 + 0.5) * intensity * 25;
      const s3 = Math.sin(t * freq * Math.PI * 2 * 0.7 + 1) * intensity * 20;
      const jitter = eased * 2;
      img.style.transform =
        "translate(" +
        (s3 + (Math.random() - 0.5) * jitter) +
        "px," +
        (s1 + s2 + (Math.random() - 0.5) * jitter) +
        "px) rotate(" +
        s1 * 0.4 +
        "deg)";
      img.style.transition = "none";
    }
    rafId = requestAnimationFrame(shakeLoop);

    const bubbleInterval = setInterval(function () {
      if (!bubbleRoot || progress >= 100) return;
      const eased = Math.pow(progress / 100, 2.2);
      const target = Math.floor(eased * 280);
      for (let i = 0; i < 3 && bubbleRoot.children.length < target; i++) {
        const el = document.createElement("div");
        const size = gsap.utils.random(24, 52);
        el.style.cssText =
          "position:absolute;left:" +
          gsap.utils.random(0, 100) +
          "%;bottom:-80px;width:" +
          size +
          "px;height:" +
          size +
          "px;border-radius:50%;pointer-events:none;mix-blend-mode:screen;opacity:0.85;";
        el.style.background =
          "radial-gradient(circle at 30% 30%, rgba(245,235,220,0.95), rgba(196,165,116,0.35) 60%, rgba(196,165,116,0.08))";
        el.style.boxShadow = "0 0 12px rgba(245,235,220,0.5)";
        bubbleRoot.appendChild(el);
        gsap.fromTo(
          el,
          { y: 0, scale: gsap.utils.random(0.7, 1) },
          {
            y: -gsap.utils.random(window.innerHeight * 0.5, window.innerHeight + 200),
            duration: gsap.utils.random(3.5, 7),
            ease: "sine.inOut",
            delay: gsap.utils.random(0, 0.4),
            onComplete: function () {
              el.remove();
            },
          }
        );
      }
    }, 80);

    const progressTimer = setInterval(function () {
      progress = Math.min(100, progress + 0.65);
      if (progressEl) progressEl.textContent = Math.floor(progress) + "%";
      if (progress >= 100) {
        stopped = true;
        clearInterval(progressTimer);
        clearInterval(bubbleInterval);
        cancelAnimationFrame(rafId);
        img.style.transform = "";
        gsap.to(wrap, {
          opacity: 0,
          duration: 0.85,
          ease: "power2.inOut",
          onComplete: function () {
            wrap.classList.add("is-hidden");
            wrap.setAttribute("aria-busy", "false");
            if (donePanel) {
              donePanel.classList.add("is-visible");
            }
          },
        });
      }
    }, 45);
  }

  function boot() {
    var chain = Promise.resolve();
    if (typeof preloadAllPngs === "function") {
      chain = chain.then(function () {
        return preloadAllPngs();
      });
    }
    chain = chain.then(function () {
      return window.pngToCanvas && typeof window.pngToCanvas.initAll === "function"
        ? window.pngToCanvas.initAll()
        : Promise.resolve();
    });
    chain.catch(function () {}).then(runLoader);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

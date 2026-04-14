/**
 * Draw PNG bitmaps onto 2D canvas. Uses window.__preloadedImages[url] when present (no decode wait).
 */
(function () {
  "use strict";

  var maxDpr = 2;

  function fitContain(ctx, img, cw, ch) {
    var iw = img.naturalWidth;
    var ih = img.naturalHeight;
    if (!iw || !ih || !cw || !ch) return;
    var scale = Math.min(cw / iw, ch / ih);
    var dw = iw * scale;
    var dh = ih * scale;
    var dx = (cw - dw) / 2;
    var dy = (ch - dh) / 2;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function drawOnce(canvas, img) {
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var w = canvas.clientWidth;
    var h = canvas.clientHeight;
    if (w < 2 || h < 2) return;

    var dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    var rw = Math.round(w * dpr);
    var rh = Math.round(h * dpr);

    if (canvas.width !== rw || canvas.height !== rh) {
      canvas.width = rw;
      canvas.height = rh;
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    if (img && img.complete && img.naturalWidth) {
      fitContain(ctx, img, w, h);
    }

    if (typeof canvas.dispatchEvent === "function") {
      try {
        canvas.dispatchEvent(new CustomEvent("pngdraw", { detail: { canvas: canvas }, bubbles: false }));
      } catch (e) {
        /* ignore */
      }
    }
  }

  function getCachedImage(url) {
    if (window.__preloadedImages && window.__preloadedImages[url]) {
      var im = window.__preloadedImages[url];
      if (im.complete && im.naturalWidth) return im;
    }
    return null;
  }

  function bindCanvas(canvas, url, options) {
    options = options || {};
    return new Promise(function (resolve, reject) {
      var cached = getCachedImage(url);
      if (cached) {
        canvas._pngImg = cached;
        drawOnce(canvas, cached);
        requestAnimationFrame(function () {
          drawOnce(canvas, cached);
          resolve(canvas);
        });
        if (!canvas._pngResizeBound) {
          canvas._pngResizeBound = true;
          var ro = new ResizeObserver(function () {
            if (canvas._pngImg) drawOnce(canvas, canvas._pngImg);
          });
          ro.observe(canvas);
          canvas._pngResizeObserver = ro;
        }
        return;
      }

      var img = new Image();
      if (options.crossOrigin) img.crossOrigin = options.crossOrigin;
      img.onload = function () {
        canvas._pngImg = img;
        window.__preloadedImages = window.__preloadedImages || {};
        window.__preloadedImages[url] = img;
        drawOnce(canvas, img);
        requestAnimationFrame(function () {
          drawOnce(canvas, img);
          resolve(canvas);
        });
        if (!canvas._pngResizeBound) {
          canvas._pngResizeBound = true;
          var ro2 = new ResizeObserver(function () {
            if (canvas._pngImg) drawOnce(canvas, canvas._pngImg);
          });
          ro2.observe(canvas);
          canvas._pngResizeObserver = ro2;
        }
      };
      img.onerror = function () {
        console.warn("png-to-canvas: failed to load", url);
        reject(new Error("PNG load failed: " + url));
      };
      img.src = url;
    });
  }

  function initAll() {
    var nodes = document.querySelectorAll("canvas[data-png-src]");
    if (!nodes.length) return Promise.resolve();
    return Promise.all(
      Array.prototype.map.call(nodes, function (el) {
        var src = el.getAttribute("data-png-src");
        if (!src) return Promise.resolve();
        return bindCanvas(el, src, {});
      })
    );
  }

  window.pngToCanvas = {
    initAll: initAll,
    bindCanvas: bindCanvas,
    redraw: function (canvas) {
      if (canvas && canvas._pngImg) drawOnce(canvas, canvas._pngImg);
    },
  };
})();

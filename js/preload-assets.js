/**
 * Preload all PNGs used by png-to-canvas + layout before animations run.
 * Populates window.__preloadedImages[url] = HTMLImageElement for instant draw.
 */
(function () {
  "use strict";

  /** Every transparent PNG under `assets/` (except unused extras). Keeps menu carousel swaps instant. */
  var URLS = [
    "assets/coffee-logo-removebg-preview.png",
    "assets/coffeepaper2-removebg-preview.png",
    "assets/frappe-removebg-preview (1).png",
    "assets/avocado-removebg-preview.png",
    "assets/banana-removebg-preview.png",
    "assets/berry-removebg-preview.png",
    "assets/biscoff-removebg-preview.png",
    "assets/blueberry-removebg-preview.png",
    "assets/caramel_coffee-removebg-preview.png",
    "assets/coco_coffee-removebg-preview.png",
    "assets/cocolateshake-removebg-preview.png",
    "assets/cold_coffee-removebg-preview.png",
    "assets/cold_coffee3-removebg-preview.png",
    "assets/coffee_paper-removebg-preview.png",
    "assets/mango-removebg-preview.png",
    "assets/nuts-removebg-preview.png",
    "assets/oreo-removebg-preview.png",
    "assets/redvelvet-removebg-preview.png",
    "assets/salted_caramel-removebg-preview.png",
    "assets/strawberry-removebg-preview.png",
  ];

  function loadOne(url) {
    return new Promise(function (resolve, reject) {
      if (window.__preloadedImages && window.__preloadedImages[url] && window.__preloadedImages[url].complete) {
        resolve(window.__preloadedImages[url]);
        return;
      }
      var img = new Image();
      img.onload = function () {
        window.__preloadedImages = window.__preloadedImages || {};
        window.__preloadedImages[url] = img;
        var p = img.decode ? img.decode() : Promise.resolve();
        p.then(function () {
          resolve(img);
        }).catch(function () {
          resolve(img);
        });
      };
      img.onerror = function () {
        reject(new Error("preload failed: " + url));
      };
      img.src = url;
    });
  }

  function preloadAllPngs() {
    return Promise.all(URLS.map(loadOne)).then(function () {
      return true;
    });
  }

  window.ASSET_PNG_URLS = URLS;
  window.preloadAllPngs = preloadAllPngs;
})();

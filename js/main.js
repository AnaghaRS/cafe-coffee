/**
 * Noir Café — Premium Experience
 * Three.js ambient 3D + GSAP + 2D PNG canvases (png-to-canvas.js).
 * Boot: preload PNGs → draw canvases → ScrollTrigger → GSAP → 3D.
 */
/* global THREE, gsap, ScrollTrigger */

(function () {
  "use strict";

  /* ── Utility: WebGL renderer factory ── */
  function makeRenderer(canvas, opts) {
    opts = opts || {};
    var r = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: opts.power || "high-performance",
    });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.setClearColor(0x000000, 0);
    if (THREE.SRGBColorSpace !== undefined) {
      r.outputColorSpace = THREE.SRGBColorSpace;
    } else if (THREE.sRGBEncoding !== undefined) {
      r.outputEncoding = THREE.sRGBEncoding;
    }
    return r;
  }

  function fitPerspectiveCamera(cam, w, h) {
    if (!w || !h) return;
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  }

  /* ─────────────────────────────────────────────────────────────────
     1. HERO THREE.JS (kept from original — minimal WebGL scene)
     ───────────────────────────────────────────────────────────────── */
  function initHeroThree() {
    var canvas = document.getElementById("hero-canvas");
    var section = document.querySelector(".hero");
    if (!canvas || !section || typeof THREE === "undefined") return;

    var renderer = makeRenderer(canvas);
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0.9, 4.2);
    camera.lookAt(0, 0.5, 0);

    var main = new THREE.Group();
    scene.add(main);

    var paperTexEl = document.getElementById("hero-webgl-paper-source");
    var paperTex = null;
    if (paperTexEl) {
      paperTex = new THREE.CanvasTexture(paperTexEl);
      if (THREE.SRGBColorSpace !== undefined) {
        paperTex.colorSpace = THREE.SRGBColorSpace;
      } else if (THREE.sRGBEncoding !== undefined) {
        paperTex.encoding = THREE.sRGBEncoding;
      }
      paperTex.minFilter = THREE.LinearFilter;
      paperTex.magFilter = THREE.LinearFilter;
      var paperGeom = new THREE.PlaneGeometry(6.8, 4.4);
      var paperMat = new THREE.MeshBasicMaterial({
        map: paperTex,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      var paperMesh = new THREE.Mesh(paperGeom, paperMat);
      paperMesh.position.set(0, 0.32, -2.35);
      paperMesh.rotation.x = 0.11;
      main.add(paperMesh);
      function refreshPaperTex() {
        paperTex.needsUpdate = true;
      }
      paperTexEl.addEventListener("pngdraw", refreshPaperTex);
      refreshPaperTex();
    }

    function resize() {
      var w = canvas.clientWidth;
      var h = canvas.clientHeight;
      if (w < 2 || h < 2) return;
      renderer.setSize(w, h, false);
      fitPerspectiveCamera(camera, w, h);
    }
    resize();
    var ro = new ResizeObserver(resize);
    ro.observe(canvas);

    gsap.to(main.rotation, {
      y: 0.55,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom top",
        scrub: 1.4,
      },
    });

    var raf;
    function loop() {
      raf = requestAnimationFrame(loop);
      renderer.render(scene, camera);
    }
    loop();

    window.addEventListener(
      "beforeunload",
      function () {
        cancelAnimationFrame(raf);
        ro.disconnect();
        if (paperTex) paperTex.dispose();
        renderer.dispose();
      },
      { once: true }
    );
  }

  /* ─────────────────────────────────────────────────────────────────
     2. AMBIENT 3D SCENE — Floating geometric shapes in atmosphere
     ───────────────────────────────────────────────────────────────── */
  function initAmbient3D() {
    var canvas = document.getElementById("three-bg-canvas");
    if (!canvas || typeof THREE === "undefined") return;

    var section = canvas.parentElement;
    if (!section) return;

    var renderer = makeRenderer(canvas, { power: "low-power" });
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.set(0, 0, 5);

    // Soft caramel-gold lighting
    var ambLight = new THREE.AmbientLight(0xf7e5c8, 0.7);
    scene.add(ambLight);
    var dirLight = new THREE.DirectionalLight(0xb27a4d, 0.9);
    dirLight.position.set(3, 4, 5);
    scene.add(dirLight);

    // Dust-like 3D particles
    var dustCount = 80;
    var dustPos = new Float32Array(dustCount * 3);
    var dustMeta = [];
    for (var i = 0; i < dustCount; i++) {
      var di = i * 3;
      dustPos[di] = (Math.random() - 0.5) * 7;
      dustPos[di + 1] = (Math.random() - 0.5) * 4.5;
      dustPos[di + 2] = (Math.random() - 0.5) * 4 - 1.2;
      dustMeta.push({
        baseY: dustPos[di + 1],
        phase: Math.random() * Math.PI * 2,
        speed: 0.25 + Math.random() * 0.45,
      });
    }
    var dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    var dustMat = new THREE.PointsMaterial({
      color: 0x6a3c23,
      size: 0.06,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    });
    var dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Small coffee-bean style meshes
    var beans = [];
    var beanGeo = new THREE.SphereGeometry(0.22, 20, 20);
    var beanMat = new THREE.MeshPhysicalMaterial({
      color: 0x6a3c23,
      metalness: 0.08,
      roughness: 0.7,
      transparent: true,
      opacity: 0.2,
    });

    for (var j = 0; j < 6; j++) {
      var bean = new THREE.Mesh(beanGeo, beanMat.clone());
      bean.position.set(
        (Math.random() - 0.5) * 6.2,
        (Math.random() - 0.5) * 3.2,
        (Math.random() - 0.5) * 2.8 - 1
      );
      bean.scale.set(0.7, 1.05, 0.88);
      bean.rotation.z = Math.random() * Math.PI;
      bean.material.opacity = 0.1 + Math.random() * 0.14;
      bean.userData = {
        speed: 0.2 + Math.random() * 0.35,
        floatOffset: Math.random() * Math.PI * 2,
        floatAmp: 0.2 + Math.random() * 0.35,
      };
      scene.add(bean);
      beans.push(bean);
    }

    function resize() {
      var w = canvas.clientWidth;
      var h = canvas.clientHeight;
      if (w < 2 || h < 2) return;
      renderer.setSize(w, h, false);
      fitPerspectiveCamera(camera, w, h);
    }
    resize();
    var ro = new ResizeObserver(resize);
    ro.observe(canvas);

    var clock = new THREE.Clock();
    var raf;
    var isInView = false;

    // Only render when section is in viewport
    var observer = new IntersectionObserver(
      function (entries) {
        isInView = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    function loop() {
      raf = requestAnimationFrame(loop);
      if (!isInView) return;

      var t = clock.getElapsedTime();
      var posArr = dustGeo.attributes.position.array;
      for (var i = 0; i < dustCount; i++) {
        var pi = i * 3;
        var meta = dustMeta[i];
        posArr[pi] += Math.sin(t * meta.speed + meta.phase) * 0.00035;
        posArr[pi + 1] = meta.baseY + Math.sin(t * meta.speed + meta.phase) * 0.08;
      }
      dustGeo.attributes.position.needsUpdate = true;

      for (var k = 0; k < beans.length; k++) {
        var bean = beans[k];
        var d = bean.userData;
        bean.rotation.y += d.speed * 0.008;
        bean.rotation.z += d.speed * 0.004;
        bean.position.y += Math.sin(t * d.speed + d.floatOffset) * 0.001 * d.floatAmp;
      }
      renderer.render(scene, camera);
    }
    loop();

    window.addEventListener(
      "beforeunload",
      function () {
        cancelAnimationFrame(raf);
        observer.disconnect();
        ro.disconnect();
        dustGeo.dispose();
        dustMat.dispose();
        beanGeo.dispose();
        beans.forEach(function (bean) {
          bean.material.dispose();
        });
        renderer.dispose();
      },
      { once: true }
    );
  }

  /* ─────────────────────────────────────────────────────────────────
     3. 2D FLOATING PARTICLES (dust/beans)
     ───────────────────────────────────────────────────────────────── */
  function initParticles2D() {
    var c = document.getElementById("particle-canvas");
    if (!c) return;
    var ctx = c.getContext("2d");
    if (!ctx) return;

    var particles = [];
    var n = 42;
    var w = 0;
    var h = 0;

    function spawn() {
      particles.length = 0;
      for (var i = 0; i < n; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1 + Math.random() * 2.2,
          vy: 0.12 + Math.random() * 0.45,
          vx: (Math.random() - 0.5) * 0.3,
          a: 0.12 + Math.random() * 0.28,
        });
      }
    }

    function resize() {
      var rect = c.parentElement
        ? c.parentElement.getBoundingClientRect()
        : c.getBoundingClientRect();
      w = Math.floor(rect.width);
      h = Math.floor(rect.height);
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = w + "px";
      c.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spawn();
    }
    resize();
    var ro = new ResizeObserver(resize);
    if (c.parentElement) ro.observe(c.parentElement);

    function tick() {
      requestAnimationFrame(tick);
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        ctx.beginPath();
        ctx.fillStyle = "rgba(201, 169, 110," + p.a + ")";
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    tick();
  }

  /* ─────────────────────────────────────────────────────────────────
     4. STEAM WISPS (2D canvas)
     ───────────────────────────────────────────────────────────────── */
  function initSteamCanvas() {
    var c = document.getElementById("steam-canvas");
    if (!c) return;
    var ctx = c.getContext("2d");
    if (!ctx) return;

    var w = 0;
    var h = 0;
    var puffs = [];
    var m = 18;

    function reset() {
      puffs.length = 0;
      for (var i = 0; i < m; i++) {
        puffs.push({
          x: Math.random() * w,
          y: h + Math.random() * h * 0.5,
          r: 8 + Math.random() * 20,
          vy: 0.3 + Math.random() * 0.9,
          vx: (Math.random() - 0.5) * 0.5,
          life: Math.random(),
        });
      }
    }

    function resize() {
      var rect = c.parentElement
        ? c.parentElement.getBoundingClientRect()
        : c.getBoundingClientRect();
      w = Math.floor(rect.width);
      h = Math.floor(rect.height);
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = w * dpr;
      c.height = h * dpr;
      c.style.width = w + "px";
      c.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      reset();
    }
    resize();
    var ro = new ResizeObserver(resize);
    if (c.parentElement) ro.observe(c.parentElement);

    function tick() {
      requestAnimationFrame(tick);
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < puffs.length; i++) {
        var p = puffs[i];
        p.y -= p.vy;
        p.x += p.vx + Math.sin(p.life * 2.5) * 0.3;
        p.life += 0.008;
        p.r += 0.06;
        if (p.y < -40) {
          p.y = h + 20;
          p.x = Math.random() * w;
          p.r = 8 + Math.random() * 18;
          p.life = 0;
        }
        var grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grd.addColorStop(0, "rgba(243, 235, 224, 0.1)");
        grd.addColorStop(1, "rgba(243, 235, 224, 0)");
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    tick();
  }

  /* ─────────────────────────────────────────────────────────────────
     5. HOME SLIDER — thumbnail swap + entrance animation
     ───────────────────────────────────────────────────────────────── */
  function initHomeSlider() {
    var section = document.querySelector(".home");
    var mainImg = document.getElementById("main-home-image");
    var thumbs = gsap.utils.toArray(".home-slide");
    if (!section || !mainImg || !thumbs.length) return;

    function activateSlide(el) {
      thumbs.forEach(function (n) {
        n.classList.toggle("is-active", n === el);
      });

      var src =
        el.getAttribute("data-slide-src") || el.getAttribute("data-png-src");
      if (
        src &&
        window.pngToCanvas &&
        typeof window.pngToCanvas.bindCanvas === "function"
      ) {
        mainImg.setAttribute("data-png-src", src);
        window.pngToCanvas.bindCanvas(mainImg, src).catch(function () {});
      }

      // Smoother transition with better easing
      gsap.fromTo(
        mainImg,
        { y: 20, opacity: 0.8, scale: 0.93 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          ease: "power3.out",
        }
      );
    }

    thumbs.forEach(function (thumb, i) {
      thumb.setAttribute("tabindex", "0");
      thumb.addEventListener("click", function () {
        activateSlide(thumb);
      });
      thumb.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activateSlide(thumb);
        }
      });
      if (thumb.classList.contains("is-active") || i === 0) {
        activateSlide(thumb);
      }
    });

    // Entrance animation
    gsap.from(".home .content", {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });

    // Subtle float effect — smoother
    gsap.to(mainImg, {
      y: "+=6",
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }

  /* ─────────────────────────────────────────────────────────────────
     6. INTERACTIVE — pointer-driven tilt with 3D perspective
     ───────────────────────────────────────────────────────────────── */
  function initInteractiveGsap() {
    var wrap = document.getElementById("interactive-panel");
    var img = document.getElementById("interactive-product-img");
    if (!wrap || !img) return;

    wrap.addEventListener("mousemove", function (e) {
      var r = wrap.getBoundingClientRect();
      var mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      var my = ((e.clientY - r.top) / r.height) * 2 - 1;

      // Enhanced 3D tilt on the panel itself
      gsap.to(wrap, {
        rotateY: mx * 6,
        rotateX: -my * 6,
        duration: 0.6,
        ease: "power2.out",
        transformPerspective: 800,
      });

      // Product image follows pointer
      gsap.to(img, {
        x: mx * 18,
        y: my * -14,
        rotation: mx * 6 - my * 2,
        duration: 0.5,
        ease: "power2.out",
      });
    });

    wrap.addEventListener("mouseleave", function () {
      gsap.to(wrap, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.8,
        ease: "power3.out",
      });
      gsap.to(img, {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────────
     7. MENU CAROUSEL — spin + color sync
     ───────────────────────────────────────────────────────────────── */
  /** All menu items with refined warm/earthy colors */
  var MENU = [
    { src: "assets/frappe-removebg-preview (1).png", name: "Signature chocolate frappe", color: "#5c4033", price: "Blended · $5.40" },
    { src: "assets/avocado-removebg-preview.png", name: "Avocado smash latte", color: "#4a5c3d", price: "Smoothie · $5.95" },
    { src: "assets/banana-removebg-preview.png", name: "Banana cold foam", color: "#6b5a3a", price: "Fruit · $5.50" },
    { src: "assets/berry-removebg-preview.png", name: "Triple berry frost", color: "#5c3d4a", price: "Berry · $5.60" },
    { src: "assets/biscoff-removebg-preview.png", name: "Biscoff cookie swirl", color: "#6b4a32", price: "Spiced · $5.45" },
    { src: "assets/blueberry-removebg-preview.png", name: "Blueberry lavender", color: "#3d4a6b", price: "Iced · $5.55" },
    { src: "assets/caramel_coffee-removebg-preview.png", name: "Salted rim caramel", color: "#5d4334", price: "Sweet · $5.35" },
    { src: "assets/coco_coffee-removebg-preview.png", name: "Coconut cold brew", color: "#4a4032", price: "Coconut · $5.65" },
    { src: "assets/cocolateshake-removebg-preview.png", name: "Cocoa malt shake", color: "#4a3528", price: "Indulgent · $5.70" },
    { src: "assets/cold_coffee-removebg-preview.png", name: "Classic iced coffee", color: "#4a3528", price: "Iced · $4.50" },
    { src: "assets/cold_coffee3-removebg-preview.png", name: "Slow-steep cold coffee", color: "#3d2e24", price: "Slow drip · $5.20" },
    { src: "assets/coffee_paper-removebg-preview.png", name: "Roast note card", color: "#6b5344", price: "Single origin · —" },
    { src: "assets/coffeepaper2-removebg-preview.png", name: "Craft paper tasting", color: "#5c4a38", price: "Flight · $12" },
    { src: "assets/mango-removebg-preview.png", name: "Mango chili cooler", color: "#8b6b2a", price: "Tropical · $5.60" },
    { src: "assets/nuts-removebg-preview.png", name: "Hazelnut praline", color: "#5c4a3a", price: "Nutty · $5.45" },
    { src: "assets/oreo-removebg-preview.png", name: "Cookies & cream cloud", color: "#4a4038", price: "Dessert · $5.75" },
    { src: "assets/redvelvet-removebg-preview.png", name: "Red velvet mocha", color: "#6b3038", price: "Velvet · $5.65" },
    { src: "assets/salted_caramel-removebg-preview.png", name: "Salted caramel drizzle", color: "#6b5034", price: "Sweet · $5.40" },
    { src: "assets/strawberry-removebg-preview.png", name: "Strawberry créme", color: "#8b4a5a", price: "Berry · $5.55" },
  ];

  var SPINS = 3;

  function initCarouselGsap() {
    var productImg = document.getElementById("carousel-product-img");
    var section = document.querySelector(".menu-carousel");
    var bg = document.querySelector(".menu-carousel__bg");
    var wavePaths = section
      ? section.querySelectorAll(".menu-carousel__waves path")
      : [];
    var textInner = document.querySelector(".carousel-text__inner");
    var priceEl = document.querySelector(".carousel-text__price");
    var dotsWrap = document.querySelector(".carousel-track");
    var prevBtn = document.querySelector('[data-carousel="prev"]');
    var nextBtn = document.querySelector('[data-carousel="next"]');
    if (!productImg || !section) return;

    var flavorIndex = 0;

    function setFlavorVisuals(index) {
      var m = MENU[index];
      if (bg) bg.style.backgroundColor = m.color;
      section.style.backgroundColor = m.color;
      wavePaths.forEach(function (p) {
        p.setAttribute("fill", m.color);
      });
      if (textInner) textInner.textContent = m.name;
      if (priceEl) priceEl.textContent = m.price;
      if (dotsWrap) {
        dotsWrap.querySelectorAll(".carousel-dot").forEach(function (d, i) {
          d.classList.toggle("is-active", i === index);
        });
      }
      if (
        m.src &&
        window.pngToCanvas &&
        typeof window.pngToCanvas.bindCanvas === "function"
      ) {
        productImg.setAttribute("data-png-src", m.src);
        window.pngToCanvas.bindCanvas(productImg, m.src).catch(function () {});
      }
    }

    function go(delta) {
      var next = (flavorIndex + delta + MENU.length) % MENU.length;
      var dir = delta > 0 ? -1 : 1;
      var tl = gsap.timeline();

      // Smoother transition with refined easing
      tl.to(
        productImg,
        {
          rotation: "+=" + dir * 360 * SPINS,
          duration: 1.2,
          ease: "power3.inOut",
        },
        0
      )
        .to(
          ".menu-carousel__bg",
          {
            backgroundColor: MENU[next].color,
            duration: 1.2,
            ease: "power3.inOut",
          },
          0
        )
        .to(
          section,
          {
            backgroundColor: MENU[next].color,
            duration: 1.2,
            ease: "power3.inOut",
          },
          0
        )
        .to(
          ".carousel-text__inner",
          { opacity: 0, y: -14, duration: 0.25, ease: "power2.in" },
          0
        )
        .to(
          ".carousel-text__price",
          { opacity: 0, y: -10, duration: 0.25, ease: "power2.in" },
          0
        )
        .add(function () {
          flavorIndex = next;
          gsap.set(productImg, { rotation: 0 });
          setFlavorVisuals(flavorIndex);
        }, 0.6)
        .to(
          ".carousel-text__inner",
          { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" },
          0.75
        )
        .to(
          ".carousel-text__price",
          { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" },
          0.8
        );
    }

    if (dotsWrap) {
      MENU.forEach(function (_, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "carousel-dot" + (i === 0 ? " is-active" : "");
        b.setAttribute("aria-label", "Show " + MENU[i].name);
        b.addEventListener("click", function () {
          if (i === flavorIndex) return;
          var ahead = (i - flavorIndex + MENU.length) % MENU.length;
          var backward = ahead > MENU.length / 2;
          var d = backward ? -1 : 1;
          var steps = backward ? MENU.length - ahead : ahead;
          var n = 0;
          function stepNext() {
            if (n >= steps) return;
            go(d);
            n++;
            window.setTimeout(stepNext, 1300);
          }
          stepNext();
        });
        dotsWrap.appendChild(b);
      });
    }

    if (prevBtn)
      prevBtn.addEventListener("click", function () {
        go(-1);
      });
    if (nextBtn)
      nextBtn.addEventListener("click", function () {
        go(1);
      });

    setFlavorVisuals(0);

    // Subtle float
    gsap.to(productImg, {
      y: "+=5",
      duration: 2.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }

  /* ─────────────────────────────────────────────────────────────────
     8. LANDING — click bounce
     ───────────────────────────────────────────────────────────────── */
  function initLandingGsap() {
    var wrap = document.getElementById("reserve");
    var img = document.getElementById("landing-product-img");
    if (!wrap || !img) return;

    // Ensure this canvas never keeps residual rotation styles.
    gsap.set(img, { rotation: 0, clearProps: "rotate" });

    wrap.addEventListener("click", function () {
      gsap.fromTo(
        img,
        { scale: 1 },
        {
          scale: 1.05,
          duration: 0.14,
          yoyo: true,
          repeat: 3,
          ease: "power2.inOut",
        }
      );
    });

    gsap.to(img, {
      y: "+=7",
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }

  /* ─────────────────────────────────────────────────────────────────
     9. STORY — pinned scroll timeline
     ───────────────────────────────────────────────────────────────── */
  function initStoryGsap() {
    var storyImg = document.getElementById("story-product-img");
    var steps = gsap.utils.toArray(".story-step");
    var pinEl = document.querySelector(".story-scroll__pin");
    if (!storyImg || !steps.length || !pinEl) return;

    gsap.set(steps, { opacity: 0.2, y: 24 });

    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: pinEl,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        start: "top top",
        end: "+=2200",
        scrub: 3,
        invalidateOnRefresh: true,
        onToggle: function (self) {
          pinEl.style.zIndex = self.isActive ? "40" : "";
        },
      },
    });

    tl.to(
      storyImg,
      { rotation: 15, x: 20, scale: 1.04, ease: "none" },
      0
    );

    steps.forEach(function (step, i) {
      var start = i / steps.length;
      var end = (i + 1) / steps.length;
      tl.to(
        step,
        {
          opacity: 1,
          y: 0,
          duration: 0.15,
          ease: "power3.out",
        },
        start * 0.85
      );
      if (i < steps.length - 1) {
        tl.to(
          step,
          {
            opacity: 0.3,
            duration: 0.1,
          },
          end * 0.85
        );
      }
    });
  }

  /* ─────────────────────────────────────────────────────────────────
     10. SCROLL REVEAL — IntersectionObserver for .reveal elements
     ───────────────────────────────────────────────────────────────── */
  function initScrollReveals() {
    var reveals = document.querySelectorAll(".reveal");
    if (!reveals.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ─────────────────────────────────────────────────────────────────
     11. HEADER — shrink on scroll
     ───────────────────────────────────────────────────────────────── */
  function initHeaderScroll() {
    var header = document.getElementById("site-header");
    if (!header) return;

    var scrollThreshold = 60;
    var ticking = false;

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(function () {
          if (window.scrollY > scrollThreshold) {
            header.classList.add("is-scrolled");
          } else {
            header.classList.remove("is-scrolled");
          }
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ─────────────────────────────────────────────────────────────────
     12. MOBILE MENU
     ───────────────────────────────────────────────────────────────── */
  function initMobileMenu() {
    var hamburger = document.getElementById("hamburger");
    var navLinks = document.getElementById("nav-links");
    var overlay = document.getElementById("nav-overlay");
    if (!hamburger || !navLinks) return;

    function toggleMenu() {
      var isOpen = hamburger.classList.toggle("is-open");
      navLinks.classList.toggle("is-open", isOpen);
      if (overlay) overlay.classList.toggle("is-visible", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    }

    function closeMenu() {
      hamburger.classList.remove("is-open");
      navLinks.classList.remove("is-open");
      if (overlay) overlay.classList.remove("is-visible");
      document.body.style.overflow = "";
    }

    hamburger.addEventListener("click", toggleMenu);
    if (overlay) overlay.addEventListener("click", closeMenu);

    // Close on nav link click
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Close on Escape
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ─────────────────────────────────────────────────────────────────
     13. SMOOTH SCROLL for anchor links
     ───────────────────────────────────────────────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        var target = document.querySelector(link.getAttribute("href"));
        if (target) {
          e.preventDefault();
          var offset = 80; // header height
          var top =
            target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: top, behavior: "smooth" });
        }
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────────
     BOOT SEQUENCE
     ───────────────────────────────────────────────────────────────── */
  function initAllThree() {
    if (typeof THREE !== "undefined") {
      initHeroThree();
      initAmbient3D();
    }
    initParticles2D();
    initSteamCanvas();
  }

  function initAllGsap() {
    initHomeSlider();
    initInteractiveGsap();
    initCarouselGsap();
    initLandingGsap();
    initStoryGsap();
  }

  function initUI() {
    initScrollReveals();
    initHeaderScroll();
    initMobileMenu();
    initSmoothScroll();
  }

  function boot() {
    if (typeof gsap === "undefined") {
      console.error("GSAP failed to load.");
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    initAllThree();
    initAllGsap();
    initUI();
    ScrollTrigger.refresh();
  }

  var chain = Promise.resolve();
  if (typeof preloadAllPngs === "function") {
    chain = chain.then(function () {
      return preloadAllPngs();
    });
  }
  chain = chain.then(function () {
    if (
      window.pngToCanvas &&
      typeof window.pngToCanvas.initAll === "function"
    ) {
      return window.pngToCanvas.initAll();
    }
    return Promise.resolve();
  });

  chain.catch(function () {}).then(function () {
    boot();
  });
})();

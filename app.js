(function () {
  "use strict";

  const WHATSAPP_NUMBER = "918680050111";
  const EMAIL_ADDRESS = "umasoundararajan0@gmail.com";
  const FALLBACK_LOGO_URI = "data:image/jpeg;base64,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";

  // Fallback for logo images if assets/ subfolder was omitted during manual GitHub upload
  const applyLogoFallback = () => {
    document.querySelectorAll('img[src*="nammaweb-logo"]').forEach((img) => {
      const swapToFallback = () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "1";
        img.src = FALLBACK_LOGO_URI;
      };
      img.addEventListener("error", swapToFallback);
      if (img.complete && img.naturalWidth === 0) {
        swapToFallback();
      }
    });
  };
  applyLogoFallback();
  window.addEventListener("load", applyLogoFallback);

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Real-Time Three.js 3D Hero Scene (gracefully degrades if offline)
  const canvas = document.getElementById("hero3dCanvas");
  const stage = document.getElementById("hero3dStage");

  if (canvas && stage && typeof window.THREE !== "undefined") {
    try {
      const THREE = window.THREE;
      const scene = new THREE.Scene();

      const width = stage.clientWidth || 480;
      const height = stage.clientHeight || 450;
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0.2, 6.2);

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);

      // Studio Lighting
      const ambient = new THREE.AmbientLight(0xffffff, 0.9);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xff8c42, 2.2);
      keyLight.position.set(4, 5, 5);
      scene.add(keyLight);

      const rimLight = new THREE.PointLight(0x8b5cf6, 2.6, 20);
      rimLight.position.set(-4, -2, 3);
      scene.add(rimLight);

      // Central 3D Group (Studio Geometric Core + Orbiting Rings & Nodes)
      const studioGroup = new THREE.Group();
      scene.add(studioGroup);

      const coreGeo = new THREE.IcosahedronGeometry(1.45, 0);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x4c1d95,
        metalness: 0.45,
        roughness: 0.25,
        flatShading: true
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      studioGroup.add(coreMesh);

      // Glowing Wireframe Shell
      const wireGeo = new THREE.IcosahedronGeometry(1.75, 1);
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xff7426,
        wireframe: true,
        transparent: true,
        opacity: 0.42
      });
      const wireMesh = new THREE.Mesh(wireGeo, wireMat);
      studioGroup.add(wireMesh);

      // Orbiting Torus Ring
      const ringGeo = new THREE.TorusGeometry(2.35, 0.045, 16, 80);
      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xff9a52,
        emissive: 0xff6b1a,
        emissiveIntensity: 0.45,
        metalness: 0.6,
        roughness: 0.2
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 3;
      ringMesh.rotation.y = Math.PI / 6;
      studioGroup.add(ringMesh);

      // Floating Particle Field
      const particleCount = 90;
      const positions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 9.5;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xffb380,
        size: 0.06,
        transparent: true,
        opacity: 0.75
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      // Interactive Pointer Rotation
      let targetRotX = 0.25;
      let targetRotY = 0.3;
      let isDragging = false;
      let prevX = 0;
      let prevY = 0;

      stage.addEventListener("pointerdown", (e) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
      });

      window.addEventListener("pointerup", () => {
        isDragging = false;
      });

      stage.addEventListener("pointermove", (e) => {
        const rect = stage.getBoundingClientRect();
        if (isDragging) {
          const dx = e.clientX - prevX;
          const dy = e.clientY - prevY;
          targetRotY += dx * 0.01;
          targetRotX += dy * 0.01;
          prevX = e.clientX;
          prevY = e.clientY;
        } else {
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          targetRotY = nx * 1.1;
          targetRotX = ny * 0.8;
        }
      });

      const handleResize = () => {
        const w = stage.clientWidth || 480;
        const h = stage.clientHeight || 450;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      };
      window.addEventListener("resize", handleResize);

      const clock = new THREE.Clock();
      const animate = () => {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        coreMesh.rotation.y += 0.004;
        wireMesh.rotation.y -= 0.003;
        wireMesh.rotation.x += 0.002;
        ringMesh.rotation.z += 0.005;
        particles.rotation.y = t * 0.04;

        studioGroup.rotation.y += (targetRotY - studioGroup.rotation.y) * 0.05;
        studioGroup.rotation.x += (targetRotX - studioGroup.rotation.x) * 0.05;

        renderer.render(scene, camera);
      };
      animate();
    } catch (_err) {
      // Fallback silently to CSS glass stage if WebGL context is unavailable
    }
  }

  // 3. Interactive 3D Card Tilt (desktop pointers, respects reduced motion)
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  if (!prefersReducedMotion && finePointer) {
    document.querySelectorAll("[data-tilt]").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-y * 7).toFixed(2);
        const rotateY = (x * 7).toFixed(2);
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // 4. Portfolio Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      workCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const show = selected === "all" || cat === selected;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  // 5. Industry Solutions Interactive Tabs
  const industryData = {
    restaurants: {
      badge: "Restaurants, Cloud Kitchens & Cafes",
      title: "Turn Food Lovers Into Direct WhatsApp Orders",
      desc: "Stop paying heavy aggregator commissions on repeat local orders. Showcase your signature dishes, combo deals, Google Map directions, and instant table/takeaway booking.",
      bullets: [
        "Categorized digital menu with prices & photos",
        "One-tap WhatsApp table booking & food orders",
        "Google Maps pin & opening hours"
      ],
      ctaText: "Build My Restaurant Page",
      waMsg: "Hi Uma, I run a restaurant/cafe and want a website or seller page.",
      stat1Val: "Starting at Rs. 2,999/-",
      stat1Sub: "Live in 7–10 Days",
      stat2Val: "0% Commission",
      stat2Sub: "Direct WhatsApp Orders"
    },
    spas: {
      badge: "Spas, Salons & Wellness Studios",
      title: "Fill Appointment Slots With Easy WhatsApp Booking",
      desc: "Give your salon or wellness studio a calm, high-trust online presence where clients browse treatments, view pricing, and book appointments in seconds.",
      bullets: [
        "Service & package menu with clear pricing",
        "Instant WhatsApp appointment booking button",
        "Google Maps location & client trust highlights"
      ],
      ctaText: "Build My Spa / Salon App",
      waMsg: "Hi Uma, I run a spa/salon and want a booking website or custom app.",
      stat1Val: "Rs. 4,999/- Pro App",
      stat1Sub: "Custom Brand Design",
      stat2Val: "Save 80%+",
      stat2Sub: "vs Typical Agency Rates"
    },
    shops: {
      badge: "Boutiques, Retail Shops & Local Sellers",
      title: "Showcase Your Catalog & Sell Directly on WhatsApp",
      desc: "Turn Instagram and Facebook viewers into paying customers with a dedicated mobile-friendly seller page featuring product cards, prices, and Razorpay or WhatsApp checkout.",
      bullets: [
        "Product showcase with categories & pricing",
        "WhatsApp Order button pre-filled with product name",
        "Optional Razorpay payment link integration"
      ],
      ctaText: "Launch My Storefront",
      waMsg: "Hi Uma, I have a boutique/shop and want a seller page or online store.",
      stat1Val: "Mobile-First UI",
      stat1Sub: "Works on Every Phone",
      stat2Val: "No Hidden Fees",
      stat2Sub: "Support Included"
    },
    schools: {
      badge: "Schools, Tuition Centers & Parents",
      title: "Offline-Friendly Learning Apps & Activity E-Books",
      desc: "Ready-to-use interactive apps (Class 2–4, Phonics Star, Speak English Easy, Little Learners) plus custom school apps that work even while travelling without internet.",
      bullets: [
        "Free trial preview + instant unlock code model",
        "Works offline as an installable PWA on phones & tablets",
        "Custom school branding available on request"
      ],
      ctaText: "Explore School & Kids Apps",
      waMsg: "Hi Uma, I am interested in your kids learning apps / custom school app.",
      stat1Val: "From ₹99 – ₹299",
      stat1Sub: "Ready Digital Apps & Books",
      stat2Val: "Offline Ready",
      stat2Sub: "Travel-Friendly PWAs"
    }
  };

  const indTabs = document.querySelectorAll(".ind-tab");
  const indPanel = document.getElementById("industryPanel");

  if (indTabs.length && indPanel) {
    indTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-industry");
        const data = industryData[key];
        if (!data) return;

        indTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");

        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(data.waMsg)}`;
        indPanel.innerHTML = `
          <div class="ind-card">
            <div class="ind-info">
              <span class="ind-badge">${data.badge}</span>
              <h3>${data.title}</h3>
              <p>${data.desc}</p>
              <ul>
                ${data.bullets.map((item) => `<li>&#10004; ${item}</li>`).join("")}
              </ul>
              <a class="btn btn-whatsapp" href="${waUrl}" target="_blank" rel="noopener">${data.ctaText}</a>
            </div>
            <div class="ind-visual">
              <div class="mini-stat">
                <strong>${data.stat1Val}</strong>
                <span>${data.stat1Sub}</span>
              </div>
              <div class="mini-stat">
                <strong>${data.stat2Val}</strong>
                <span>${data.stat2Sub}</span>
              </div>
            </div>
          </div>
        `;
      });
    });
  }

  // 6. WhatsApp & Email Quote Builder
  const quoteForm = document.getElementById("quoteForm");
  const emailQuoteBtn = document.getElementById("emailQuoteBtn");

  const buildInquiryText = () => {
    const name = (document.getElementById("custName")?.value || "").trim() || "Customer";
    const biz = (document.getElementById("bizName")?.value || "").trim();
    const need = (document.getElementById("needSelect")?.value || "").trim();
    const notes = (document.getElementById("custNotes")?.value || "").trim();

    let msg = `Hi Uma (NammaWeb Studio),\nMy name is ${name}.`;
    if (biz) msg += `\nBusiness / School: ${biz}`;
    msg += `\nInterested in: ${need}`;
    if (notes) msg += `\nDetails: ${notes}`;
    return msg;
  };

  if (quoteForm) {
    quoteForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = buildInquiryText();
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, "_blank", "noopener");
    });
  }

  if (emailQuoteBtn) {
    emailQuoteBtn.addEventListener("click", () => {
      const need = (document.getElementById("needSelect")?.value || "NammaWeb Studio Inquiry").trim();
      const text = buildInquiryText();
      const mailUrl = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("NammaWeb Studio Inquiry: " + need)}&body=${encodeURIComponent(text)}`;
      window.location.href = mailUrl;
    });
  }
})();

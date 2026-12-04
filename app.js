(function () {
  "use strict";

  const WHATSAPP_NUMBER = "918680050111";
  const EMAIL_ADDRESS = "umasoundararajan0@gmail.com";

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

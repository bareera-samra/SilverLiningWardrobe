document.addEventListener("DOMContentLoaded", () => {
      // Mobile Navigation Menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");

      const isOpen = navLinks.classList.contains("active");

      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });
  }
  // Home: image slider
  const slides = [...document.querySelectorAll(".hero-visual > img")];
  const dotsBox = document.getElementById("sliderDots");
  if (slides.length && dotsBox) {
    let current = 0;
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Show slide ${i + 1}`);
      dot.addEventListener("click", () => showSlide(i));
      dotsBox.appendChild(dot);
    });
    const dots = [...dotsBox.children];
    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
      dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
    }
    document.getElementById("prevSlide")?.addEventListener("click", () => showSlide(current - 1));
    document.getElementById("nextSlide")?.addEventListener("click", () => showSlide(current + 1));
    showSlide(0);
    window.setInterval(() => showSlide(current + 1), 5000);
  }

  // Lookbook: category filters and accessible lightbox
  const galleryItems = [...document.querySelectorAll(".lookbook-item")];
  const filterButtons = [...document.querySelectorAll(".filter-btn")];
  filterButtons.forEach(button => button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    galleryItems.forEach(item => {
      item.classList.toggle("hidden", filter !== "all" && item.dataset.category !== filter);
    });
  }));
  const modal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");
  if (modal && modalImage && galleryItems.length) {
    let activeImage = 0;
    const visibleItems = () => galleryItems.filter(item => !item.classList.contains("hidden"));
    function openImage(index) {
      const items = visibleItems();
      if (!items.length) return;
      activeImage = (index + items.length) % items.length;
      const image = items[activeImage].querySelector("img");
      modalImage.src = image.src;
      modalImage.alt = image.alt;
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function closeImage() {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    }
    galleryItems.forEach(item => {
      const open = () => openImage(visibleItems().indexOf(item));
      item.addEventListener("click", open);
      item.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); }
      });
    });
    document.getElementById("modalClose")?.addEventListener("click", closeImage);
    document.getElementById("modalPrev")?.addEventListener("click", () => openImage(activeImage - 1));
    document.getElementById("modalNext")?.addEventListener("click", () => openImage(activeImage + 1));
    modal.addEventListener("click", event => { if (event.target === modal) closeImage(); });
    document.addEventListener("keydown", event => {
      if (!modal.classList.contains("open")) return;
      if (event.key === "Escape") closeImage();
      if (event.key === "ArrowLeft") openImage(activeImage - 1);
      if (event.key === "ArrowRight") openImage(activeImage + 1);
    });
  }

  // New Arrivals & Sale: countdown to the demo end date
  const countdown = document.getElementById("countdown");
  if (countdown) {
    const endDate = new Date(countdown.dataset.end).getTime();
    const message = document.getElementById("saleMessage");
    function updateCountdown() {
      const remaining = endDate - Date.now();
      if (remaining <= 0) {
        ["days", "hours", "minutes", "seconds"].forEach(id => document.getElementById(id).textContent = "00");
        if (message) message.textContent = "This demo offer has ended.";
        return;
      }
      const units = {
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining % 86400000) / 3600000),
        minutes: Math.floor((remaining % 3600000) / 60000),
        seconds: Math.floor((remaining % 60000) / 1000)
      };
      Object.entries(units).forEach(([id, value]) => {
        document.getElementById(id).textContent = String(value).padStart(2, "0");
      });
    }
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  // Size Guide: fit finder (sample size chart)
  const fitForm = document.getElementById("fitFinder");
  if (fitForm) {
    const sizeRanges = [
      {size:"XS", bust:[32,33], waist:[25,26], hips:[35,36]},
      {size:"S", bust:[34,35], waist:[27,28], hips:[37,38]},
      {size:"M", bust:[36,37], waist:[29,30], hips:[39,40]},
      {size:"L", bust:[38,40], waist:[31,33], hips:[41,43]},
      {size:"XL", bust:[41,43], waist:[34,36], hips:[44,46]}
    ];
    fitForm.addEventListener("submit", event => {
      event.preventDefault();
      const measurements = {
        bust: Number(document.getElementById("bust").value),
        waist: Number(document.getElementById("waist").value),
        hips: Number(document.getElementById("hips").value)
      };
      const result = document.getElementById("fitResult");
      if (Object.values(measurements).some(value => !Number.isFinite(value) || value <= 0)) {
        result.innerHTML = "<strong>Please enter all three measurements.</strong>";
        result.classList.add("show");
        return;
      }
      let best = null;
      let bestScore = Infinity;
      sizeRanges.forEach(row => {
        let score = 0;
        Object.keys(measurements).forEach(key => {
          const [min, max] = row[key];
          const value = measurements[key];
          if (value < min) score += min - value;
          else if (value > max) score += value - max;
        });
        if (score < bestScore) { bestScore = score; best = row; }
      });
      result.innerHTML = `<strong>Suggested size: ${best.size}</strong><p>${bestScore === 0 ? "Your measurements fall within this sample size range." : "This is the closest match in our sample chart. If you are between sizes, consider the garment fit and preferred ease."}</p>`;
      result.classList.add("show");
    });
  }

  // Shared: smooth scroll and back-to-top button
  const backTop = document.querySelector(".back-top");
  if (backTop) {
    window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 350));
    backTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
  }
});

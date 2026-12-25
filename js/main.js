
// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}

/* =========================================
   HOME PAGE IMAGE AND VIDEO SLIDER
========================================= */

const slides = document.querySelectorAll(".home-slider .slide");
const dots = document.querySelectorAll(".slider-dots .dot");

const nextButton = document.getElementById("nextSlide");
const previousButton = document.getElementById("prevSlide");

let currentSlide = 0;
let sliderTimer;


/* Show the selected slide */
function showSlide(index) {

    if (slides.length === 0) return;

    // Remove active class from all slides and dots
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    // Keep the index within the available slides
    currentSlide = (index + slides.length) % slides.length;

    // Activate the selected slide and its dot
    slides[currentSlide].classList.add("active");

    if (dots[currentSlide]) {
        dots[currentSlide].classList.add("active");
    }
}


/* Move to the next slide */
function nextSlide() {
    showSlide(currentSlide + 1);
}


/* Move to the previous slide */
function previousSlide() {
    showSlide(currentSlide - 1);
}


/* Automatically change slides */
function startSlider() {

    clearInterval(sliderTimer);

    if (slides.length > 1) {
        sliderTimer = setInterval(nextSlide, 6000);
    }
}


/* Arrow button events */
if (nextButton) {
    nextButton.addEventListener("click", function () {
        nextSlide();
        startSlider();
    });
}

if (previousButton) {
    previousButton.addEventListener("click", function () {
        previousSlide();
        startSlider();
    });
}


/* Dot button events */
dots.forEach((dot, index) => {
    dot.addEventListener("click", function () {
        showSlide(index);
        startSlider();
    });
});


/* Start slider when the page loads */
if (slides.length > 0) {
    showSlide(0);
    startSlider();
}



/* =========================================
   1. TYPING ANIMATION
========================================= */

const roles = [
    "AI/ML Enthusiast",
    "Python Developer",
    "Data Science Student",
    "Full Stack Developer"
];

const typingText = document.getElementById("typing-text");

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent =
        currentRole.substring(0, characterIndex);

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && characterIndex === currentRole.length) {
        speed = 1500;
        isDeleting = true;
    }

    else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

if (typingText) {
    typeEffect();
}


/* =========================================
   2. PRELOADER ANIMATION
========================================= */

window.addEventListener("load", function () {

    const preloader = document.getElementById("preloader");

    if (preloader) {

        setTimeout(function () {
            preloader.classList.add("hide");
        }, 500);

    }

});


/* =========================================
   3. SCROLL REVEAL ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-content, .about-card, " +
        ".interests-section, .skill-card, .project-card, " +
        ".experience-card, .achievement-card, .contact-content"
    );

    // Check browser support
    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("active");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        revealElements.forEach(function (element) {

            // Apply hidden animation before observing
            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        // Show content if IntersectionObserver is unsupported
        revealElements.forEach(function (element) {
            element.classList.add("active");
        });

    }

});


/* =========================================
   4. BACK TO TOP BUTTON
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const backToTop = document.getElementById("backToTop");

    if (!backToTop) return;

    // Show or hide button while scrolling
    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    });

    // Smooth scroll to top
    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});

/* =====================================
   PURPLE PARTICLE ANIMATION
===================================== */


/* =====================================
   INTERACTIVE PURPLE PARTICLE UNIVERSE
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("particles-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    let particles = [];
    let mouse = { x: -1000, y: -1000, active: false };

    const particleColor = "168, 85, 247";
    const particleCount = Math.min(
        100,
        Math.max(35, Math.floor(window.innerWidth / 15))
    );

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;

        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();
    }

    function createParticles() {
        particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * 2 + 0.8,
                speedX: (Math.random() - 0.5) * 0.6,
                speedY: (Math.random() - 0.5) * 0.6,
                originalSpeedX: 0,
                originalSpeedY: 0
            });

            const p = particles[i];
            p.originalSpeedX = p.speedX;
            p.originalSpeedY = p.speedY;
        }
    }

    // Track mouse movement
    window.addEventListener("mousemove", function (event) {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
        mouse.active = true;
    });

    window.addEventListener("mouseleave", function () {
        mouse.active = false;
    });

    // Touch support
    window.addEventListener("touchmove", function (event) {
        if (event.touches.length > 0) {
            mouse.x = event.touches[0].clientX;
            mouse.y = event.touches[0].clientY;
            mouse.active = true;
        }
    }, { passive: true });

    window.addEventListener("touchend", function () {
        mouse.active = false;
    });

    function animateParticles() {

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        // Mouse energy field
        if (mouse.active) {
            const glow = ctx.createRadialGradient(
                mouse.x, mouse.y, 0,
                mouse.x, mouse.y, 170
            );

            glow.addColorStop(0, "rgba(168, 85, 247, 0.12)");
            glow.addColorStop(1, "rgba(168, 85, 247, 0)");

            ctx.fillStyle = glow;
            ctx.fillRect(
                mouse.x - 170,
                mouse.y - 170,
                340,
                340
            );
        }

        particles.forEach((particle, index) => {

            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Mouse repulsion
            if (mouse.active) {
                const dx = particle.x - mouse.x;
                const dy = particle.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150 && distance > 0) {
                    const force = (150 - distance) / 150;

                    particle.x += (dx / distance) * force * 4;
                    particle.y += (dy / distance) * force * 4;
                }
            }

            // Return to natural movement
            particle.speedX +=
                (particle.originalSpeedX - particle.speedX) * 0.02;

            particle.speedY +=
                (particle.originalSpeedY - particle.speedY) * 0.02;

            // Screen boundaries
            if (particle.x < 0) particle.x = window.innerWidth;
            if (particle.x > window.innerWidth) particle.x = 0;

            if (particle.y < 0) particle.y = window.innerHeight;
            if (particle.y > window.innerHeight) particle.y = 0;

            // Draw glowing particles
            ctx.beginPath();
            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(${particleColor}, 0.85)`;
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#A855F7";
            ctx.fill();
            ctx.shadowBlur = 0;

            // Connect nearby particles
            for (let j = index + 1; j < particles.length; j++) {

                const other = particles[j];

                const dx = particle.x - other.x;
                const dy = particle.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 125) {
                    const opacity = (1 - distance / 125) * 0.25;

                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(other.x, other.y);

                    ctx.strokeStyle =
                        `rgba(${particleColor}, ${opacity})`;

                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }

            // Connect particles to mouse
            if (mouse.active) {
                const dx = particle.x - mouse.x;
                const dy = particle.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 170) {
                    const opacity = (1 - distance / 170) * 0.65;

                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(mouse.x, mouse.y);

                    ctx.strokeStyle =
                        `rgba(192, 132, 252, ${opacity})`;

                    ctx.lineWidth = 1.2;
                    ctx.stroke();
                }
            }
        });

        requestAnimationFrame(animateParticles);
    }

    resizeCanvas();
    animateParticles();

    window.addEventListener("resize", resizeCanvas);

});

// INTERACTIVE 3D PROFILE TILT
const heroImage = document.querySelector(".hero-image");
const profileFrame = document.querySelector(".image-frame");

if (heroImage && profileFrame) {
    heroImage.addEventListener("mousemove", (event) => {
        const rect = heroImage.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 22;
        const rotateX = (0.5 - y) * 22;

        profileFrame.style.animation = "none";
        profileFrame.style.transform =
            `translateY(-5px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
    });

    heroImage.addEventListener("mouseleave", () => {
        profileFrame.style.transform = "";
        profileFrame.style.animation = "";
    });
}

/* INTERACTIVE 3D TECHNOLOGY SPHERE */

const sphereContainer = document.querySelector(".hero-image");
const techSphere = document.querySelector(".tech-sphere");

if (sphereContainer && techSphere) {

    sphereContainer.addEventListener("mousemove", (event) => {

        const rect = sphereContainer.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 30;
        const rotateX = (0.5 - y) * 30;

        techSphere.style.setProperty(
            "--sphere-rotate-x",
            `${rotateX}deg`
        );

        techSphere.style.setProperty(
            "--sphere-rotate-y",
            `${rotateY}deg`
        );

    });

    sphereContainer.addEventListener("mouseleave", () => {

        techSphere.style.setProperty("--sphere-rotate-x", "0deg");
        techSphere.style.setProperty("--sphere-rotate-y", "0deg");

    });

}


/* MOBILE HAMBURGER MENU FUNCTIONALITY */

document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.getElementById("mobileMenuToggle");
    const navLinks = document.querySelector(".nav-links");

    if (!menuButton || !navLinks) return;

    menuButton.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("active");

        menuButton.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

        menuButton.setAttribute("aria-expanded", isOpen);
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");

        });

    });

});

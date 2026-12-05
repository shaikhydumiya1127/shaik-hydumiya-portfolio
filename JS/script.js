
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

document.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("particles-canvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    // Respect reduced motion preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    let particles = [];
    let animationFrame;

    const particleColor = "168, 85, 247";

    // Set canvas dimensions
    function resizeCanvas() {

        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        createParticles();
    }

    // Create particles
    function createParticles() {

        particles = [];

        const count = Math.min(
            90,
            Math.max(30, Math.floor(window.innerWidth / 18))
        );

        for (let i = 0; i < count; i++) {

            particles.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5
            });

        }
    }

    // Draw particles and connecting lines
    function animateParticles() {

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        particles.forEach((particle, index) => {

            particle.x += particle.speedX;
            particle.y += particle.speedY;

            // Wrap particles around screen edges
            if (particle.x < 0) particle.x = window.innerWidth;
            if (particle.x > window.innerWidth) particle.x = 0;

            if (particle.y < 0) particle.y = window.innerHeight;
            if (particle.y > window.innerHeight) particle.y = 0;

            // Draw glowing particle
            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(${particleColor}, 0.8)`;
            ctx.shadowBlur = 12;
            ctx.shadowColor = "#A855F7";
            ctx.fill();

            ctx.shadowBlur = 0;

            // Connect nearby particles
            for (let j = index + 1; j < particles.length; j++) {

                const other = particles[j];

                const dx = particle.x - other.x;
                const dy = particle.y - other.y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {

                    const opacity = 1 - distance / 120;

                    ctx.beginPath();

                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(other.x, other.y);

                    ctx.strokeStyle =
                        `rgba(${particleColor}, ${opacity * 0.2})`;

                    ctx.lineWidth = 1;
                    ctx.stroke();

                }
            }

        });

        animationFrame = requestAnimationFrame(animateParticles);
    }

    // Start animation
    resizeCanvas();
    animateParticles();

    // Update canvas when screen size changes
    window.addEventListener("resize", resizeCanvas);

});

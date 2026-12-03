
// Texts for typing animation
const roles = [
    "Full Stack Developer",
    "Python Developer",
    "AI/ML Enthusiast"
];

// Get the HTML element
const typingText = document.getElementById("typing-text");

// Animation variables
let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

// Typing animation function
function typeEffect() {

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent =
        currentRole.substring(0, characterIndex);

    let speed = isDeleting ? 50 : 100;

    // When typing is complete
    if (!isDeleting && characterIndex === currentRole.length) {
        speed = 1500;
        isDeleting = true;
    }

    // When deleting is complete
    else if (isDeleting && characterIndex === 0) {
        isDeleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

// Start animation
typeEffect();

// =================================
// EMAILJS CONTACT FORM
// =================================

// Initialize EmailJS

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contact-form");
    const sendBtn = document.getElementById("send-btn");
    const formStatus = document.getElementById("form-status");

    // Check EmailJS library
    if (typeof emailjs === "undefined") {
        formStatus.textContent = "Email service failed to load. Please refresh.";
        formStatus.style.color = "#f87171";
        console.error("EmailJS library not loaded.");
        return;
    }

    // Initialize EmailJS
    emailjs.init({
        publicKey: "QgmP3lsU0V-hHuv4n"
    });

    // Submit contact form
    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        sendBtn.disabled = true;
        sendBtn.textContent = "Sending...";
        formStatus.textContent = "Sending your message...";
        formStatus.style.color = "#C084FC";

        emailjs.sendForm(
            "service_9aig5d1",
            "template_jvdc2gc",
            contactForm
        )

        .then(function () {

            formStatus.textContent =
                "Message sent successfully! Thank you for contacting me.";

            formStatus.style.color = "#4ade80";

            contactForm.reset();

        })

        .catch(function (error) {

            console.error("EmailJS Error:", error);

            formStatus.textContent =
                "Unable to send message. Please check the EmailJS settings.";

            formStatus.style.color = "#f87171";

        })

        .finally(function () {

            sendBtn.disabled = false;
            sendBtn.textContent = "Send Message";

        });

    });

});


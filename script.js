
// =========================
// 1. COURSE BUTTONS
// =========================

const courseButtons = document.querySelectorAll(".course-btn");

const courseMessage = document.querySelector("#course-message");

courseButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const courseName = button.dataset.course;

        courseMessage.textContent =
            "You selected: " + courseName;

    });

});


// =========================
// 2. CONTACT FORM
// =========================

const contactForm = document.querySelector("#contact-form");

const formMessage = document.querySelector("#form-message");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const studentName = document.querySelector("#name").value;

    formMessage.textContent =
        "Thank you, " + studentName +
        "! Your message has been received.";

    contactForm.reset();

});

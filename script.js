
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        document.getElementById("form-response").textContent =
            "Thank you! Your message has been submitted successfully.";

        contactForm.reset();
        
    });
}

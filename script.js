// Mobile menu toggle
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.toggle("active");
}

// Contact form validation
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;

    if (name === "" || phone === "" || service === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill all fields.";
        return;
    }

   if (!/^[0-9]{10}$/.test(phone)) {
    formMessage.style.color = "red";
    formMessage.textContent = "Please enter a valid 10-digit phone number.";
    return;
    }

    formMessage.style.color = "green";
    formMessage.textContent = "Thank you! Your request has been submitted successfully.";

    contactForm.reset();
});
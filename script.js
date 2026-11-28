// CONTACT FORM FUNCTIONALITY

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = contactForm.querySelector('input[type="text"]').value;

  alert("Thank you, " + name + "! Your message form has been submitted.");

  contactForm.reset();
});

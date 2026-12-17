const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formSuccess.style.display = "none";

    let isValid = true;

    if (fullName.length < 2) {
      nameError.textContent = "Iltimos, ismingizni kiriting.";
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      emailError.textContent = "Iltimos, to'g'ri email manzil kiriting.";
      isValid = false;
    }

    if (message.length < 5) {
      messageError.textContent = "Xabar kamida 5 ta belgidan iborat bo'lsin.";
      isValid = false;
    }

    if (!isValid) return;

    formSuccess.textContent = "Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.";
    formSuccess.style.display = "block";
    contactForm.reset();

    if (typeof window.showToast === "function") {
      window.showToast("Xabaringiz yuborildi!");
    }
  });
}

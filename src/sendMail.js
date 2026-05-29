const contactForm = document.getElementById("contactForm");
const sendButton = document.getElementById("send-btn");
const senderName = document.getElementById("senderName");
const senderEmail = document.getElementById("senderEmail");
const messageInput = document.getElementById("message");
const whatsappNumber = "919597690303";

const getFormData = () => ({
  name: senderName.value,
  email: senderEmail.value,
  message: messageInput.value,
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  sendButton.disabled = true;

  const { name, email, message } = getFormData();
  const whatsappMessage = [
    "Hi Kavin, I saw your portfolio and would like to connect.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Message: ${message}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const whatsappWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  if (!whatsappWindow) {
    window.location.href = whatsappUrl;
  }

  contactForm.reset();
  sendButton.disabled = false;
});

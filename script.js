const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  statusEl.textContent = `Thanks, ${name}! Your message has been recorded locally.`;
  form.reset();
});
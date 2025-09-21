// Smooth scrolling for nav links
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 50,
        behavior: "smooth"
      });
    }
  });
});

// Dynamic year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Contact Form generation and submission handling
const contactSection = document.getElementById("contact");
const form = document.createElement("form");

form.innerHTML = `
  <input type="text" id="name" placeholder="Enter your name" required>
  <input type="email" id="email" placeholder="Enter your email" required>
  <textarea id="message" placeholder="Enter your message" required></textarea>
  <button type="submit">Send Message</button>
`;

contactSection.appendChild(form);

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  const detailsDiv = document.getElementById("contactDetails");
  detailsDiv.innerHTML = `
    <h3>Submitted Details:</h3>
    <p><b>Name:</b> ${name}</p>
    <p><b>Email:</b> ${email}</p>
    <p><b>Message:</b> ${message}</p>
  `;

  form.reset();
  alert("Thank you! Your message has been submitted.");
});
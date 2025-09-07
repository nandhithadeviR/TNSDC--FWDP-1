// Dark/Light Mode Toggle

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {

    themeToggle.textContent = "🌙 Dark Mode";

  } else {

    themeToggle.textContent = "☀️ Light Mode";

  }

});

// Smooth Scroll

document.querySelectorAll("nav a").forEach(link => {

  link.addEventListener("click", function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

  });

});

// Fade-in on Scroll

const sections = document.querySelectorAll("section");

const reveal = () => {

  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(sec => {

    const boxTop = sec.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {

      sec.classList.add("visible");

    }

  });

};

window.addEventListener("scroll", reveal);

reveal();

// Contact Form Validation

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (e) {

  e.preventDefault();

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const message = document.getElementById("message").value.trim();

  if (name && email && message) {

    formStatus.textContent = "✅ Message sent successfully!";

    formStatus.style.color = "green";

    contactForm.reset();

  } else {

    formStatus.textContent = "❌ Please fill in all fields.";

    formStatus.style.color = "red";

  }

});
document.addEventListener("DOMContentLoaded", function () {

  // Show welcome message only once when site starts
  if (!sessionStorage.getItem("visited")) {
    alert("Welcome to Navya Portfolio");
    sessionStorage.setItem("visited", "true");
  }

  const toggle = document.getElementById("modeToggle");
  const typingText = document.getElementById("typing");

  // Dark mode memory
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    if (toggle) {
      toggle.textContent = "Light Mode";
    }
  }

  // Dark mode toggle
  if (toggle) {
    toggle.addEventListener("click", function () {
      document.body.classList.toggle("dark");

      if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        toggle.textContent = "Light Mode";
      } else {
        localStorage.setItem("theme", "light");
        toggle.textContent = "Dark Mode";
      }
    });
  }

  // Typing animation
  const text = "Frontend Developer";
  let index = 0;

  function typeEffect() {
    if (typingText && index < text.length) {
      typingText.innerHTML += text.charAt(index);
      index++;
      setTimeout(typeEffect, 120);
    }
  }

  if (typingText) {
    typeEffect();
  }

});
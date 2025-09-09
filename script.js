// Show today's date at the bottom of resume
document.addEventListener("DOMContentLoaded", function () {
  const dateElement = document.getElementById("date");
  const today = new Date();
  dateElement.textContent = "last updated: " + today.toDateString();
});

// Print resume
function printResume() {
  window.print();
}

// Toggle dark mode
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
}
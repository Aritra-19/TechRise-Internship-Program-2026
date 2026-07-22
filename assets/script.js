console.log("script.js is connected!");

// Skills stored as a JS array instead of hardcoded HTML (Day 3 challenge)
const skills = [
  "Advanced MERN Stack Development (React, Node.js, Express.js, MongoDB)",
  "REST API Design, Authentication, and Backend Security",
  "Deployment, Git Collaboration, and CI/CD Best Practices",
];

const skillsList = document.querySelector("#skills-list");

// Render each skill using .map() -> array of <li> HTML strings
skillsList.innerHTML = skills
  .map((skill) => `<li>${skill}</li>`)
  .join("");

// Toggle a "favorite" class on the card when the button is clicked
const card = document.querySelector("#profile-card");
const favoriteBtn = document.querySelector("#favorite-btn");

favoriteBtn.addEventListener("click", () => {
  card.classList.toggle("favorited");

  const isFavorited = card.classList.contains("favorited");
  favoriteBtn.textContent = isFavorited
    ? "\u2764 Favorited!"
    : "\u2661 Favorite this Profile";

  console.log(
    isFavorited ? "Profile favorited!" : "Profile un-favorited."
  );
});

// Typing in the input updates the card's heading live
const nameInput = document.querySelector("#name-input");
const nameHeading = document.querySelector("#name");
const footerName = document.querySelector("#footer-name");

nameInput.addEventListener("input", (event) => {
  const newName = event.target.value.trim();
  const displayName = newName === "" ? "Aritra Bag" : newName;

  nameHeading.textContent = displayName;
  footerName.textContent = `Made with \u2764 by ${displayName}`;
});

// Feedback form: prevent the page reload and log the submission
const feedbackForm = document.querySelector("#feedback-form");

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const feedbackInput = document.querySelector("#feedback-input");
  console.log(`Feedback submitted: ${feedbackInput.value}`);

  feedbackInput.value = "";
  alert("Thanks for the feedback!");
});
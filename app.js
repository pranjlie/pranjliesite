const affirmations = [
  "You are doing better than you think.",
  "Soft does not mean weak.",
  "You deserve ease and joy.",
  "You are allowed to take up space."
];

const button = document.querySelector("button");
const text = document.getElementById("affirmationText");

button.addEventListener("click", () => {
  const random = Math.floor(Math.random() * affirmations.length);
  text.textContent = affirmations[random];
});

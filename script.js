let humanScore = 0;
let computerScore = 0;
let currentRoundNumber = 1;

// Write your code below:
function generateTarget() {
  const random = Math.floor(Math.random() * 10);
  return random;
}
function compareGuesses(humanGuess, computerGuess, target) {
  if (
    humanGuess < 0 ||
    humanGuess > 9 ||
    computerGuess < 0 ||
    computerGuess > 9
  ) {
    alert("Please enter a number between 0 and 9.");
    return false;
  }
  const humanDiff = Math.abs(target - humanGuess);
  const computerDiff = Math.abs(target - computerGuess);
  if (humanDiff < computerDiff) {
    return true;
  }
  if (humanDiff > computerDiff) {
    return false;
  }
  return true; // If both are equal, human wins
}
function updateScore(winner) {
  if (winner === "human") {
    humanScore++;
  } else if (winner === "computer") {
    computerScore++;
  }
}
function advanceRound() {
  currentRoundNumber++;
}
// toggles the color of the button
const toggleBtn = document.getElementById("toggleBtn");
const body = document.body;
toggleBtn.addEventListener("click", () => {
  if (body.style.backgroundColor === "black") {
    body.style.backgroundColor = "white";
    toggleBtn.style.backgroundColor = "#f0f0f0";
    toggleBtn.style.color = "#000";
    body.style.color = "#000";
    //change to black
  } else {
    body.style.backgroundColor = "black";
    toggleBtn.textContent;
    toggleBtn.style.backgroundColor = "#000";
    toggleBtn.style.color = "#f0f0f0";
    body.style.color = "#f0f0f0";
  }
});

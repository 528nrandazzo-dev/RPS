const characters = {
  "CA": {
    name: "CAPTAIN AMERICA",
    selection: "images/CA.png",
    battle: "images/CA_battle.png"
  },
  "Iron Man": {
    name: "IRON MAN",
    selection: "images/Iron_Man.png",
    battle: "images/Iron_Man_battle.png"
  },
  "Thanos": {
    name: "THANOS",
    selection: "images/Thanos.png",
    battle: "images/Thanos_battle.png"
  }
};

const selectionScreen = document.getElementById("selectionScreen");
const battleScreen = document.getElementById("battleScreen");
const battleArena = document.getElementById("battleArena");

const playerImg = document.getElementById("playerImg");
const computerImg = document.getElementById("computerImg");

const playerName = document.getElementById("playerName");
const computerName = document.getElementById("computerName");

const playerScoreDisplay = document.getElementById("playerScore");
const computerScoreDisplay = document.getElementById("computerScore");

const roundMessage = document.getElementById("roundMessage");
const impactText = document.getElementById("impactText");

const resultPopup = document.getElementById("resultPopup");
const popupTitle = document.getElementById("popupTitle");
const popupMessage = document.getElementById("popupMessage");
const popupButton = document.getElementById("popupButton");

const moveButtons = document.querySelectorAll(".move-button");
const characterButtons = document.querySelectorAll(".character-card");

let playerCharacter = null;
let computerCharacter = null;

let playerWins = 0;
let computerWins = 0;

let animationLocked = false;
let animationTimer = null;
let gameOver = false;

// PICK A CHARACTER

characterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const chosenCharacter = button.dataset.character;
    startBattle(chosenCharacter);
  });
});

// START A BATTLE

function startBattle(chosenCharacter) {
  if (gameOver) return;

  playerCharacter = chosenCharacter;

  const possibleOpponents = Object.keys(characters)
    .filter(name => name !== playerCharacter);

  computerCharacter =
    possibleOpponents[
      Math.floor(Math.random() * possibleOpponents.length)
    ];

  const player = characters[playerCharacter];
  const computer = characters[computerCharacter];

  playerImg.src = player.battle;
  computerImg.src = computer.battle;

  playerImg.alt = player.name;
  computerImg.alt = computer.name;

  playerName.textContent = player.name;
  computerName.textContent = computer.name;

  selectionScreen.classList.add("hidden");
  battleScreen.classList.remove("hidden");

  resultPopup.classList.add("hidden");

  roundMessage.textContent = "CHOOSE YOUR ATTACK";

  updateScore();
}

// PLAY ROCK PAPER SCISSORS

moveButtons.forEach(button => {
  button.addEventListener("click", () => {
    if (animationLocked || gameOver) return;

    const playerMove = button.dataset.move;

    playRound(playerMove);
  });
});

function playRound(playerMove) {
  animationLocked = true;
  setButtonsDisabled(true);

  const moves = ["rock", "paper", "scissors"];

  const computerMove =
    moves[Math.floor(Math.random() * moves.length)];

  let result = "tie";

  if (playerMove === computerMove) {
    result = "tie";
  } else if (
    (playerMove === "rock" && computerMove === "scissors") ||
    (playerMove === "paper" && computerMove === "rock") ||
    (playerMove === "scissors" && computerMove === "paper")
  ) {
    result = "player";
    playerWins++;
  } else {
    result = "computer";
    computerWins++;
  }

  updateScore();

  runBattleAnimation(result);

  animationTimer = setTimeout(() => {
    finishRound(result, playerMove, computerMove);
  }, 1200);
}

// ANIMATIONS


function runBattleAnimation(result) {
  battleArena.classList.remove(
    "battle-running",
    "attack-player",
    "attack-computer",
    "snap-scene"
  );

  impactText.classList.remove("show-impact");

  void battleArena.offsetWidth;

  battleArena.classList.add("battle-running");

  if (result === "player") {
    battleArena.classList.add("attack-player");
    showImpact("POW!");
  } else if (result === "computer") {
    battleArena.classList.add("attack-computer");
    showImpact("BAM!");
  } else {
    showImpact("CLASH!");
  }

  // Cosmic energy effect when Thanos is involved.
  if (
    playerCharacter === "Thanos" ||
    computerCharacter === "Thanos"
  ) {
    battleArena.classList.add("snap-scene");
  }
}


function showImpact(word) {
  impactText.textContent = word;

  void impactText.offsetWidth;

  impactText.classList.add("show-impact");
}

// FINISH THE ROUND

function finishRound(result, playerMove, computerMove) {
  clearTimeout(animationTimer);

  battleArena.classList.remove(
    "battle-running",
    "attack-player",
    "attack-computer",
    "snap-scene"
  );

  impactText.classList.remove("show-impact");

  animationLocked = false;
  setButtonsDisabled(false);

  let message = "";

  if (result === "player") {
    message =
      `${characters[playerCharacter].name} wins this round!`;
  } else if (result === "computer") {
    message =
      `${characters[computerCharacter].name} wins this round!`;
  } else {
    message = "It's a tie! Nobody gets a point.";
  }

  // CHECK FOR THE CHAMPION

  if (playerWins >= 3) {
    gameOver = true;

    showPopup(
      "VICTORY!",
      "You are the Battleworld Champion!",
      "PLAY AGAIN"
    );

    return;
  }

  if (computerWins >= 3) {
    gameOver = true;

    showPopup(
      "DEFEATED!",
      "Your opponent has conquered Battleworld.",
      "PLAY AGAIN"
    );

    return;
  }

  showPopup(
    "ROUND COMPLETE!",
    message,
    "CHOOSE NEXT FIGHTER"
  );
}

// POPUP BUTTON

popupButton.addEventListener("click", () => {
  resultPopup.classList.add("hidden");

  if (gameOver) {
    resetGame();
    return;
  }

  // Keep the score, but let the player choose
  // a fighter for the next round.
  battleScreen.classList.add("hidden");
  selectionScreen.classList.remove("hidden");
});

function showPopup(title, message, buttonText) {
  popupTitle.textContent = title;
  popupMessage.textContent = message;
  popupButton.textContent = buttonText;

  resultPopup.classList.remove("hidden");
}

// SCOREBOARD

function updateScore() {
  playerScoreDisplay.textContent = playerWins;
  computerScoreDisplay.textContent = computerWins;
}

// DISABLE MOVE BUTTONS DURING ANIMATIONS

function setButtonsDisabled(disabled) {
  moveButtons.forEach(button => {
    button.disabled = disabled;
  });
}

// SKIP ANIMATION

document.getElementById("skipScene").addEventListener("click", () => {
  if (!animationLocked) return;

  clearTimeout(animationTimer);

  finishRound("tie", "", "");
});

// RESET GAME

function resetGame() {
  clearTimeout(animationTimer);

  playerWins = 0;
  computerWins = 0;

  playerCharacter = null;
  computerCharacter = null;

  animationLocked = false;
  gameOver = false;

  updateScore();
  setButtonsDisabled(false);

  battleArena.classList.remove(
    "battle-running",
    "attack-player",
    "attack-computer",
    "snap-scene"
  );

  resultPopup.classList.add("hidden");
  battleScreen.classList.add("hidden");
  selectionScreen.classList.remove("hidden");

  roundMessage.textContent = "CHOOSE YOUR ATTACK";
  impactText.textContent = "";
}

// RESET BUTTON

document.getElementById("resetBtn").addEventListener("click", () => {
  resetGame();
});

// BACK BUTTON

document.getElementById("backToSelect").addEventListener("click", () => {
  resetGame();
});
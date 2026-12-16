
// AVENGERS ROCK PAPER SCISSORS GAME

let playerScore = 0;
let computerScore = 0;

// Get HTML elements
const captainButton = document.getElementById("captain");
const ironmanButton = document.getElementById("ironman");
const thanosButton = document.getElementById("thanos");

const resultText = document.getElementById("result");
const playerChoiceText = document.getElementById("playerChoice");
const computerChoiceText = document.getElementById("computerChoice");
const scoreText = document.getElementById("score");

// Game rules
const rules = {
    captain: "ironman",
    ironman: "thanos",
    thanos: "captain"
};

// Character names
const names = {
    captain: "Captain America",
    ironman: "Iron Man",
    thanos: "Thanos"
};

// Play a round
function playGame(playerChoice) {

    const choices = ["captain", "ironman", "thanos"];

    const computerChoice =
        choices[Math.floor(Math.random() * choices.length)];

    playerChoiceText.textContent =
        "You chose: " + names[playerChoice];

    computerChoiceText.textContent =
        "Computer chose: " + names[computerChoice];

    // Check for a draw
    if (playerChoice === computerChoice) {

        resultText.textContent = "IT'S A DRAW!";

    }

    // Check if player wins
    else if (rules[playerChoice] === computerChoice) {

        playerScore++;

        resultText.textContent =
            "YOU WIN! " + names[playerChoice] +
            " defeats " + names[computerChoice] + "!";

    }

    // Computer wins
    else {

        computerScore++;

        resultText.textContent =
            "COMPUTER WINS! " + names[computerChoice] +
            " defeats " + names[playerChoice] + "!";

    }

    // Update score
    scoreText.textContent =
        "You: " + playerScore +
        " | Computer: " + computerScore;
}

// Button events
if (captainButton) {
    captainButton.addEventListener("click", function () {
        playGame("captain");
    });
}

if (ironmanButton) {
    ironmanButton.addEventListener("click", function () {
        playGame("ironman");
    });
}

if (thanosButton) {
    thanosButton.addEventListener("click", function () {
        playGame("thanos");
    });
}
// READY TO PLAY BUTTON
document.getElementById("readyButton")?.addEventListener("click", function () {
    document.getElementById("nameModal").style.display = "flex";
});

// CONTINUE BUTTON
document.getElementById("nameContinue")?.addEventListener("click", function () {
    const name = document.getElementById("playerNameInput").value.trim();

    if (!name) {
        alert("Enter your name!");
        return;
    }

    sessionStorage.setItem("playerName", name);
    document.getElementById("nameModal").style.display = "none";
    document.getElementById("characterModal").style.display = "flex";
});

// CHOOSE FIGHTER
document.querySelectorAll(".choose-character").forEach(button => {
    button.addEventListener("click", function () {
        sessionStorage.setItem("playerCharacter", this.dataset.character);
        window.location.href = "game.html";
    });
});

// ======================================
// SECRET WARS - NEW ARENA CONNECTION
// Original functions above remain unchanged
// ======================================

// Read registration information
const gameParams = new URLSearchParams(window.location.search);

const registeredName = gameParams.get("playerName");
const registeredCharacter = gameParams.get("character");

// Character information
const arenaCharacters = {
    "CA": {
        name: "Captain America",
        image: "images/CA.png"
    },
    "Iron Man": {
        name: "Iron Man",
        image: "images/Iron Man.png"
    },
    "Thanos": {
        name: "Thanos",
        image: "images/Thanos.png"
    }
};

// Connect registration to arena
if (document.getElementById("playerImg")) {

    const chosen = arenaCharacters[registeredCharacter] ||
                   arenaCharacters["CA"];

    const nameDisplay = document.getElementById("playerName");
    const imageDisplay = document.getElementById("playerImg");
    const welcomeDisplay = document.getElementById("welcomePlayer");

    if (nameDisplay) {
        nameDisplay.textContent = chosen.name;
    }

    if (imageDisplay) {
        imageDisplay.src = chosen.image;
    }

    if (welcomeDisplay) {
        welcomeDisplay.textContent =
            "WELCOME, " + (registeredName || "CHAMPION").toUpperCase() + "!";
    }
}

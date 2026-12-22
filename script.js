
/* =====================================
   PLAYER NAME
===================================== */

let playerName = localStorage.getItem("playerName");

if (!playerName || playerName.trim() === "") {
    playerName = "Spoiled little kid";
}

let normalizedName = playerName.trim().toLowerCase();


/* =====================================
   GAME VARIABLES
===================================== */

let playerWins = 0;
let computerWins = 0;

let gameOver = false;
let animationLocked = false;
let animationTimer = null;

let currentCharacter = null;


/* =====================================
   EXACT CHARACTER IMAGE PATHS
===================================== */

const characterImages = {
    "CA": "images/CA.png",
    "Iron Man": "images/Iron Man.png",
    "Thanos": "images/Thanos.png",
    "Doctor Doom": "images/Doctor Doom.png"
};

const mysteryImage = "images/mystery.svg";


/* =====================================
   HTML ELEMENTS
===================================== */

const playerImage = document.getElementById("playerImg");
const computerImage = document.getElementById("computerImg");

const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");

const roundResult = document.getElementById("roundResult");

const doomBtn = document.getElementById("doomBtn");
const characterSelection = document.getElementById("characterSelection");

const nextRoundBtn = document.getElementById("nextRoundBtn");

const winBanner = document.getElementById("winBanner");
const winMessage = document.getElementById("winMessage");

const nameChoicePopup = document.getElementById("nameChoicePopup");

const buttons = document.querySelectorAll("#choiceButtons button");

const greeting = document.getElementById("greeting");
const playerLabel = document.getElementById("playerLabel");


/* =====================================
   UPDATE PLAYER NAME
===================================== */

function updatePlayerName() {

    normalizedName = playerName.trim().toLowerCase();

    if (greeting) {
        greeting.textContent = "Welcome, " + playerName + "!";
    }

    if (playerLabel) {
        playerLabel.textContent = playerName;
    }

    if (doomBtn) {
        doomBtn.hidden = normalizedName !== "doctor doom";
    }
}

updatePlayerName();


/* =====================================
   CHARACTER SELECTION
===================================== */

function showCharacterSelection() {

    document.body.classList.remove("battle-started");

    if (characterSelection) {
        characterSelection.classList.remove("hidden");
        characterSelection.style.display = "flex";
    }

    buttons.forEach(function(button) {
        button.disabled = false;
    });
}


function hideCharacterSelection() {

    if (characterSelection) {
        characterSelection.classList.add("hidden");
        characterSelection.style.display = "none";
    }
}


/* =====================================
   DETERMINE WINNER
===================================== */

function determineWinner(playerChoice, computerChoice) {

    if (playerChoice === "Doctor Doom") {
        return "player";
    }

    if (playerChoice === computerChoice) {
        return "tie";
    }

    if (
        (playerChoice === "Iron Man" && computerChoice === "Thanos") ||
        (playerChoice === "Thanos" && computerChoice === "CA") ||
        (playerChoice === "CA" && computerChoice === "Iron Man")
    ) {
        return "player";
    }

    return "computer";
}


/* =====================================
   UPDATE SCOREBOARD
===================================== */

function updateScoreboard() {

    if (playerScore) {
        playerScore.textContent = playerWins;
    }

    if (computerScore) {
        computerScore.textContent = computerWins;
    }
}


/* =====================================
   PLAY ROUND
===================================== */

function playRound(playerChoice) {

    if (gameOver || animationLocked || !playerChoice) {
        return;
    }

    animationLocked = true;

    if (nextRoundBtn) {
        nextRoundBtn.hidden = true;
    }

    // COMPUTER CHOICES
    const choices = ["CA", "Iron Man", "Thanos"];

    let computerChoice =
        choices[Math.floor(Math.random() * choices.length)];

    // AUTOMATICALLY REROLL TIES
    while (
        computerChoice === playerChoice &&
        playerChoice !== "Doctor Doom"
    ) {
        computerChoice =
            choices[Math.floor(Math.random() * choices.length)];
    }

    // DISPLAY PLAYER IMAGE
    if (playerImage) {

        playerImage.onerror = function() {
            console.error("Player image failed to load:", this.src);
        };

        playerImage.src = characterImages[playerChoice] || mysteryImage;
    }

    // DISPLAY COMPUTER IMAGE
    if (computerImage) {

        computerImage.onerror = function() {
            console.error("Computer image failed to load:", this.src);
        };

        computerImage.src = characterImages[computerChoice] || mysteryImage;
    }

    // DETERMINE WINNER
    const result = determineWinner(
        playerChoice,
        computerChoice
    );

    // AWARD POINTS
    if (result === "player") {

        playerWins++;

        if (roundResult) {
            roundResult.textContent =
                playerName + " WINS THIS ROUND!";
        }

    } else {

        computerWins++;

        if (roundResult) {
            roundResult.textContent =
                "COMPUTER WINS THIS ROUND!";
        }
    }

    // UPDATE SCORE
    updateScoreboard();

    // CHECK CHAMPIONSHIP
    if (playerWins >= 3 || computerWins >= 3) {
        gameOver = true;
    }

    clearTimeout(animationTimer);

    // ROUND ANIMATION DELAY
    animationTimer = setTimeout(function() {

        animationLocked = false;

        if (gameOver) {
            showVictory();
            return;
        }

        if (nextRoundBtn) {
            nextRoundBtn.hidden = false;
        }

    }, 3400);
}


/* =====================================
   NEXT ROUND
===================================== */

function nextRound() {

    if (gameOver || animationLocked || !currentCharacter) {
        return;
    }

    clearTimeout(animationTimer);

    if (nextRoundBtn) {
        nextRoundBtn.hidden = true;
    }

    currentCharacter = null;

    if (playerImage) {
        playerImage.src = mysteryImage;
    }

    if (computerImage) {
        computerImage.src = mysteryImage;
    }

    if (roundResult) {
        roundResult.textContent =
            "CHOOSE YOUR FIGHTER FOR THE NEXT ROUND!";
    }

    showCharacterSelection();
}


/* =====================================
   START BATTLE
===================================== */

function startBattle(playerChoice) {

    if (animationLocked || gameOver) {
        return;
    }

    if (!characterImages[playerChoice]) {
        console.error("Unknown character:", playerChoice);
        return;
    }

    currentCharacter = playerChoice;

    hideCharacterSelection();

    document.body.classList.add("battle-started");

    playRound(currentCharacter);
}


/* =====================================
   CHAMPIONSHIP WIN BANNER
===================================== */

function showVictory() {

    if (!winBanner || !winMessage) {
        return;
    }

    if (playerWins >= 3) {

        winMessage.textContent =
            playerName + " WINS THE CHAMPIONSHIP!";

        winBanner.classList.add("player-victory");
        winBanner.classList.remove("computer-victory");

    } else {

        winMessage.textContent =
            "COMPUTER WINS THE CHAMPIONSHIP!";

        winBanner.classList.add("computer-victory");
        winBanner.classList.remove("player-victory");
    }

    winBanner.style.display = "flex";

    if (nextRoundBtn) {
        nextRoundBtn.hidden = true;
    }
}


/* =====================================
   PLAY AGAIN NAME CHOICE
===================================== */

function showNameChoice() {

    if (winBanner) {
        winBanner.style.display = "none";
    }

    if (nameChoicePopup) {
        nameChoicePopup.style.display = "flex";
    }
}


/* =====================================
   KEEP SAME NAME
===================================== */

function keepSameName() {

    if (nameChoicePopup) {
        nameChoicePopup.style.display = "none";
    }

    resetGame();
}


/* =====================================
   CHOOSE NEW NAME
===================================== */

function pickNewName() {

    let newName = prompt("What is your new player name?");

    if (newName === null) {
        return;
    }

    while (newName.trim() === "") {

        newName = prompt("Please enter a name:");

        if (newName === null) {
            return;
        }
    }

    playerName = newName.trim();

    localStorage.setItem("playerName", playerName);

    updatePlayerName();

    if (nameChoicePopup) {
        nameChoicePopup.style.display = "none";
    }

    resetGame();
}

// Supports HTML using chooseNewName()
function chooseNewName() {
    pickNewName();
}


/* =====================================
   RESET GAME
===================================== */

function resetGame() {

    clearTimeout(animationTimer);

    playerWins = 0;
    computerWins = 0;

    gameOver = false;
    animationLocked = false;

    currentCharacter = null;

    updateScoreboard();

    if (playerImage) {
        playerImage.src = mysteryImage;
    }

    if (computerImage) {
        computerImage.src = mysteryImage;
    }

    if (roundResult) {
        roundResult.textContent =
            "CHOOSE YOUR CHAMPION TO BEGIN!";
    }

    if (winBanner) {

        winBanner.style.display = "none";

        winBanner.classList.remove(
            "player-victory",
            "computer-victory"
        );
    }

    if (nameChoicePopup) {
        nameChoicePopup.style.display = "none";
    }

    if (nextRoundBtn) {
        nextRoundBtn.hidden = true;
    }

    showCharacterSelection();
}


/* =====================================
   TEST AUTO-WIN
===================================== */

function testWinBanner() {

    clearTimeout(animationTimer);

    playerWins = 3;
    computerWins = 0;

    gameOver = true;
    animationLocked = false;

    updateScoreboard();

    if (nextRoundBtn) {
        nextRoundBtn.hidden = true;
    }

    showVictory();
}


/* =====================================
   INITIAL SCORE
===================================== */

updateScoreboard();

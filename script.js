
/* =====================================
   PLAYER NAME & GAME VARIABLES
===================================== */

let playerName = localStorage.getItem("playerName") || "Spoiled little kid";
if (!playerName.trim()) playerName = "Spoiled little kid";

let playerWins = 0;
let computerWins = 0;
let gameOver = false;
let animationLocked = false;
let animationTimer = null;
let currentCharacter = null;

const mysteryImage = "images/mystery.svg";

const characterImages = {
    "CA": "images/CA.png",
    "Iron Man": "images/Iron Man.png",
    "Thanos": "images/Thanos.png",
    "Doctor Doom": "images/Doctor Doom.png"
};


/* =====================================
   HTML ELEMENTS
===================================== */

const playerImage = document.getElementById("playerImg");
const computerImage = document.getElementById("computerImg");
const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");
const roundResult = document.getElementById("roundResult");
const characterSelection = document.getElementById("characterSelection");
const nextRoundBtn = document.getElementById("nextRoundBtn");
const doomBtn = document.getElementById("doomBtn");
const winBanner = document.getElementById("winBanner");
const winMessage = document.getElementById("winMessage");
const nameChoicePopup = document.getElementById("nameChoicePopup");
const greeting = document.getElementById("greeting");
const playerLabel = document.getElementById("playerLabel");
const themeSelect = document.getElementById("themeSelect");

const buttons = document.querySelectorAll(".character-grid button");


/* =====================================
   PLAYER NAME
===================================== */

function updatePlayerName() {

    if (greeting) greeting.textContent = "Welcome, " + playerName + "!";
    if (playerLabel) playerLabel.textContent = playerName;

    if (doomBtn) {
        doomBtn.hidden = playerName.trim().toLowerCase() !== "doctor doom";
    }
}

updatePlayerName();


/* =====================================
   COLOR THEMES
===================================== */

function applyTheme(theme) {

    const themes = ["secret-wars", "midnight", "marvel", "cosmic", "latveria"];

    if (!themes.includes(theme)) theme = "secret-wars";

    document.body.classList.remove(
        "theme-midnight",
        "theme-marvel",
        "theme-cosmic",
        "theme-latveria"
    );

    if (theme !== "secret-wars") {
        document.body.classList.add("theme-" + theme);
    }

    if (themeSelect) themeSelect.value = theme;

    localStorage.setItem("battleTheme", theme);
}

if (themeSelect) {

    applyTheme(localStorage.getItem("battleTheme") || "secret-wars");

    themeSelect.addEventListener("change", function() {
        applyTheme(this.value);
    });
}


/* =====================================
   CHARACTER SELECTION
===================================== */

function showCharacterSelection() {

    document.body.classList.remove("battle-started");

    if (characterSelection) {
        characterSelection.classList.remove("hidden");
        characterSelection.style.display = "flex";
    }

    buttons.forEach(button => button.disabled = false);
}

function hideCharacterSelection() {

    if (characterSelection) {
        characterSelection.classList.add("hidden");
        characterSelection.style.display = "none";
    }
}


/* =====================================
   GAME RULES
===================================== */

function determineWinner(playerChoice, computerChoice) {

    if (playerChoice === "Doctor Doom") return "player";
    if (playerChoice === computerChoice) return "tie";

    if (
        (playerChoice === "Iron Man" && computerChoice === "Thanos") ||
        (playerChoice === "Thanos" && computerChoice === "CA") ||
        (playerChoice === "CA" && computerChoice === "Iron Man")
    ) {
        return "player";
    }

    return "computer";
}

function updateScoreboard() {

    if (playerScore) playerScore.textContent = playerWins;
    if (computerScore) computerScore.textContent = computerWins;
}


/* =====================================
   PLAY ROUND
===================================== */

function playRound(playerChoice) {

    if (gameOver || animationLocked || !playerChoice) return;

    animationLocked = true;
    if (nextRoundBtn) nextRoundBtn.hidden = true;

    const choices = ["CA", "Iron Man", "Thanos"];
    let computerChoice = choices[Math.floor(Math.random() * choices.length)];

    // Reroll ties automatically
    while (computerChoice === playerChoice) {
        computerChoice = choices[Math.floor(Math.random() * choices.length)];
    }

    // Display characters
    if (playerImage) playerImage.src = characterImages[playerChoice];
    if (computerImage) computerImage.src = characterImages[computerChoice];

    // Determine winner
    const result = determineWinner(playerChoice, computerChoice);

    if (result === "player") {
        playerWins++;
        if (roundResult) roundResult.textContent = playerName + " WINS THIS ROUND!";
    } else {
        computerWins++;
        if (roundResult) roundResult.textContent = "COMPUTER WINS THIS ROUND!";
    }

    updateScoreboard();

    gameOver = playerWins >= 3 || computerWins >= 3;

    // Wait for battle animation
    clearTimeout(animationTimer);

    animationTimer = setTimeout(function() {

        animationLocked = false;

        if (gameOver) {
            showVictory();
        } else if (nextRoundBtn) {
            nextRoundBtn.hidden = false;
        }

    }, 3400);
}


/* =====================================
   START & NEXT ROUND
===================================== */

function startBattle(playerChoice) {

    if (animationLocked || gameOver || !characterImages[playerChoice]) return;

    currentCharacter = playerChoice;

    hideCharacterSelection();
    document.body.classList.add("battle-started");

    playRound(currentCharacter);
}

function nextRound() {

    if (gameOver || animationLocked || !currentCharacter) return;

    clearTimeout(animationTimer);

    currentCharacter = null;

    if (nextRoundBtn) nextRoundBtn.hidden = true;
    if (playerImage) playerImage.src = mysteryImage;
    if (computerImage) computerImage.src = mysteryImage;

    if (roundResult) {
        roundResult.textContent = "CHOOSE YOUR FIGHTER FOR THE NEXT ROUND!";
    }

    showCharacterSelection();
}


/* =====================================
   CHAMPIONSHIP VICTORY
===================================== */

function showVictory() {

    if (!winBanner || !winMessage) return;

    const playerWon = playerWins >= 3;

    winMessage.textContent = playerWon
        ? playerName + " WINS THE CHAMPIONSHIP!"
        : "COMPUTER WINS THE CHAMPIONSHIP!";

    winBanner.classList.toggle("player-victory", playerWon);
    winBanner.classList.toggle("computer-victory", !playerWon);

    winBanner.style.display = "flex";

    if (nextRoundBtn) nextRoundBtn.hidden = true;
}


/* =====================================
   PLAY AGAIN & NAME CHOICE
===================================== */

function showNameChoice() {

    if (winBanner) winBanner.style.display = "none";
    if (nameChoicePopup) nameChoicePopup.style.display = "flex";
}

function keepSameName() {

    if (nameChoicePopup) nameChoicePopup.style.display = "none";

    resetGame();
}

function pickNewName() {

    let newName = prompt("What is your new player name?");

    if (newName === null) return;

    while (!newName.trim()) {

        newName = prompt("Please enter a name:");

        if (newName === null) return;
    }

    playerName = newName.trim();
    localStorage.setItem("playerName", playerName);

    updatePlayerName();

    if (nameChoicePopup) nameChoicePopup.style.display = "none";

    resetGame();
}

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

    if (playerImage) playerImage.src = mysteryImage;
    if (computerImage) computerImage.src = mysteryImage;

    if (roundResult) {
        roundResult.textContent = "CHOOSE YOUR CHAMPION TO BEGIN!";
    }

    if (winBanner) {
        winBanner.style.display = "none";
        winBanner.classList.remove("player-victory", "computer-victory");
    }

    if (nameChoicePopup) nameChoicePopup.style.display = "none";
    if (nextRoundBtn) nextRoundBtn.hidden = true;

    showCharacterSelection();
}


/* =====================================
   TEST WIN BANNER
===================================== */

function testWinBanner() {

    clearTimeout(animationTimer);

    playerWins = 3;
    computerWins = 0;
    gameOver = true;
    animationLocked = false;

    updateScoreboard();
    showVictory();
}


/* =====================================
   INITIALIZE GAME
===================================== */

updateScoreboard();

// GET PLAYER NAME
let playerName = prompt("What Is Your Name?");

if (playerName === null || playerName.trim() === "") {
    playerName = "Spoiled little kid";
}

let normalizedName = playerName.trim().toLowerCase();

// UPDATE GREETING
document.getElementById("greeting").textContent =
    "Welcome, " + playerName + "!";

// GAME VARIABLES
let playerWins = 0;
let computerWins = 0;
let gameOver = false;
let animationLocked = false;
let animationTimer;
let stonesWon = 0;
let currentCharacter = null;

// ELEMENTS
const playerImage = document.getElementById("playerImg");
const computerImage = document.getElementById("computerImg");
const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");
const roundResult = document.getElementById("roundResult");
const buttons = document.querySelectorAll("#choiceButtons button");
const doomBtn = document.getElementById("doomBtn");
const characterSelection =
    document.getElementById("characterSelection");

// CHARACTER OPTIONS
const playerStones = ["snap1", "snap2", "snap3"];

// DOCTOR DOOM UNLOCK
let doomMode = normalizedName === "doctor doom";

if (doomMode && doomBtn) {
    doomBtn.hidden = false;
}

// INITIALIZE CHARACTER POPUP
function showCharacterSelection() {

    document.body.classList.remove("battle-started");

    if (characterSelection) {
        characterSelection.classList.remove("hidden");
        characterSelection.style.display = "flex";
    }
}

// CLOSE CHARACTER POPUP
function hideCharacterSelection() {

    if (characterSelection) {
        characterSelection.classList.add("hidden");
        characterSelection.style.display = "none";
    }
}

// DETERMINE WINNER
function determineWinner(playerChoice, computerChoice) {

    if (playerChoice === "Doctor Doom") {
        return "The Player Wins!";
    }

    if (playerChoice === computerChoice) {
        return "The game is a tie!";
    }

    if (
        (playerChoice === "CA" && computerChoice === "Iron Man") ||
        (playerChoice === "Iron Man" && computerChoice === "Thanos") ||
        (playerChoice === "Thanos" && computerChoice === "CA")
    ) {
        return "The Player Wins!";
    }

    return "The Computer Wins!";
}

// ADD INFINITY STONE
function roundWon() {

    if (stonesWon >= playerStones.length) return;

    const stoneEl =
        document.getElementById(playerStones[stonesWon]);

    if (stoneEl) {
        stoneEl.checked = true;
    }

    stonesWon++;

    if (stonesWon === playerStones.length) {

        const snap = document.getElementById("snapOverlay");

        if (snap) {
            snap.classList.add("active");

            setTimeout(function() {
                snap.classList.remove("active");
            }, 2000);
        }
    }
}

// PLAY ROUND
function playRound(playerChoice) {

    if (gameOver || animationLocked) return;

    animationLocked = true;

    const choices = ["CA", "Iron Man", "Thanos"];

    const computerChoice =
        choices[Math.floor(Math.random() * choices.length)];

    playerImage.src = "images/" + playerChoice + ".png";
    computerImage.src = "images/" + computerChoice + ".png";

    const result =
        determineWinner(playerChoice, computerChoice);

    if (result === "The Player Wins!") {

        playerWins++;

        roundResult.textContent =
            playerName + " WINS THE ROUND!";

        roundWon();

    } else if (result === "The Computer Wins!") {

        computerWins++;

        roundResult.textContent =
            "COMPUTER WINS THE ROUND!";

    } else {

        roundResult.textContent = "THE ROUND IS A TIE!";
    }

    playerScore.textContent = playerWins;
    computerScore.textContent = computerWins;

    if (playerWins >= 3 || computerWins >= 3) {
        gameOver = true;
    }

    animationTimer = setTimeout(function() {

        animationLocked = false;

        if (gameOver) {

            const winBanner =
                document.getElementById("winBanner");

            const winMessage =
                document.getElementById("winMessage");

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
        }

        buttons.forEach(function(button) {
            button.disabled = gameOver;
        });

    }, 3400);
}

// START BATTLE
function startBattle(playerChoice) {

    if (animationLocked) return;

    currentCharacter = playerChoice;

    hideCharacterSelection();

    document.body.classList.add("battle-started");

    playRound(playerChoice);
}

// PICK NEW CHARACTER
function pickNewCharacter() {

    clearTimeout(animationTimer);

    animationLocked = false;
    currentCharacter = null;

    playerWins = 0;
    computerWins = 0;
    gameOver = false;
    stonesWon = 0;

    playerScore.textContent = "0";
    computerScore.textContent = "0";

    playerImage.src = "images/mystery.svg";
    computerImage.src = "images/mystery.svg";

    roundResult.textContent = "CHOOSE YOUR NEXT FIGHTER!";

    buttons.forEach(function(button) {
        button.disabled = false;
    });

    playerStones.forEach(function(stone) {
        const element = document.getElementById(stone);

        if (element) element.checked = false;
    });

    const winBanner = document.getElementById("winBanner");

    if (winBanner) {
        winBanner.style.display = "none";
        winBanner.classList.remove(
            "player-victory",
            "computer-victory"
        );
    }

    showCharacterSelection();
}

// RESET ENTIRE GAME
function resetGame() {

    pickNewCharacter();

    const snap = document.getElementById("snapOverlay");

    if (snap) {
        snap.classList.remove("active");
    }

    // RESET WIN BANNER
    const winBanner =
        document.getElementById("winBanner");

    winBanner.style.display = "none";

    winBanner.classList.remove("player-victory");
    winBanner.classList.remove("computer-victory");

    // ENABLE CHARACTER BUTTONS
    buttons.forEach(function(button) {
        button.disabled = false;
    });

    // RETURN TO CHARACTER SELECTION
    document.body.classList.remove("battle-started");
}
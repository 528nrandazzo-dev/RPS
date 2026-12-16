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

const playerImage = document.getElementById("playerImg");
const computerImage = document.getElementById("computerImg");
const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");
const roundResult = document.getElementById("roundResult");
const buttons = document.querySelectorAll("#choiceButtons button");

// DOCTOR DOOM SPECIAL CHARACTER
let doomMode = normalizedName === "doctor doom";

// PLAYER INFINITY STONES
const playerStones = [
    "playerGreen",
    "playerYellow",
    "playerRed"
];

// DETERMINE WINNER
function determineWinner(playerChoice, computerChoice) {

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

// ADD AN INFINITY STONE
function roundWon() {

    if (stonesWon >= 3) {
        return;
    }

    document.getElementById(playerStones[stonesWon]).checked = true;

    stonesWon++;

    // SNAP WHEN ALL THREE EXTRA STONES ARE FILLED
    if (stonesWon === 3) {

        const snap = document.getElementById("snapOverlay");

        if (snap) {
            snap.classList.add("active");

            setTimeout(function() {
                snap.classList.remove("active");
            }, 2000);
        }
    }
}

// PLAY A ROUND
function playRound(playerChoice) {

    if (gameOver || animationLocked) {
        return;
    }

    animationLocked = true;

    let computerChoice;

    const choices = ["CA", "Iron Man", "Thanos"];

    computerChoice =
        choices[Math.floor(Math.random() * choices.length)];

    // DOCTOR DOOM ALWAYS WINS
    if (doomMode) {
        playerChoice = "Doctor Doom";
    }

    // UPDATE CHARACTER IMAGES
    playerImage.src = "images/" + playerChoice + ".png";
    computerImage.src = "images/" + computerChoice + ".png";

    // DETERMINE ROUND RESULT
    let result;

    if (doomMode) {
        result = "The Player Wins!";
    } else {
        result = determineWinner(playerChoice, computerChoice);
    }

    // UPDATE SCORE
    if (result === "The Player Wins!") {

        playerWins++;

        roundResult.textContent =
            playerName + " WINS THE ROUND!";

        // ADD NEXT INFINITY STONE
        roundWon();

    } else if (result === "The Computer Wins!") {

        computerWins++;

        roundResult.textContent =
            "COMPUTER WINS THE ROUND!";

    } else {

        roundResult.textContent =
            "THE ROUND IS A TIE!";
    }

    // UPDATE SCOREBOARD
    playerScore.textContent = playerWins;
    computerScore.textContent = computerWins;

    // CHECK FOR CHAMPIONSHIP
    if (playerWins >= 3 || computerWins >= 3) {
        gameOver = true;
    }

    // WAIT FOR BATTLE ANIMATION
    animationTimer = setTimeout(function() {

        animationLocked = false;

        // SHOW WIN BANNER
        if (playerWins >= 3 || computerWins >= 3) {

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

        // DISABLE BUTTONS AFTER GAME ENDS
        buttons.forEach(function(button) {
            button.disabled = gameOver;
        });

    }, 3400);
}

// START BATTLE
function startBattle(playerChoice) {

    document.body.classList.add("battle-started");

    playRound(playerChoice);
}

// PICK A NEW CHARACTER
function pickNewCharacter() {

    clearTimeout(animationTimer);

    animationLocked = false;

    document.body.classList.remove("battle-started");

    playerImage.src = "images/mystery.svg";
    computerImage.src = "images/mystery.svg";

    roundResult.textContent =
        "CHOOSE YOUR NEXT FIGHTER!";

    buttons.forEach(function(button) {
        button.disabled = false;
    });
}

// RESET ENTIRE GAME
function resetGame() {

    clearTimeout(animationTimer);

    // RESET SCORES
    playerWins = 0;
    computerWins = 0;

    gameOver = false;
    animationLocked = false;

    playerScore.textContent = "0";
    computerScore.textContent = "0";

    // RESET CHARACTER IMAGES
    playerImage.src = "images/mystery.svg";
    computerImage.src = "images/mystery.svg";

    roundResult.textContent =
        "CHOOSE YOUR FIGHTER!";

    // RESET INFINITY STONES
    stonesWon = 0;

    playerStones.forEach(function(stone) {
        document.getElementById(stone).checked = false;
    });

    // REMOVE SNAP EFFECT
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
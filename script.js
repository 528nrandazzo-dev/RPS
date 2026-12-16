// GET PLAYER NAME
let playerName = prompt("What Is Your Name?");

if (playerName === null || playerName.trim() === "") {
    playerName = "Spoiled little kid";
}

let normalizedName = playerName.trim().toLowerCase();

// UPDATE GREETING
document.getElementById("greeting").textContent =
    "WELCOME, " + playerName + "!";

document.getElementById("playerLabel").textContent = playerName;

document.querySelector(".player-side .fighter-name").textContent =
    playerName;


// UNLOCK DOCTOR DOOM
document.getElementById("doomBtn").hidden =
    normalizedName !== "doctor doom";


// GAME VARIABLES
let playerWins = 0;
let computerWins = 0;
let gameOver = false;
let animationLocked = false;
let animationTimer;

const buttons = document.querySelectorAll(
    "#CAbtn, #IMbtn, #THbtn, #doomBtn"
);

const playerImage = document.getElementById("playerImg");
const computerImage = document.getElementById("computerImg");
const arena = document.getElementById("battleArena");


// COMPUTER RANDOM CHOICE
function getComputerChoice() {
    let choices = ["CA", "Iron Man", "Thanos"];

    return choices[Math.floor(Math.random() * choices.length)];
}


// DETERMINE WINNER
function determineWinner(playerChoice, computerChoice) {

    if (playerChoice === "Doctor Doom") {
        return "player";
    }

    if (playerChoice === computerChoice) {
        return "tie";
    }

    if (
        (playerChoice === "CA" && computerChoice === "Iron Man") ||
        (playerChoice === "Iron Man" && computerChoice === "Thanos") ||
        (playerChoice === "Thanos" && computerChoice === "CA")
    ) {
        return "player";
    }

    return "computer";
}


// PLAY ROUND
function playRound(playerChoice) {

    if (gameOver || animationLocked) return;

    if (
        playerChoice === "Doctor Doom" &&
        normalizedName !== "doctor doom"
    ) return;

    // LOCK BUTTONS DURING ANIMATION
    animationLocked = true;

    buttons.forEach(button => button.disabled = true);

    clearTimeout(animationTimer);

    // COMPUTER ALWAYS CHOOSES A CHARACTER
    let computerChoice = getComputerChoice();

    // RESET IMAGES TO RESTART ANIMATIONS
    playerImage.src = "images/mystery.svg";
    computerImage.src = "images/mystery.svg";

    void arena.offsetWidth;

    // SET PLAYER IMAGE
    playerImage.src =
        playerChoice === "Doctor Doom"
        ? "images/Doctor Doom.png"
        : "images/" + playerChoice + ".png";

    // SET COMPUTER IMAGE
    computerImage.src = "images/" + computerChoice + ".png";

    void arena.offsetWidth;

    console.log("Player picked:", playerChoice);
    console.log("Computer picked:", computerChoice);

    // DETERMINE WINNER
    let result = determineWinner(playerChoice, computerChoice);

    // UPDATE SCORE
    let resultText = document.getElementById("roundResult");

    if (result === "player") {
        playerWins++;
        resultText.textContent = playerName + " WINS THE ROUND!";
    } else if (result === "computer") {
        computerWins++;
        resultText.textContent = "COMPUTER WINS THE ROUND!";
    } else {
        resultText.textContent = "IT'S A TIE!";
    }

    document.getElementById("playerScore").textContent = playerWins;
    document.getElementById("computerScore").textContent = computerWins;

    // FIRST TO THREE WINS
    if (playerWins >= 3 || computerWins >= 3) {
        gameOver = true;
    }

    // UNLOCK OR SHOW FINAL WINNER AFTER ANIMATION
    animationTimer = setTimeout(function() {

        animationLocked = false;

        if (gameOver) {

            let winBanner = document.getElementById("winBanner");
            let winMessage = document.getElementById("winMessage");

            winBanner.style.display = "block";

            if (playerWins >= 3) {
                winMessage.textContent =
                    playerName + " WINS THE CHAMPIONSHIP!";

                winBanner.classList.add("player-victory");
            } else {
                winMessage.textContent =
                    "COMPUTER WINS THE CHAMPIONSHIP!";

                winBanner.classList.add("computer-victory");
            }

        }

        buttons.forEach(button => button.disabled = gameOver);

    }, 3400);

}


// RESET GAME
function resetGame() {

    clearTimeout(animationTimer);

    playerWins = 0;
    computerWins = 0;
    gameOver = false;
    animationLocked = false;

    document.getElementById("playerScore").textContent = "0";
    document.getElementById("computerScore").textContent = "0";

    playerImage.src = "images/mystery.svg";
    computerImage.src = "images/mystery.svg";

    void arena.offsetWidth;

    document.getElementById("roundResult").textContent =
        "WAITING FOR BATTLE...";

    let winBanner = document.getElementById("winBanner");

    winBanner.style.display = "none";

    winBanner.classList.remove(
        "player-victory",
        "computer-victory"
    );

    buttons.forEach(button => button.disabled = false);
}

// ==========================================
// GET PLAYER NAME
// ==========================================

let playerName = prompt("What Is Your Name?");

if (playerName === null || playerName.trim() === "") {
    playerName = "Spoiled little kid";
}

let normalizedName = playerName.trim().toLowerCase();

document.getElementById("greeting").textContent =
    "Welcome, " + playerName + "!";


// ==========================================
// GAME VARIABLES
// ==========================================

let playerWins = 0;
let computerWins = 0;
let gameOver = false;
let animationLocked = false;
let animationTimer;
let snapTimer;
let stonesWon = 0;

const playerImage = document.getElementById("playerImg");
const computerImage = document.getElementById("computerImg");

const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");

const roundResult = document.getElementById("roundResult");

const buttons = document.querySelectorAll(
    "#choiceButtons button"
);

const arena = document.querySelector(".arena-background");

const snap = document.getElementById("snapOverlay");
const winBanner = document.getElementById("winBanner");
const winMessage = document.getElementById("winMessage");


// ==========================================
// DOCTOR DOOM SPECIAL CHARACTER
// ==========================================

let doomMode = normalizedName === "doctor doom";


// ==========================================
// PLAYER INFINITY STONES
// ==========================================

const playerStones = [
    "playerGreen",
    "playerYellow",
    "playerRed"
];


// ==========================================
// CHARACTER IMAGE PATHS
// ==========================================

function getCharacterImage(character) {

    const images = {
        "CA": "images/CA.png",
        "Iron Man": "images/Iron man(2).png",
        "Thanos": "images/Thanos.png",
        "Doctor Doom": "images/Doctor Doom.png"
    };

    return images[character] || "images/mystery.svg";
}


// ==========================================
// CLEAR PREVIOUS ANIMATIONS
// ==========================================

function clearBattleEffects() {

    if (!arena) return;

    arena.classList.remove(
        "battle-iron-thanos",
        "battle-thanos-cap",
        "battle-cap-iron",
        "battle-doom",
        "battle-tie",
        "player-wins",
        "computer-wins"
    );

    // Restart CSS animations cleanly
    void arena.offsetWidth;
}


// ==========================================
// SNAP ANIMATION
// ==========================================

function triggerSnap(duration = 2000) {

    if (!snap) return;

    clearTimeout(snapTimer);

    snap.classList.remove("active");

    void snap.offsetWidth;

    snap.classList.add("active");

    snapTimer = setTimeout(function() {
        snap.classList.remove("active");
    }, duration);
}


// ==========================================
// DETERMINE WINNER
// ==========================================

function determineWinner(playerChoice, computerChoice) {

    if (playerChoice === computerChoice) {
        return "The game is a tie!";
    }

    if (
        (playerChoice === "CA" &&
         computerChoice === "Iron Man") ||

        (playerChoice === "Iron Man" &&
         computerChoice === "Thanos") ||

        (playerChoice === "Thanos" &&
         computerChoice === "CA")
    ) {
        return "The Player Wins!";
    }

    return "The Computer Wins!";
}


// ==========================================
// SET CHARACTER ANIMATION
// ==========================================

function setBattleAnimation(
    playerChoice,
    computerChoice,
    result
) {

    clearBattleEffects();

    if (!arena) return;

    // Determine which characters are fighting
    const matchup = [
        playerChoice,
        computerChoice
    ];

    // IRON MAN VS THANOS
    if (
        matchup.includes("Iron Man") &&
        matchup.includes("Thanos")
    ) {

        arena.classList.add("battle-iron-thanos");

        // Infinity Snap!
        triggerSnap(1700);
    }

    // THANOS VS CAPTAIN AMERICA
    else if (
        matchup.includes("Thanos") &&
        matchup.includes("CA")
    ) {

        arena.classList.add("battle-thanos-cap");
    }

    // CAPTAIN AMERICA VS IRON MAN
    else if (
        matchup.includes("CA") &&
        matchup.includes("Iron Man")
    ) {

        arena.classList.add("battle-cap-iron");
    }

    // DOCTOR DOOM
    else if (
        playerChoice === "Doctor Doom"
    ) {

        arena.classList.add("battle-doom");
    }

    // TIE
    else if (result === "The game is a tie!") {

        arena.classList.add("battle-tie");
    }

    // Determine the winner's side
    if (result === "The Player Wins!") {

        arena.classList.add("player-wins");

    } else if (result === "The Computer Wins!") {

        arena.classList.add("computer-wins");
    }
}


// ==========================================
// ADD AN INFINITY STONE
// ==========================================

function roundWon() {

    if (stonesWon >= 3) {
        return;
    }

    document.getElementById(
        playerStones[stonesWon]
    ).checked = true;

    stonesWon++;

    // All three additional stones collected
    if (stonesWon === 3) {
        triggerSnap(2000);
    }
}


// ==========================================
// PLAY A ROUND
// ==========================================

function playRound(playerChoice) {

    if (gameOver || animationLocked) {
        return;
    }

    animationLocked = true;

    let computerChoice;

    const choices = [
        "CA",
        "Iron Man",
        "Thanos"
    ];

    computerChoice =
        choices[Math.floor(Math.random() * choices.length)];

    // DOCTOR DOOM ALWAYS WINS
    if (doomMode) {
        playerChoice = "Doctor Doom";
    }

    // CLEAR OLD ANIMATIONS
    clearTimeout(snapTimer);

    clearBattleEffects();

    // UPDATE CHARACTER IMAGES
    playerImage.src = getCharacterImage(playerChoice);

    computerImage.src = getCharacterImage(computerChoice);

    // DETERMINE RESULT
    let result;

    if (doomMode) {

        result = "The Player Wins!";

    } else {

        result = determineWinner(
            playerChoice,
            computerChoice
        );
    }

    // SET MATCHUP ANIMATION
    setBattleAnimation(
        playerChoice,
        computerChoice,
        result
    );

    // UPDATE SCORE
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

        roundResult.textContent =
            "THE ROUND IS A TIE!";
    }

    // UPDATE SCOREBOARD
    playerScore.textContent = playerWins;

    computerScore.textContent = computerWins;

    // CHECK CHAMPIONSHIP
    if (playerWins >= 3 || computerWins >= 3) {

        gameOver = true;
    }

    // WAIT FOR ANIMATIONS
    animationTimer = setTimeout(function() {

        animationLocked = false;

        // SHOW CHAMPIONSHIP POPUP
        if (gameOver) {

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


// ==========================================
// START BATTLE
// ==========================================

function startBattle(playerChoice) {

    document.body.classList.add("battle-started");

    playRound(playerChoice);
}


// ==========================================
// PICK A NEW CHARACTER
// ==========================================

function pickNewCharacter() {

    clearTimeout(animationTimer);
    clearTimeout(snapTimer);

    // If championship has ended, start a fresh game
    if (gameOver) {

        resetGame();

        return;
    }

    animationLocked = false;

    clearBattleEffects();

    document.body.classList.remove("battle-started");

    playerImage.src = "images/mystery.svg";

    computerImage.src = "images/mystery.svg";

    roundResult.textContent =
        "CHOOSE YOUR NEXT FIGHTER!";

    if (snap) {
        snap.classList.remove("active");
    }

    buttons.forEach(function(button) {
        button.disabled = false;
    });
}


// ==========================================
// RESET ENTIRE GAME
// ==========================================

function resetGame() {

    clearTimeout(animationTimer);
    clearTimeout(snapTimer);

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

    // RESET SNAP
    if (snap) {
        snap.classList.remove("active");
    }

    // RESET ANIMATIONS
    clearBattleEffects();

    // RESET WIN BANNER
    winBanner.style.display = "none";

    winBanner.classList.remove(
        "player-victory",
        "computer-victory"
    );

    // ENABLE CHARACTER BUTTONS
    buttons.forEach(function(button) {

        button.disabled = false;

    });

    // RETURN TO CHARACTER SELECTION
    document.body.classList.remove("battle-started");
}

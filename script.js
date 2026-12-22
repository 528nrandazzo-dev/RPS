
let playerName = localStorage.getItem("playerName") || "Player";
let playerScore = 0;
let computerScore = 0;
let playerCharacter = "";
let gameOver = false;

const images = {
    "CA": "images/CA.png",
    "Iron Man": "images/Ironman.png",
    "Thanos": "images/Thanos.png",
    "Doctor Doom": "images/Doctor Doom.png"
};

const $ = id => document.getElementById(id);

function updatePlayerName() {
    $("greeting").textContent = "WELCOME, " + playerName.toUpperCase() + "!";
    $("playerLabel").textContent = playerName.toUpperCase();
    $("playerName").textContent = playerName.toUpperCase();
    $("doomBtn").hidden = playerName.toLowerCase().trim() !== "doctor doom";
}

function updateScore() {
    $("playerScore").textContent = playerScore;
    $("computerScore").textContent = computerScore;
}

$("themeSelect").addEventListener("change", function () {
    document.body.className = this.value;
});

function startBattle(character) {
    if (gameOver) return;

    playerCharacter = character;
    $("characterSelection").style.display = "none";
    $("battlePanel").style.display = "block";
    playRound();
}

function playRound() {
    $("nextRoundBtn").hidden = true;

    const choices = ["CA", "Iron Man", "Thanos"];
    let computer = choices[Math.floor(Math.random() * choices.length)];

    while (computer === playerCharacter) {
        computer = choices[Math.floor(Math.random() * choices.length)];
    }

    $("playerImg").src = images[playerCharacter];
    $("computerImg").src = images[computer];
    $("computerName").textContent = computer.toUpperCase();

    const playerWins =
        playerCharacter === "Doctor Doom" ||
        (playerCharacter === "Iron Man" && computer === "Thanos") ||
        (playerCharacter === "Thanos" && computer === "CA") ||
        (playerCharacter === "CA" && computer === "Iron Man");

    if (playerWins) playerScore++;
    else computerScore++;

    updateScore();

    setTimeout(() => {
        if (playerWins) $("roundResult").textContent = "YOU WIN THIS ROUND!";
        else $("roundResult").textContent = "COMPUTER WINS THIS ROUND!";

        if (playerScore >= 3 || computerScore >= 3) {
            gameOver = true;
            $("winMessage").textContent =
                playerScore >= 3 ? "YOU ARE THE CHAMPION!" : "COMPUTER WINS!";
            $("winBanner").style.display = "flex";
        } else {
            $("nextRoundBtn").hidden = false;
        }
    }, 1500);
}

function nextRound() {
    $("characterSelection").style.display = "block";
    $("battlePanel").style.display = "none";
}

function showNameChoice() {
    $("winBanner").style.display = "none";
    $("nameChoicePopup").style.display = "flex";
}

function keepSameName() {
    $("nameChoicePopup").style.display = "none";
    resetGame();
}

function chooseNewName() {
    window.location.href = "title.html?changeName=true";
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    gameOver = false;

    updateScore();
    updatePlayerName();

    $("winBanner").style.display = "none";
    $("nameChoicePopup").style.display = "none";
    $("playerImg").src = "images/mystery.svg";
    $("computerImg").src = "images/mystery.svg";
    $("computerName").textContent = "COMPUTER";
    $("roundResult").textContent = "WAITING FOR BATTLE...";
    $("nextRoundBtn").hidden = true;

    $("characterSelection").style.display = "block";
    $("battlePanel").style.display = "none";
}

updatePlayerName();
updateScore();
$("battlePanel").style.display = "none";

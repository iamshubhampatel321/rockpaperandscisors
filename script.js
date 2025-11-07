let player = 0;
let computer = 0;
function startGame(button) {
    // Computer Random Choice
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);
    let computerChoice = choices[randomIndex];
    let el = document.getElementById("computerChoice");

    // Player Choice Selected
    const playerChoice = button.value;
    let result = document.getElementById("result");

    // Score Board

    // Score Board Display
    let computerScore = document.getElementById("computerScore");
    let playerScore = document.getElementById("playerScore");
    // Game Logic
    if (playerChoice === computerChoice) {
        result.innerHTML = "Its a Draw!";
    }
    else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        result.innerHTML = "Player Wins";
        player++;
        playerScore.innerHTML = player;
        console.log(player);

    }
    else {
        computer++;
        computerScore.innerHTML = computer;
        result.innerHTML = "Computer  Wins";
        el.innerHTML = `Computer Selected : ${choices[randomIndex]}`;
    };
}
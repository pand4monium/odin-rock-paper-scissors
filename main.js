//beginning of logic
let humanScore = 0;
let computerScore = 0;
let round = 1;


function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    return choices[Math.floor(3 * Math.random())];
}

function getHumanChoice() {
    return prompt("Choose between rock, paper or scissors.").toLowerCase();
}

function playRound(humanChoice, computerChoice) {
    console.log(humanChoice);
    console.log(computerChoice);
    const humanIndex = choiceToIndex(humanChoice);
    const computerIndex = choiceToIndex(computerChoice);

    if ((humanIndex - computerIndex + 3) % 3 === 1) {
        humanScore++;
        alert(`You win! ${humanChoice} beats ${computerChoice}`);
        return;
    } else if ((computerIndex - humanIndex + 3) % 3 === 1) {
        computerScore++;
        alert(`You lose! ${computerChoice} beats ${humanChoice}`);
        return;
    } else {
        alert("You draw, both chose " + humanChoice);
    }
}

function choiceToIndex(choice) {
    if (choice === "paper") {
        return 1;
    } else if (choice === "scissors") {
        return 2;
    } else {
        return 0;
    }
}

function startGame() {
    while (round <= 5) {
        alert(`Round ${round} begin`);
        playRound(getHumanChoice(), getComputerChoice());
        alert(`Round ${round} over \n Human: ${humanScore} \n Computer: ${computerScore}`);
        round++;
    }
}

// for bug fixing purpose:
startGame();

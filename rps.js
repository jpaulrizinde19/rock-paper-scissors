function getComputerChoice() {
    const choice = ['rock', 'paper', 'scissors'];
    return choice[Math.floor(Math.random() * choice.length)];
}
function getHumanChoice() {
    return prompt('Enter rock, paper or scissors');
}
function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === computerChoice) {
        return "It's a tie";
    }
    if (
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return `You win ${humanChoice} beats ${computerChoice}`;
    } else {
        return `You lose ${computerChoice} beats ${humanChoice}`;
    }
}
let humanScore = 0;
let computerScore = 0;
function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        const result = playRound(humanSelection, computerSelection);
        console.log(result);
        if(result.includes("win")) {
            humanScore++;
        }else if(result.includes("lose")) {
            computerScore++;
        }
        console.log(`Score: you ${humanScore} - ${computerScore} computer`);
    }
    if(humanScore > computerScore) {
        console.log('you win');
    }else if(computerScore > humanScore) {
        console.log('you lose');
    }else {
        console.log("it's a tie");
    }
}
playGame();
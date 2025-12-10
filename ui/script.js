const rock = document.getElementById('rock');
const paper =  document.getElementById('paper');
const scissors = document.getElementById('scissors');
const resetBtn = document.getElementById('reset');
const result = document.getElementById('result');
const scoreDisplay = document.getElementById('score');
const paragraph = document.querySelector('p');

rock.addEventListener('click', handleClick);
paper.addEventListener('click', handleClick);
scissors.addEventListener('click', handleClick);

function getComputerChoice() {
    const choice = ['rock', 'paper', 'scissors'];

    return choice[Math.floor(Math.random() * choice.length)];
}

function handleClick(event) {
    const humanChoice = event.target.value;
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        paragraph.innerHTML = "It's a tie";
    } else if (
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'paper' && computerChoice === 'rock') ||
        (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
        humanScore++;
        paragraph.innerHTML = `You win, ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        paragraph.innerHTML = `You lose, ${computerChoice} beats ${humanChoice}`;
    }
    scoreDisplay.innerHTML = `Score You ${humanScore} - ${computerScore} Computer`;
    if (humanScore === 5) {
        result.innerHTML += '<br>You won the game!';
        disableBtns();
        result.style.color = 'green';
    } else if (computerScore === 5) {
        result.innerHTML += '<br>You lost the game!';
        disableBtns();
        result.style.color = 'red';
    }
}

function disableBtns() {
    rock.disabled = true;
    paper.disabled = true;
    scissors.disabled = true;
}

function resetGame() {
    humanScore = 0;
    computerScore = 0;
    scoreDisplay.innerHTML = `Score You ${humanScore} - ${computerScore} Computer`;
    result.innerHTML = '';
    paragraph.innerHTML = '';
    rock.disabled = false;
    paper.disabled = false;
    scissors.disabled = false;
}

document.getElementById('reset').addEventListener('click', resetGame);
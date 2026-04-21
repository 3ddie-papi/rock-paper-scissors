

function getComputerChoice() {
  let random = Math.floor(Math.random() * 3);

  if (random == 0) {
    return "Rock";
  } else if (random == 1) {
    return "Paper";
  } else if (random == 2) {
    return "Scissors";
  }
}

function getHumanChoice() {
  let humanAnswer = prompt("Do you choose Rock or Paper or Scissors:");
  return humanAnswer;
}



let humanScore = 0;
let computerScore = 0;

function playGame() {
  

  function playRound(humanChoice, computerChoice) {
  let newHumanChoice = humanChoice.toLowerCase();
  let newComputerChoice = computerChoice.toLowerCase();
  
  if (newHumanChoice == "rock" && newComputerChoice == "paper") {
    computerScore++;
    console.log("You Lose😭 Paper beats Rock.");
  } else if (newHumanChoice == "paper" && newComputerChoice == "rock") {
    humanScore++;
    console.log("You Win🎰 Paper beats Rock.");
  } else if (newHumanChoice == "rock" && newComputerChoice == "scissors") {
    humanScore++;
    console.log("You Win🎰 Rock beats Scissors.");
  } else if (newHumanChoice =="scissors" && newComputerChoice == "rock") {
    computerScore++;
    console.log("You lose😭 Rock beats Scissors.");
  } else if (newHumanChoice == "paper" && newComputerChoice == "scissors") {
    computerScore++;
    console.log("You lose😭 Scissors beats Paper.");
  } else if (newHumanChoice == "scissors" && newComputerChoice == "paper") {
    humanScore++;
    console.log("You Win🎰 Scissors beats Paper");
  } else if (newHumanChoice == "rock" && newComputerChoice == "rock") {
    console.log("You Draw🥀 Rock draws with Rock");
  } else if (newHumanChoice == "paper" && newComputerChoice == "paper") {
    console.log("You Draw🥀 Paper draws with Paper");
  } else if (newHumanChoice == "scissors" && newComputerChoice == "scissors") {
    console.log("You Draw🥀 Scissors draws with Scissors");
  }
    
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
console.log(`Your score is: ${humanScore}`);
console.log(`Computer score is: ${computerScore}`);

}
for (let i = 1; i <= 5; i++) {
    playGame();
    
}


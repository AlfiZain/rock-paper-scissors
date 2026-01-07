function getCommputerChoice() {
  const random = Math.floor(Math.random() * 10);
  if (random <= 3) {
    return 'rock';
  } else if (random > 3 && random <= 6) {
    return 'paper';
  } else {
    return 'scissor';
  }
}

function getHumanChoice() {
  return prompt('Rock, paper or scissor?').toLowerCase();
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  let message = '';

  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      message = `Draw!, both choice is ${humanChoice}`;
    } else if (
      (humanChoice === 'rock' && computerChoice === 'scissor') ||
      (humanChoice === 'paper' && computerChoice === 'rock') ||
      (humanChoice === 'scissor' && computerChoice === 'paper')
    ) {
      message = `You win!, ${humanChoice} beats ${computerChoice}`;
      humanScore++;
    } else {
      message = `You lose!, ${computerChoice}  beats  ${humanChoice}`;
      computerScore++;
    }

    console.log(message);
    alert(message);
  }

  function getWinner() {
    for (let i = 0; i < 5; i++) {
      const humanSelection = getHumanChoice();
      const computerSelection = getCommputerChoice();

      playRound(humanSelection, computerSelection);
    }

    if (humanScore > computerScore) {
      message = 'Congratulations, You Win The Game!';
    } else if (humanScore < computerScore) {
      message = 'Sadly, You Lose The Game!';
    } else {
      message = 'The Game is Draw';
    }

    console.log(message);
    alert(message);
  }

  getWinner();
}

playGame();

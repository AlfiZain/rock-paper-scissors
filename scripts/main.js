function getComputerChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  return choices[Math.floor(Math.random() * choices.length)];
}

function playGame() {
  let playerScore = 0;
  let computerScore = 0;
  let message = '';

  const options = document.querySelectorAll('.player-options button');
  const messageEl = document.querySelector('#message');
  const playerScoreEl = document.querySelector('#playerScore');
  const computerScoreEl = document.querySelector('#computerScore');

  options.forEach((option) => {
    option.addEventListener('click', (e) => {
      if (playerScore === 5 || computerScore === 5) return;

      const playerChoice = e.target.id.toLowerCase();
      const computerChoice = getComputerChoice();

      playRound(playerChoice, computerChoice);
    });
  });

  function displayMessage(message) {
    messageEl.textContent = message;
  }

  function updateDisplayScore() {
    playerScoreEl.textContent = `Player Score: ${playerScore}`;
    computerScoreEl.textContent = `Computer Score: ${computerScore}`;
  }

  function checkWinner() {
    if (playerScore >= 5) {
      displayMessage('Congratulations, You Win The Game!');
    } else if (computerScore >= 5) {
      displayMessage('Sadly, You Lose The Game!');
    }
  }

  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      message = `Draw! Both chose ${humanChoice}`;
    } else if (
      (humanChoice === 'rock' && computerChoice === 'scissors') ||
      (humanChoice === 'paper' && computerChoice === 'rock') ||
      (humanChoice === 'scissors' && computerChoice === 'paper')
    ) {
      message = `You win!, ${humanChoice} beats ${computerChoice}`;
      playerScore++;
    } else {
      message = `You lose!, ${computerChoice} beats ${humanChoice}`;
      computerScore++;
    }

    displayMessage(message);
    updateDisplayScore();
    checkWinner();
  }
}

playGame();

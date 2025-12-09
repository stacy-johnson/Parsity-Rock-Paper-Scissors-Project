// Rock, Paper, Scissors Project

var getUserChoice = (userInput) => {
    userInput = userInput.toLowerCase();
    if (userInput === 'rock' || userInput === 'paper' || userInput === 'scissors' || userInput === 'bomb') {
        return userInput;
    } else {
        console.log('Error. Invalid input.');
        return userInput;
    }
}

var getComputerChoice = function () {
    var randomNumber = Math.floor(Math.random() * 3);
    console.log('the computer number is', randomNumber);
    var computerChoice = ''
    switch (randomNumber) {
        case 0:
            computerChoice = 'rock';
            break;
        case 1:
            computerChoice = 'paper';
            break;
        case 2:
            computerChoice = 'scissors';
            break;
    }
    console.log('The computer is playing', computerChoice);
    return computerChoice;
}


var determineWinner = (userChoice, computerChoice) => {
    if (userChoice === computerChoice) {
        return 'The game is a tie!';
    } else if (userChoice === 'bomb') {
        return `You chose bomb. The computer chose ${computerChoice}. You win.`
    } else if (userChoice === 'rock') {
        if (computerChoice === 'paper') {
            return 'You chose rock. The computer chose paper. The computer wins.';
        } else {
            return 'You chose rock. The computer chose scissors. You win.';
        }
    } else if (userChoice === 'paper') {
        if (computerChoice === 'scissors') {
            return 'You chose paper. The computer chose scissors. The computer wins.';
        } else {
            return 'You chose paper. The computer schose rock. You win';
        }
    } else if (userChoice === 'scissors') {
        if (computerChoice === 'rock') {
            return 'You chose scissors. The computer chose rock. The computer wins';
        } else {
            return 'You chose scissors. The computer chose paper. You win';
        }
    } else {
        return 'Please enter a valid selection to play.';
    }
}

var playGame = () => {
    var userChoice = getUserChoice('Bomb');
    var computerChoice = getComputerChoice();
    console.log(userChoice, computerChoice);
    console.log(determineWinner(userChoice, computerChoice));
}

playGame();

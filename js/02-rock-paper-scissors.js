function getUserChoice() {
    let userInput = String((prompt('Rock, paper, or scissors?'))).toLowerCase();
    console.log('You chose: ' + userInput)

    while (userInput !== 'rock' && userInput !== 'paper' && userInput !== 'scissors') {
        alert('You did not enter rock, paper, or scissors correctly. Please try again')
        userInput = prompt('Rock, paper, or scissors?').toLowerCase();
    }

    return userInput;
}

function getComputerChoice() {
    let compOptions = ['rock', 'paper', 'scissors'];
    let compChoice = Math.round(Math.random() * compOptions.length);

    if (compChoice === 0){
        console.log('Computer chose: rock')
        return 'rock';
    } else if (compChoice === 1) {
        console.log('Computer chose: paper')
        return 'paper'
    } else {
        console.log('Computer chose: scissors')
        return 'scissors'
    }
}

function rockPaperScissorsGame(userInput, compChoice, winStatus) {
    console.log('------- STARTING GAME NOW -------')
    if (
        (userInput === 'rock'       && compChoice === 'scissors') ||
        (userInput === 'paper'      && compChoice === 'rock') ||
        (userInput === 'scissors'   && compChoice === 'paper')) {

        return 'You won! Computer lost!'

    } else if (
        (userInput === 'rock'       && compChoice === 'paper') ||
        (userInput === 'paper'      && compChoice === 'scissors')  ||
        (userInput === 'scissors'   && compChoice === 'rock')) {

        return 'You lost! Computer won!'

    } else if (
        (userInput === 'rock'       && compChoice === 'rock') ||
        (userInput === 'scissors'   && compChoice === 'scissors') ||
        (userInput === 'paper'      && compChoice === 'paper')) {

        return 'Tied. Please play again.'
    }
}

function game() {
    userChoice = getUserChoice();
    computerChoice = getComputerChoice();

    let result = rockPaperScissorsGame(userChoice, computerChoice);
    alert(result)
    console.log('------- GAME ENDED -------')

    while (userChoice === computerChoice) {
        game();
    }
}

game();

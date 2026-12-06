let playerWins = 0;
let computerWins = 0;

function playGame(HumanOption, ComputerOption){
    switch(true) {
        case ComputerOption === HumanOption:
            alert("It's a draw!");
            break;
        case ComputerOption === 3 && HumanOption === 2:
            alert('Nice try next time...');
            ++computerWins;
            break;
        case ComputerOption === 3 && HumanOption === 1:
            alert('You WIN YAY!');
            ++playerWins;
            break;
        case ComputerOption === 2 && HumanOption === 3:
            alert('You WIN YAY!');
            ++playerWins;
            break;
        case ComputerOption === 2 && HumanOption === 1:
            alert('Nice try next time...');
            ++computerWins;
            break;
        case ComputerOption === 1 && HumanOption === 2:
            alert('You WIN YAY!');
            ++playerWins;
            break;
        case ComputerOption === 1 && HumanOption === 3:
            alert('Nice try next time...');
            ++computerWins;
            break;
        };
    };

function getComputerChoice(){
    let choiceEval = Math.random();
    let computerChoice = 0;
    switch(true){
    case choiceEval <= .33:
        // Rock
        computerChoice = 1;
        break;
    case choiceEval > .33 && choiceEval <= .66:
        // Paper
        computerChoice = 2;
        break;
    case choiceEval >.66:
        //Scissors
        computerChoice = 3;
        break;
    };
    return computerChoice;
};

function getHumanChoice(){
    let userInput = parseInt(prompt('Rock, Paper, Scissors! Pick 1, 2, or 3 respectively:'));
    while (userInput <= 0 || userInput > 3) {
        alert('Please type a number from 1 to 3');
        userInput = parseInt(prompt('Rock, Paper, Scissors! Pick 1, 2, or 3 respectively:'));
    }
    return userInput;
};


for (let rounds = 0; rounds < 5; rounds++){
    const user = getHumanChoice();
    const computer = getComputerChoice();
    playGame(user, computer);
}

if (playerWins > computerWins){
    alert('Player wins the game!');
}
else if (computerWins > playerWins){
    alert('The computer wins the game.');
}
else{
    alert('Its a draw to the end!');
}


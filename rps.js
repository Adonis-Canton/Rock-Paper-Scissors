let playerWins = 0;
let computerWins = 0;

function playGame(HumanOption){
    const ComputerOption = getComputerChoice();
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

function getComputerChoice(){let playerWins = 0;
let computerWins = 0;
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
    const userInput = document.querySelectorAll("button");
    userInput.forEach((input) => {
        input.addEventListener('click', function(e) {
            playGame(Number(e.currentTarget.value));
        })   
    });
};

getHumanChoice();
/*
if (playerWins > computerWins){
    alert('Player wins the game!');
}
else if (computerWins > playerWins){
    alert('The computer wins the game.');
}
else{
    alert('Its a draw to the end!');
}
*/

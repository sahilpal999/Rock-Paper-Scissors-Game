let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg p");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"]
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

const drawGame = () => {
    msg.innerText = "Game Draw! Try Again!";
    msg.parentElement.style.backgroundColor = "#081b31";

}

const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;

        msg.innerText = `You Won! Your ${userChoice} beats ${compChoice}`;
        msg.parentElement.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You Lost! ${compChoice} beats Your ${userChoice}`;
        msg.parentElement.style.backgroundColor = "red";


    }
}

playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if (userChoice === compChoice) {
        //drew game
        drawGame();
    } else {
        let userWin = true;

        if (userChoice === "rock") {
            //scissor,rock
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            //rock, Scissors
            userWin = compChoice === "scissors" ? false : true;
        } else if (userChoice === "scissors") {
            //rock, paper
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }

}



choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice)
    });
});
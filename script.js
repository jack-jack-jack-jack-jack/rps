// LOGIC
let humanScore = 0
let computerScore = 0

function getComputerChoice() {
    let randomNumber = Math.random()

    if (randomNumber < 0.33) {
        return "rock"
    } else if (randomNumber < 0.66) {
        return "paper"
    } else {
        return "scissors"
    }
}

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        commentary.textContent = "It's a draw!"
    } 
    else if (humanChoice === "rock" && computerChoice === "scissors") {
        commentary.textContent = "You win! Rock beats Scissors"
        humanScore++
    } 
    else if (humanChoice === "paper" && computerChoice === "rock") {
        commentary.textContent = "You win! Paper beats Rock"
        humanScore++
    } 
    else if (humanChoice === "scissors" && computerChoice === "paper") {
        commentary.textContent = "You win! Scissors beats Paper"
        humanScore++
    } 
    else {
        commentary.textContent = `You lose! ${computerChoice} beats ${humanChoice}`
        computerScore++
    }     

    scoreBoard.textContent = `Human ${humanScore} || Computer ${computerScore}`

    if (humanScore === 5) {
       commentary.textContent = "Game over! You win!"
        disableButtons()
    } else if (computerScore === 5) {
        commentary.textContent = "Game over! Computer wins!";
        disableButtons();
    }
}

// UI
const scoreBoard = document.querySelector(".scoreboard")
const btns = document.querySelectorAll("button")
const commentary = document.querySelector(".commentary")

btns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const getHumanChoice = btn.textContent.toLowerCase()
        playRound(getHumanChoice, getComputerChoice())
    })
}) 

function disableButtons() {
    btns.forEach((btn) => {
        btn.disabled = true
    })
}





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

function getHumanChoice() {
    let choice = prompt("Please choose either 'rock', 'paper' or 'scissors'").toLowerCase()
    return choice
}

function playGame() {

    let humanScore = 0
    let computerScore = 0

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log("It's a draw!")
        } 
        else if (humanChoice === "rock" && computerChoice === "scissors") {
            console.log("You win! Rock beats Scissors")
            humanScore++
        } 
        else if (humanChoice === "paper" && computerChoice === "rock") {
            console.log("You win! Paper beats Rock")
            humanScore++
        } 
        else if (humanChoice === "scissors" && computerChoice === "paper") {
            console.log("You win! Scissors beats Paper")
            humanScore++
        } 
        else {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
            computerScore++
        }
    }

    playRound(getHumanChoice(), getComputerChoice())
    playRound(getHumanChoice(), getComputerChoice())
    playRound(getHumanChoice(), getComputerChoice())
    playRound(getHumanChoice(), getComputerChoice())
    playRound(getHumanChoice(), getComputerChoice())

    console.log(`Final score: You ${humanScore} - Computer ${computerScore}`)

} 

playGame()
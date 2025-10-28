let humanScore = 0 , computerScore = 0;

function getComputerChoice(){
    let n =Math.floor(Math.random()*3);
    
    switch (n)
    {
        case 0:
            return "Rock";
            break;
        case 1:
            return "Paper";
            break;
        default:
            return "Scissors";
    }
}



function getHumanChoice(){
    let choice = event.target.textContent;
    return choice;
     
}


function playRound(humanChoice , computerChoice)
{
    document.getElementById("roundResult").innerText="You chose: "+humanChoice+", and the computer chose: "+computerChoice;
    if((computerChoice === "Paper") && (humanChoice === "Rock"))
    {
        computerScore++;
        document.getElementById("gameResult").innerText="The computer is the winner";
        document.getElementById("gameResult").style.color="red";
    }
    else if((computerChoice === "Rock") && (humanChoice === "Scissors"))
    {
        computerScore++;
        document.getElementById("gameResult").innerText="The computer is the winner";
        document.getElementById("gameResult").style.color="red";
    }
    else if((computerChoice === "Scissors") && (humanChoice === "Paper"))
    {
        computerScore++;
        document.getElementById("gameResult").innerText="The computer is the winner";
        document.getElementById("gameResult").style.color="red";
    }

    else if((computerChoice === "Rock") && (humanChoice === "Paper"))
    {
        humanScore++;
        document.getElementById("gameResult").innerText="You are the winner";
        document.getElementById("gameResult").style.color="green";
    }
    else if((computerChoice === "Paper") && (humanChoice === "Scissors"))
    {
        humanScore++;
        document.getElementById("gameResult").innerText="You are the winner";
        document.getElementById("gameResult").style.color="green";
    }
    else if((computerChoice === "Scissors") && (humanChoice === "Rock"))
    {
        humanScore++;
        document.getElementById("gameResult").innerText="You are the winner";
        document.getElementById("gameResult").style.color="green";
    }
    else
    {
        document.getElementById("gameResult").innerText="That is a tie!";
        document.getElementById("gameResult").style.color="rgb(200, 223, 71)";
    }
    document.getElementById("computerScore").innerText = "Computer: "+ computerScore;
    document.getElementById("humanScore").innerText = "Player: "+ humanScore;
    

}

function playGame(){
    
    
    playRound(getHumanChoice() , getComputerChoice());
}

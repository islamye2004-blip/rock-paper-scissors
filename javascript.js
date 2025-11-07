let humanScore = 0 , computerScore = 0;
document.querySelectorAll("button").forEach( (b) => b.addEventListener("click",() => playRound(b.innerText,getComputerChoice())));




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


function playRound(humanChoice , computerChoice)
{
    document.querySelector("#roundResult").innerText="You chose: "+humanChoice+", and the computer chose: "+computerChoice;
    if((computerChoice === "Paper") && (humanChoice === "Rock"))
    {
        computerScore++;
        document.querySelector("#gameResult").innerText="The computer is the winner";
        document.querySelector("#gameResult").style.color="red";
    }
    else if((computerChoice === "Rock") && (humanChoice === "Scissors"))
    {
        computerScore++;
        document.querySelector("#gameResult").innerText="The computer is the winner";
        document.querySelector("#gameResult").style.color="red";
    }
    else if((computerChoice === "Scissors") && (humanChoice === "Paper"))
    {
        computerScore++;
        document.querySelector("#gameResult").innerText="The computer is the winner";
        document.querySelector("#gameResult").style.color="red";
    }

    else if((computerChoice === "Rock") && (humanChoice === "Paper"))
    {
        humanScore++;
        document.querySelector("#gameResult").innerText="You are the winner";
        document.querySelector("#gameResult").style.color="green";
    }
    else if((computerChoice === "Paper") && (humanChoice === "Scissors"))
    {
        humanScore++;
        document.querySelector("#gameResult").innerText="You are the winner";
        document.querySelector("#gameResult").style.color="green";
    }
    else if((computerChoice === "Scissors") && (humanChoice === "Rock"))
    {
        humanScore++;
        document.querySelector("#gameResult").innerText="You are the winner";
        document.querySelector("#gameResult").style.color="green";
    }
    else
    {
        document.querySelector("#gameResult").innerText="That is a tie!";
        document.querySelector("#gameResult").style.color="rgb(200, 223, 71)";
    }
    document.querySelector("#computerScore").innerText = "Computer: "+ computerScore;
    document.querySelector("#humanScore").innerText = "Player: "+ humanScore;
    if(computerScore === 5){
        document.querySelector("#roundResult").innerText="The computer is the winner of the game";
        document.querySelectorAll("button").forEach( (b) => b.style.display = "none");

    }
    if(humanScore === 5){
         document.querySelector("#roundResult").innerText="You are the winner of the game";
         document.querySelectorAll("button").forEach( (b) => b.style.display = "none"); 

    }
    

}


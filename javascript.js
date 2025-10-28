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
    let choice = prompt("Choose Rock, Paper or Scissors: ");
    if ((choice != "Rock") && (choice !="Paper") && (choice !="Scissors"))
        {
            choice = getHumanChoice();

        } 
      
     return choice;
}

function playRound(humanChoice , computerChoice)
{
    console.log("You chose: "+humanChoice+", and the computer chose: "+computerChoice);
    if((computerChoice === "Paper") && (humanChoice === "Rock"))
    {
        computerScore++;
        console.log("The computer is the winner");
    }
    else if((computerChoice === "Rock") && (humanChoice === "Scissors"))
    {
        computerScore++;
        console.log("The computer is the winner");
    }
    else if((computerChoice === "Scissors") && (humanChoice === "Paper"))
    {
        computerScore++;
        console.log("The computer is the winner");
    }

    else if((computerChoice === "Rock") && (humanChoice === "Paper"))
    {
        humanScore++;
        console.log("You are the winner");
    }
    else if((computerChoice === "Paper") && (humanChoice === "Scissors"))
    {
        humanScore++;
        console.log("You are the winner");
    }
    else if((computerChoice === "Scissors") && (humanChoice === "Rock"))
    {
        humanScore++;
        console.log("You are the winner");
    }
    else
    {
        console.log("That is tie");
    }
    console.log("Your score: "+humanScore+" ,Comuter score: "+computerScore);

}


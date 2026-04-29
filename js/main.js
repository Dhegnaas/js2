// // console.log("hello world");
// // alert("hello world");
// // console.log(typeof "Deve");
// // console.log(typeof 42);
// // console.log(typeof true);
// // console.log(typeof null);
// // console.log(typeof undefined);

// const myVariable = "Mathematics";
// // string methods
// // 
// // console.log(myVariable.toUpperCase());
// // console.log("john,joe,deve".split(","));
// // console.log("Every good boy does fine".split(" "));

// // console.log("abdirahman".split(""));
// // console.log("Dave".charAt(Math.floor(Math.random() * 4)));
// // console.log("Dave".charAt(Math.floor(Math.random() * 4)));
// // console.log("Dave".charAt(Math.floor(Math.random() * 4)));
// // console.log("Dave".charAt(Math.floor(Math.random() * 4)));
// // let testScore =40;
// // let collegeScore = true;
// // let grade;

// // if (testScore >= 90 ) {
// //     grade = "A";
// // }else if (testScore >= 80) {
// //     grade = "B";
// // }else if (testScore >= 70) {
// //     grade = "C";
// // }else if (testScore >= 60) {
// //     grade = "D";
// // }else {
// //     if (collegeScore) {
// //         grade = "u";
// //     } else {
// //         grade = "F";
// //     }
// // }
// // console.log(grade);

// // let playerOne = "rock";
// // let computer = "paper";

// // switch (playerOne) {
// //   case computer:
// //     console.log("Tie game!");
// //     break;
// //   case "rock":
// //     if (computer === "paper") {
// //       console.log("computer wins!");
// //     } else {
// //       console.log("playerOne wins!");
// //     }
// //     break;
// //   case "paper":
// //     if (computer === "scissors") {
// //       console.log("computer wins!");
// //     } else {
// //       console.log("playerOne wins!");
// //     }
// //     break;
// //   default:
// //     if (computer === "rock") {
// //       console.log("computer wins!");
// //     } else {
// //       console.log("playerOne wins!");
// //     }
// // }
// alert("hello world");
// // user input
// // let myBoolean = confirm("ok ===> true, cancel ===> false");
// // console.log(myBoolean);
// let name = prompt("what is your name?");
// console.log(name ?? "you did not enter a name");

// Your First Interactive Game
let playGame = confirm("Shall we play rock, paper, or scissors?");
if (playGame) {
    // play
    let playerChoice = prompt("Please enter rock, paper, or scissors.");
    
    if (playerChoice) {
        let playerOne = playerChoice.trim().toLowerCase();

        if (
            playerOne === "rock" ||
            playerOne === "paper" ||
            playerOne === "scissors"
        ) {

            let computerChoice = Math.floor(Math.random() * 3 + 1);

            let computer =
                computerChoice === 1
                    ? "rock"
                    : computerChoice === 2
                    ? "paper"
                    : "scissors";

            let result =
                playerOne === computer
                    ? "Tie game!"
                    : playerOne === "rock" && computer === "paper"
                    ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
                    : playerOne === "paper" && computer === "scissors"
                    ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
                    : playerOne === "scissors" && computer === "rock"
                    ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
                    : `playerOne: ${playerOne}\nComputer: ${computer}\nplayerOne wins!`;

            alert(result);

            let playAgain = confirm("Play Again?");
            playAgain ? location.reload() : alert("Ok, thanks for playing.");
        } else {
            alert("You didn't enter rock, paper, or scissors.");
        }
    } else {
        alert("I guess you changed your mind. Maybe next time.");
    }
} else {
    alert("Ok, maybe next time.");
}
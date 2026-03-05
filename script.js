const cells = document.querySelectorAll(".cell");
const restartBtn = document.getElementById("restartBtn");

let board = ["","","","","","","","",""];
let player = "X";
let computer = "O";
let gameActive = true;

let playerScore = 0;
let computerScore = 0;

const winPatterns = [
[0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]
];

cells.forEach(cell=>{
cell.addEventListener("click",playerMove);
});

function playerMove(e){

let index = e.target.dataset.index;

if(board[index] !== "" || !gameActive) return;

board[index] = player;
e.target.textContent = player;

if(checkWinner(player)){
playerScore++;
document.getElementById("playerScore").textContent = playerScore;
alert("Player Wins!");
gameActive=false;
return;
}

if(boardFull()){
alert("Draw!");
gameActive=false;
return;
}

setTimeout(computerMove,500);
}

function computerMove(){

let empty = [];

board.forEach((val,i)=>{
if(val==="") empty.push(i);
});

let randomIndex = empty[Math.floor(Math.random()*empty.length)];

board[randomIndex] = computer;
cells[randomIndex].textContent = computer;

if(checkWinner(computer)){
computerScore++;
document.getElementById("computerScore").textContent = computerScore;
alert("Computer Wins!");
gameActive=false;
return;
}

if(boardFull()){
alert("Draw!");
gameActive=false;
}
}

function checkWinner(playerSymbol){

return winPatterns.some(pattern=>{
return pattern.every(index=>{
return board[index] === playerSymbol;
});
});

}

function boardFull(){
return board.every(cell=>cell!=="");
}

restartBtn.addEventListener("click",restartGame);

function restartGame(){

board = ["","","","","","","","",""];

cells.forEach(cell=>{
cell.textContent="";
});

gameActive = true;

}
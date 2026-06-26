const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

const winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function handleCellClick() {

    const index = this.dataset.index;

    if(board[index] !== "" || !gameActive){
        return;
    }

    board[index] = currentPlayer;
    this.textContent = currentPlayer;
    this.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}

function checkWinner(){

    let winner = false;

    winConditions.forEach(condition => {

        const a = board[condition[0]];
        const b = board[condition[1]];
        const c = board[condition[2]];

        if(a === "" || b === "" || c === ""){
            return;
        }

        if(a === b && b === c){

            winner = true;

            cells[condition[0]].classList.add("win");
            cells[condition[1]].classList.add("win");
            cells[condition[2]].classList.add("win");

        }

    });

    if(winner){

        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
        gameActive = false;
        return;

    }

    if(!board.includes("")){

        statusText.textContent = "🤝 Match Draw!";
        gameActive = false;
        return;

    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;

}

function restartGame(){

    board = ["","","","","","","","",""];

    currentPlayer = "X";

    gameActive = true;

    statusText.textContent = "Player X's Turn";

    cells.forEach(cell=>{

        cell.textContent = "";
        cell.classList.remove("x");
        cell.classList.remove("o");
        cell.classList.remove("win");

    });

}

cells.forEach(cell=>{

    cell.addEventListener("click",handleCellClick);

});

restartBtn.addEventListener("click",restartGame);
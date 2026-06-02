const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector(".status");
const restartBtn = document.querySelector(".restart-btn");

const xScoreElement = document.getElementById("x-score");
const oScoreElement = document.getElementById("o-score");

const resetScoreBtn = document.getElementById("resetScore");
const gameMode = document.getElementById("gameMode");

let currentPlayer = "X";
let gameActive = true;

let xScore = 0;
let oScore = 0;

let board = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

// Add click events
cells.forEach((cell, index) => {
    cell.addEventListener("click", () => handleCellClick(index));
});

// Restart game
restartBtn.addEventListener("click", restartGame);

// Reset scores
resetScoreBtn.addEventListener("click", () => {
    xScore = 0;
    oScore = 0;

    xScoreElement.textContent = "0";
    oScoreElement.textContent = "0";
});

function handleCellClick(index) {

    if (!gameActive || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;

    if (checkWinner()) {

        if (currentPlayer === "X") {
            xScore++;
            xScoreElement.textContent = xScore;
        } else {
            oScore++;
            oScoreElement.textContent = oScore;
        }

        statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "🤝 Match Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer} Turn`;

    if (
        gameMode &&
        gameMode.value === "ai" &&
        currentPlayer === "O" &&
        gameActive
    ) {
        setTimeout(aiMove, 500);
    }
}

function aiMove() {

    let emptyCells = [];

    board.forEach((value, index) => {
        if (value === "") {
            emptyCells.push(index);
        }
    });

    if (emptyCells.length === 0) return;

    const randomMove =
        emptyCells[Math.floor(Math.random() * emptyCells.length)];

    board[randomMove] = "O";
    cells[randomMove].textContent = "O";

    if (checkWinner()) {
        oScore++;
        oScoreElement.textContent = oScore;

        statusText.textContent = "🎉 Player O Wins!";
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "🤝 Match Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = "X";
    statusText.textContent = "Player X Turn";
}

function checkWinner() {

    for (let condition of winningConditions) {

        const [a, b, c] = condition;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            cells[a].style.backgroundColor = "#90EE90";
            cells[b].style.backgroundColor = "#90EE90";
            cells[c].style.backgroundColor = "#90EE90";

            return true;
        }
    }

    return false;
}

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameActive = true;

    statusText.textContent = "Player X Turn";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.style.backgroundColor = "#f5f5f5";
    });
}
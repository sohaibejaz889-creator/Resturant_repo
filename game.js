<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Tic Tac Toe</title>
  <style>
    body {
        background: #6677cc;
        margin: 0;
        font-family: Arial, sans-serif;
    }
    .container {
        background-color: #8e96cc;
        width: 320px;
        margin: 40px auto;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 0 10px rgba(3,4,6,0.9);
        text-align: center;
    }
    h1, h3 {
        color: white;
        margin: 10px 0;
    }
    .status {
        font-size: 18px;
        margin-bottom: 10px;
        color: #fff;
    }
    .board {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
        margin: 20px 0;
    }
    .cell {
        width: 90px;
        height: 90px;
        background-color: #fff;
        font-size: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 10px;
        cursor: pointer;
    }
    .new-btn {
        padding: 10px 20px;
        font-size: 16px;
        background: #0047ab;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
    }
    .new-btn:hover {
        background: #002d75;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Tic Tac Toe</h1>
    <h3 class="status" id="statusText">Player X's Turn</h3>
    <div class="board" id="gameBoard">
      <!-- 9 cells will be created here by JS -->
    </div>
    <button class="new-btn" onclick="restartGame()">New Game</button>
  </div>

  <script>
    const board = document.getElementById("gameBoard");
    const statusText = document.getElementById("statusText");

    let currentPlayer = "X";
    let gameActive = true;
    let cells = ["", "", "", "", "", "", "", "", ""];

    function createBoard() {
      board.innerHTML = "";
      for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.setAttribute("data-index", i);
        cell.addEventListener("click", handleClick);
        board.appendChild(cell);
      }
    }

    function handleClick(e) {
      const index = e.target.getAttribute("data-index");

      if (cells[index] !== "" || !gameActive) return;

      cells[index] = currentPlayer;
      e.target.textContent = currentPlayer;

      if (checkWinner()) {
        statusText.textContent = `Player ${currentPlayer} Wins!`;
        gameActive = false;
      } else if (!cells.includes("")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
      } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = `Player ${currentPlayer}'s Turn`;
      }
    }

    function checkWinner() {
      const winCombos = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
      ];
      return winCombos.some(pattern => {
        const [a, b, c] = pattern;
        return cells[a] && cells[a] === cells[b] && cells[b] === cells[c];
      });
    }

    function restartGame() {
      currentPlayer = "X";
      gameActive = true;
      cells = ["", "", "", "", "", "", "", "", ""];
      statusText.textContent = `Player ${currentPlayer}'s Turn`;
      createBoard();
    }

    // Start the game initially
    createBoard();
  </script>
</body>
</html>


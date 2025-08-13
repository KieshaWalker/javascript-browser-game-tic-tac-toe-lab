
/*-------------------------------- Constants --------------------------------*/

const winningCombos = [ 
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

/*---------------------------- Variables (state) ----------------------------*/
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true;
let turn = 0;
let winner = '';
let tie = false;




/*------------------------ Cached Element References ------------------------*/



const squareEls = document.querySelectorAll(".sqr");
const messageEl = document.getElementById("message");
const resetBtn = document.getElementById("reset");

console.log(squareEls, messageEl);

/*-------------------------------- Functions --------------------------------*/

function init() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  isGameActive = true;
  turn = 0;
  winner = '';
  tie = false;
  render();
}

function render() {
  updateBoard();
  updateMessage();
}



/* In the updateBoard function, loop over board and for each element:
Use the current index of the iteration to access the corresponding square in the squareEls.
Style that square however you wish, dependent on the value contained in the 
current cell being iterated over ('X', 'O', or ''). 
To keep it simple, start by just putting a letter in each square depending on the value
 of each cell. 
*/
function updateBoard() {
  board.forEach((cell, index) => {
    squareEls[index].textContent = cell;
  });
}



function updateMessage() {
  if (!winner && !tie) {
    messageEl.textContent = `It's ${currentPlayer}'s turn`;
  } else if (winner) {
    messageEl.textContent = `Player ${winner} wins!`;
  } else if (tie) {
    messageEl.textContent = "It's a tie!";
  }
}

function placePiece(squareIndex) {
  if (board[squareIndex] || !isGameActive) return;

  board[squareIndex] = currentPlayer;
  turn++;
  checkForWinner();
  if (!winner && !tie) switchPlayerTurn();
  render();
  console.log(`Placed ${currentPlayer} at square ${squareIndex}`);
}

function handleClick(event) {
  const squareIndex = parseInt(event.target.id);
  placePiece(squareIndex);
  console.log(`Square clicked: ${squareIndex}`);
}


function checkForWinner() {
  for (let combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      winner = board[a];
      isGameActive = false;
      return;
    }
  }

if (!board.includes("") && !winner) {
    tie = true;
    isGameActive = false;
  }
  console.log(`Winner: ${winner}, Tie: ${tie}`);
}

function switchPlayerTurn() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  console.log(`Current player is now: ${currentPlayer}`);
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  isGameActive = true;
  turn = 0;
  winner = '';
  tie = false;
  render();
}

/*----------------------------- Event Listeners -----------------------------*/

squareEls.forEach(square => {
  square.addEventListener("click", handleClick);
});

resetBtn.addEventListener("click", resetGame);




init();

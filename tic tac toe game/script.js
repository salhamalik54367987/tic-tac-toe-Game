const boxes = document.querySelectorAll(".cell");
const resetButton = document.getElementById("restartButton");
const newGameButton = document.getElementById("newButton");
const msgContainer = document.getElementById("msgContainer");
const msg = document.getElementById("message");

let turnO = true; // player O starts

const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetGame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
};

boxes.forEach((cell) => {
  cell.addEventListener("click", () => {
    if (turnO) {
      cell.innerText = "O";
      turnO = false;
    } else {
      cell.innerText = "X";
      turnO = true;
    }
    cell.disabled = true;
    checkWin();
  });
});

const disableBoxes = () => {
  boxes.forEach((cell) => (cell.disabled = true));
};

const enableBoxes = () => {
  boxes.forEach((cell) => {
    cell.disabled = false;
    cell.innerText = "";
  });
};

const showWinner = (winner) => {
  msg.innerText = `${winner} wins!`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const checkWin = () => {
  for (let pattern of winPatterns) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
      showWinner(pos1);
      return;
    }
  }
};

// button actions
newGameButton.addEventListener("click", resetGame);
resetButton.addEventListener("click", resetGame);

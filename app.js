import { createGame, makeMove } from "./game.js";

const boardElement = document.querySelector("#board");
const statusElement = document.querySelector("#game-status");
const roundElement = document.querySelector("#round-number");
const scoreXElement = document.querySelector("#score-x");
const scoreOElement = document.querySelector("#score-o");
const state = {
  game: createGame(),
  round: 1,
  scores: { X: 0, O: 0 },
};

function render() {
  boardElement.querySelectorAll("[data-cell]").forEach((cell) => {
    const index = Number(cell.dataset.cell);
    const mark = state.game.board[index];
    cell.textContent = mark === "X" ? "×" : mark === "O" ? "○" : "";
    cell.classList.toggle("is-x", mark === "X");
    cell.classList.toggle("is-o", mark === "O");
    cell.disabled =
      Boolean(mark) || Boolean(state.game.winner) || state.game.isDraw;
    cell.setAttribute(
      "aria-label",
      `Row ${Math.floor(index / 3) + 1}, column ${(index % 3) + 1}, ${mark ?? "empty"}`,
    );
  });

  statusElement.textContent = state.game.winner
    ? `${state.game.winner} wins this round!`
    : state.game.isDraw
      ? "It's a draw!"
      : `${state.game.currentPlayer}'s turn`;
  statusElement.dataset.player = state.game.currentPlayer.toLowerCase();
  roundElement.textContent = String(state.round).padStart(2, "0");
  scoreXElement.textContent = String(state.scores.X);
  scoreOElement.textContent = String(state.scores.O);
}

boardElement.addEventListener("click", (event) => {
  const cell = event.target.closest("[data-cell]");
  if (!cell || cell.disabled) return;

  const nextGame = makeMove(state.game, Number(cell.dataset.cell));
  if (nextGame === state.game) return;

  if (nextGame.winner) state.scores[nextGame.winner] += 1;
  state.game = nextGame;
  render();
});

document.querySelector("#new-round").addEventListener("click", () => {
  state.game = createGame();
  state.round += 1;
  render();
});

document.querySelector("#reset-scores").addEventListener("click", () => {
  state.scores = { X: 0, O: 0 };
  render();
});

render();

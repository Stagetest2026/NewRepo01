export const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function createGame() {
  return {
    board: Array(9).fill(null),
    currentPlayer: "X",
    winner: null,
    isDraw: false,
    moveCount: 0,
  };
}

export function makeMove(game, index) {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= game.board.length ||
    game.board[index] !== null ||
    game.winner !== null ||
    game.isDraw
  ) {
    return game;
  }

  const board = [...game.board];
  board[index] = game.currentPlayer;
  const winningLine = WINNING_LINES.find(([first, second, third]) =>
    [board[first], board[second], board[third]].every(
      (cell) => cell === game.currentPlayer,
    ),
  );
  const winner = winningLine ? game.currentPlayer : null;
  const moveCount = game.moveCount + 1;
  const isDraw = winner === null && moveCount === board.length;

  return {
    board,
    currentPlayer:
      winner || isDraw
        ? game.currentPlayer
        : game.currentPlayer === "X"
          ? "O"
          : "X",
    winner,
    isDraw,
    moveCount,
  };
}

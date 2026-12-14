import assert from "node:assert/strict";
import test from "node:test";
import { createGame, makeMove } from "../game.js";

function play(game, moves) {
  return moves.reduce((current, index) => makeMove(current, index), game);
}

test("starts with an empty board and X to move", () => {
  const game = createGame();
  assert.deepEqual(game.board, Array(9).fill(null));
  assert.equal(game.currentPlayer, "X");
  assert.equal(game.winner, null);
  assert.equal(game.isDraw, false);
});

test("alternates turns and records moves without mutating the previous game", () => {
  const start = createGame();
  const afterX = makeMove(start, 4);
  const afterO = makeMove(afterX, 0);

  assert.equal(start.board[4], null);
  assert.equal(afterX.board[4], "X");
  assert.equal(afterX.currentPlayer, "O");
  assert.equal(afterO.board[0], "O");
  assert.equal(afterO.currentPlayer, "X");
  assert.equal(afterO.moveCount, 2);
});

test("detects a win and prevents moves after the round ends", () => {
  const game = play(createGame(), [0, 3, 1, 4, 2]);
  assert.equal(game.winner, "X");
  assert.equal(game.isDraw, false);
  assert.equal(makeMove(game, 8), game);
});

test("recognizes a draw when all nine squares are filled without a winner", () => {
  const game = play(createGame(), [0, 1, 2, 4, 3, 5, 7, 6, 8]);
  assert.equal(game.winner, null);
  assert.equal(game.isDraw, true);
  assert.equal(game.moveCount, 9);
  assert.equal(makeMove(game, 8), game);
});

test("ignores occupied squares and invalid positions", () => {
  const game = makeMove(createGame(), 4);
  assert.equal(makeMove(game, 4), game);
  assert.equal(makeMove(game, -1), game);
  assert.equal(makeMove(game, 9), game);
  assert.equal(makeMove(game, 1.5), game);
});

test("finds wins in rows, columns, and both diagonals", () => {
  const winningMoves = [
    [0, 3, 1, 4, 2],
    [0, 1, 3, 4, 6],
    [0, 1, 4, 2, 8],
    [2, 0, 4, 1, 6],
  ];

  for (const moves of winningMoves) {
    assert.equal(play(createGame(), moves).winner, "X");
  }
});

# XO Club

A small, two-player Tic-Tac-Toe game. Take turns placing X and O, play through a win or draw, keep a score across rounds, and reset the board whenever you like. Scores last only until the page is refreshed.

## Requirements

- Node.js 22 or newer
- Python 3 (for the simple local static-file server)

## Commands

```sh
npm install
npm start       # http://localhost:3000
npm test
npm run lint
npm run format:check
npm run build
npm run check   # all checks above except start
```

The build command checks JavaScript syntax; the game is served directly as static HTML, CSS, and JavaScript without a bundler. Board logic is covered by Node's built-in test runner.

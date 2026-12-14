import { createCalculator } from './calculator.js';

const calculator = createCalculator();
const display = document.querySelector('#display');
const expression = document.querySelector('#expression');
const keypad = document.querySelector('.keypad');
const operatorSymbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };

function render() {
  const state = calculator.getState();
  display.textContent = state.error ?? state.display;
  expression.textContent = state.operator
    ? `${state.storedValue} ${operatorSymbols[state.operator]}`
    : state.justEvaluated
      ? 'Result'
      : '';
  display.dataset.error = state.error ? 'true' : 'false';
}

function dispatch(action, value) {
  switch (action) {
    case 'digit':
      calculator.enterDigit(value);
      break;
    case 'operator':
      calculator.applyOperator(value);
      break;
    case 'decimal':
      calculator.enterDecimal();
      break;
    case 'equals':
      calculator.equals();
      break;
    case 'clear':
      calculator.clear();
      break;
    case 'delete':
      calculator.deleteLast();
      break;
    case 'sign':
      calculator.toggleSign();
      break;
    default:
      return;
  }
  render();
}

keypad.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.dataset.digit !== undefined) {
    dispatch('digit', button.dataset.digit);
  } else if (button.dataset.operator) {
    dispatch('operator', button.dataset.operator);
  } else if (button.dataset.action) {
    dispatch(button.dataset.action);
  }
});

window.addEventListener('keydown', (event) => {
  if (/^\d$/.test(event.key)) dispatch('digit', event.key);
  else if (['+', '-', '*', '/'].includes(event.key)) dispatch('operator', event.key);
  else if (event.key === '.' || event.key === ',') dispatch('decimal');
  else if (event.key === 'Enter' || event.key === '=') dispatch('equals');
  else if (event.key === 'Backspace') dispatch('delete');
  else if (event.key === 'Escape' || event.key === 'Delete') dispatch('clear');
  else return;

  event.preventDefault();
});

render();

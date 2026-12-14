import assert from 'node:assert/strict';
import test from 'node:test';
import { createCalculator } from '../src/calculator.js';

function enter(calculator, digits) {
  for (const digit of digits) calculator.enterDigit(digit);
}

test('performs all four basic operations', () => {
  const cases = [
    ['+', '9'],
    ['-', '3'],
    ['*', '18'],
    ['/', '2'],
  ];

  for (const [operator, expected] of cases) {
    const calculator = createCalculator();
    enter(calculator, '6');
    calculator.applyOperator(operator);
    enter(calculator, '3');
    assert.equal(calculator.equals().display, expected);
  }
});

test('chains operations using the current result', () => {
  const calculator = createCalculator();
  enter(calculator, '2');
  calculator.applyOperator('+');
  enter(calculator, '3');
  calculator.applyOperator('*');
  enter(calculator, '4');
  assert.equal(calculator.equals().display, '20');
});

test('supports decimals and removes insignificant floating point noise', () => {
  const calculator = createCalculator();
  calculator.enterDigit('0');
  calculator.enterDecimal();
  enter(calculator, '1');
  calculator.applyOperator('+');
  calculator.enterDigit('0');
  calculator.enterDecimal();
  enter(calculator, '2');
  assert.equal(calculator.equals().display, '0.3');
});

test('shows a recoverable error when dividing by zero', () => {
  const calculator = createCalculator();
  enter(calculator, '9');
  calculator.applyOperator('/');
  calculator.enterDigit('0');

  assert.equal(calculator.equals().error, 'Cannot divide by zero');
  assert.equal(calculator.enterDigit('4').display, '4');
  assert.equal(calculator.getState().error, null);
});

test('clear, delete, and sign toggle update the current entry', () => {
  const calculator = createCalculator();
  enter(calculator, '123');
  assert.equal(calculator.deleteLast().display, '12');
  assert.equal(calculator.toggleSign().display, '-12');
  assert.equal(calculator.clear().display, '0');
});

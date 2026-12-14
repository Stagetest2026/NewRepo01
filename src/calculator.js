const OPERATORS = new Set(['+', '-', '*', '/']);

export function createCalculator() {
  let state = {
    display: '0',
    storedValue: null,
    operator: null,
    waitingForOperand: false,
    justEvaluated: false,
    error: null,
  };

  function snapshot() {
    return { ...state };
  }

  function reset() {
    state = {
      display: '0',
      storedValue: null,
      operator: null,
      waitingForOperand: false,
      justEvaluated: false,
      error: null,
    };
    return snapshot();
  }

  function enterDigit(digit) {
    if (!/^\d$/.test(digit)) return snapshot();
    if (state.error) reset();

    if (state.waitingForOperand || state.justEvaluated) {
      state.display = digit;
      state.waitingForOperand = false;
      state.justEvaluated = false;
      return snapshot();
    }

    if (state.display.replace('-', '').replace('.', '').length >= 12) return snapshot();
    state.display = state.display === '0' ? digit : `${state.display}${digit}`;
    return snapshot();
  }

  function enterDecimal() {
    if (state.error) reset();
    if (state.waitingForOperand || state.justEvaluated) {
      state.display = '0.';
      state.waitingForOperand = false;
      state.justEvaluated = false;
    } else if (!state.display.includes('.')) {
      state.display = `${state.display}.`;
    }
    return snapshot();
  }

  function calculate(left, right, operator) {
    switch (operator) {
      case '+':
        return left + right;
      case '-':
        return left - right;
      case '*':
        return left * right;
      case '/':
        return right === 0 ? null : left / right;
      default:
        return null;
    }
  }

  function formatResult(value) {
    if (!Number.isFinite(value)) return null;
    return Number(value.toPrecision(12)).toString();
  }

  function applyOperator(operator) {
    if (!OPERATORS.has(operator) || state.error) return snapshot();

    const input = Number(state.display);
    if (state.operator && state.storedValue !== null && !state.waitingForOperand) {
      const result = calculate(state.storedValue, input, state.operator);
      const formatted = result === null ? null : formatResult(result);
      if (formatted === null) {
        state = {
          ...state,
          display: '0',
          storedValue: null,
          operator: null,
          error: 'Cannot divide by zero',
        };
        return snapshot();
      }
      state.display = formatted;
      state.storedValue = result;
    } else if (state.storedValue === null || state.justEvaluated) {
      state.storedValue = input;
    }

    state.operator = operator;
    state.waitingForOperand = true;
    state.justEvaluated = false;
    return snapshot();
  }

  function equals() {
    if (!state.operator || state.storedValue === null || state.error) return snapshot();

    const result = calculate(state.storedValue, Number(state.display), state.operator);
    const formatted = result === null ? null : formatResult(result);
    if (formatted === null) {
      state = {
        ...state,
        display: '0',
        storedValue: null,
        operator: null,
        waitingForOperand: false,
        error: 'Cannot divide by zero',
      };
      return snapshot();
    }

    state.display = formatted;
    state.storedValue = null;
    state.operator = null;
    state.waitingForOperand = false;
    state.justEvaluated = true;
    return snapshot();
  }

  function deleteLast() {
    if (state.error) return reset();
    if (state.waitingForOperand || state.justEvaluated) return snapshot();
    state.display = state.display.length > 1 ? state.display.slice(0, -1) : '0';
    if (state.display === '-' || state.display === '') state.display = '0';
    return snapshot();
  }

  function toggleSign() {
    if (state.error || state.display === '0') return snapshot();
    state.display = state.display.startsWith('-')
      ? state.display.slice(1)
      : `-${state.display}`;
    state.justEvaluated = false;
    return snapshot();
  }

  return {
    clear: reset,
    deleteLast,
    enterDecimal,
    enterDigit,
    equals,
    getState: snapshot,
    toggleSign,
    applyOperator,
  };
}

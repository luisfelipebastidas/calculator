"strict";

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

// Values for the pending calculation
let firstNumber = null;
let operator = null;
let secondNumber = null;

// Use the operator to choose which arithmetic function to call
function operate(a, symbol, b) {
  if (symbol === "+") {
    return add(a, b);
  } else if (symbol === "-") {
    return subtract(a, b);
  } else if (symbol === "*") {
    return multiply(a, b);
  } else if (symbol === "/") {
    return divide(a, b);
  }
}

// Round for display while keeping full precision for calculations.
function formatForDisplay(value) {
  if (typeof value === "number") {
    return Number(value.toFixed(2));
  }

  return value;
}

const digitButtons = document.querySelectorAll(".digit");
const display = document.querySelector(".display");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector(".equals");
const clearButton = document.querySelector(".clear");

// Build and display the number being entered
digitButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const digit = button.textContent;

    if (operator === null) {
      firstNumber = firstNumber === null ? digit : firstNumber + digit;
      display.textContent = firstNumber;
    } else {
      secondNumber = secondNumber === null ? digit : secondNumber + digit;
      display.textContent = `${formatForDisplay(firstNumber)} ${operator} ${secondNumber}`;
    }
  });
});

// Remember which operation the user wants to perform
operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (firstNumber !== null) {
      if (secondNumber !== null) {
        firstNumber = operate(
          Number(firstNumber),
          operator,
          Number(secondNumber),
        );
        secondNumber = null;
      }
      operator = button.textContent;
      display.textContent = `${formatForDisplay(firstNumber)} ${operator}`;
    }
  });
});

// Show the result only after the user enters a complete calculation.
equalsButton.addEventListener("click", () => {
  if (secondNumber === null) return;

  const result = operate(Number(firstNumber), operator, Number(secondNumber));

  display.textContent = formatForDisplay(result);
});

//Reset calculator on clear
clearButton.addEventListener("click", () => {
  firstNumber = null;
  operator = null;
  secondNumber = null;
  display.textContent = 0;
});

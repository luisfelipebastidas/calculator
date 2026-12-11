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
let justPressedEquals = false;

const divisionByZeroMessages = [
  "Nice try, buddy. You can't divide by zero.",
  "Dividing by zero? Bold of you.",
  "Yeah, right. Try dividing by something other than zero.",
  "Math called. Division by zero is still undefined.",
  "Zero as the divisor? I'll pretend I didn't see that.",
];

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

function resetCalculation() {
  firstNumber = null;
  operator = null;
  secondNumber = null;
  justPressedEquals = false;
}

// Check for division by zero before evaluating a complete calculation.
function calculateOperation() {
  const numericSecondNumber = Number(secondNumber);

  if (operator === "/" && numericSecondNumber === 0) {
    const messageIndex = Math.floor(
      Math.random() * divisionByZeroMessages.length,
    );
    resetCalculation();
    display.textContent = divisionByZeroMessages[messageIndex];
    return null;
  }

  return operate(Number(firstNumber), operator, numericSecondNumber);
}

// Build and display the number being entered
digitButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const digit = button.textContent;

    // A digit after equals starts a new calculation.
    if (justPressedEquals) {
      resetCalculation();
    }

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
        const result = calculateOperation();
        if (result === null) return;

        firstNumber = result;
        secondNumber = null;
      }
      operator = button.textContent;
      justPressedEquals = false;
      display.textContent = `${formatForDisplay(firstNumber)} ${operator}`;
    }
  });
});

// Show the result only after the user enters a complete calculation.
equalsButton.addEventListener("click", () => {
  if (secondNumber === null) return;

  const result = calculateOperation();
  if (result === null) return;

  firstNumber = result;
  operator = null;
  secondNumber = null;
  justPressedEquals = true;
  display.textContent = formatForDisplay(result);
});

// Reset calculator on clear
clearButton.addEventListener("click", () => {
  resetCalculation();
  display.textContent = 0;
});

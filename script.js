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
let showingResult = false;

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

const numberInputButtons = document.querySelectorAll(".digit");
const decimalButton = document.querySelector(".decimal");
const display = document.querySelector(".display");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector(".equals");
const backspaceButton = document.querySelector(".backspace");
const clearButton = document.querySelector(".clear");

function resetCalculation() {
  firstNumber = null;
  operator = null;
  secondNumber = null;
  showingResult = false;
  decimalButton.disabled = false;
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

function getCurrentNumber() {
  return operator === null ? firstNumber : secondNumber;
}

// Keep the display and decimal button in sync with the edited number.
function updateCurrentNumber(numberText) {
  const savedNumber = numberText === "" ? null : numberText;

  if (operator === null) {
    firstNumber = savedNumber;
    display.textContent = firstNumber ?? "0";
  } else {
    secondNumber = savedNumber;
    const expression = `${formatForDisplay(firstNumber)} ${operator}`;
    display.textContent =
      secondNumber === null ? expression : `${expression} ${secondNumber}`;
  }

  decimalButton.disabled = numberText.includes(".");
}

// Build and display the number being entered
numberInputButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const buttonText = button.textContent;

    // A digit or decimal point after equals starts a new calculation.
    if (showingResult) {
      resetCalculation();
    }

    const currentNumber = getCurrentNumber() ?? "";

    if (buttonText === "." && currentNumber.includes(".")) return;

    const updatedNumber =
      currentNumber === "" && buttonText === "." ? "0." : currentNumber + buttonText;

    updateCurrentNumber(updatedNumber);
  });
});

// Remove the last character from the number being entered.
backspaceButton.addEventListener("click", () => {
  const currentNumber = getCurrentNumber();
  if (showingResult || currentNumber === null) return;

  updateCurrentNumber(currentNumber.slice(0, -1));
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
      showingResult = false;
      decimalButton.disabled = false;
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
  showingResult = true;
  decimalButton.disabled = false;
  display.textContent = formatForDisplay(result);
});

// Reset calculator on clear
clearButton.addEventListener("click", () => {
  resetCalculation();
  display.textContent = 0;
});

const buttonsByKey = new Map([
  ["Enter", equalsButton],
  ["=", equalsButton],
  ["Backspace", backspaceButton],
  ["Escape", clearButton],
]);

for (const button of [...numberInputButtons, ...operatorButtons]) {
  buttonsByKey.set(button.textContent, button);
}

// Use the same button actions for mouse and keyboard input.
document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  const button = buttonsByKey.get(event.key);
  if (!button) return;

  event.preventDefault();
  button.click();
});

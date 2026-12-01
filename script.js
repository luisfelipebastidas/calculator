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
let nextNumber = null;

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

const digitButtons = document.querySelectorAll(".digit");
const display = document.querySelector(".display");
const operatorButtons = document.querySelectorAll(".operator");

// Build and display the first number as digits are entered
digitButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (firstNumber === null) {
      firstNumber = button.textContent;
    } else {
      firstNumber += button.textContent;
    }
    display.textContent = firstNumber;
  });
});

// Remember which operation the user wants to perform
operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    operator = button.textContent;
  });
});

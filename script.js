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

let firstNumber = null;
let operator = null;
let nextNumber = null;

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

operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    operator = button.textContent;
  });
});

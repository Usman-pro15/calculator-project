var resultEl = document.getElementById("result");
var expressionEl = document.getElementById("expression");

var currentInput = "0";
var previousInput = "";
var operator = null;
var shouldReset = false;

function updateDisplay(value) {
  resultEl.textContent = value;
  var len = value.toString().length;
  resultEl.className = "result";
  if (len > 12) resultEl.className += " xsmall";
  else if (len > 8) resultEl.className += " small";
}

var buttons = document.querySelectorAll(".btn");
for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function() {
    var action = this.getAttribute("data-action");
    var value = this.getAttribute("data-value");

    if (action === "clear") {
      currentInput = "0";
      previousInput = "";
      operator = null;
      shouldReset = false;
      updateDisplay("0");
      expressionEl.textContent = "";
      clearActiveOperator();
    }
    else if (action === "toggle-sign") {
      if (currentInput !== "0") {
        if (currentInput.charAt(0) === "-") {
          currentInput = currentInput.slice(1);
        } else {
          currentInput = "-" + currentInput;
        }
        updateDisplay(currentInput);
      }
    }
    else if (action === "percent") {
      currentInput = String(parseFloat(currentInput) / 100);
      updateDisplay(currentInput);
    }
    else if (action === "decimal") {
      if (shouldReset) {
        currentInput = "0.";
        shouldReset = false;
      } else if (currentInput.indexOf(".") === -1) {
        currentInput = currentInput + ".";
      }
      updateDisplay(currentInput);
    }
    else if (action === "equals") {
      if (operator && previousInput !== "") {
        expressionEl.textContent = previousInput + " " + getSymbol(operator) + " " + currentInput + " =";
        currentInput = String(compute(parseFloat(previousInput), parseFloat(currentInput), operator));
        updateDisplay(currentInput);
        operator = null;
        previousInput = "";
        shouldReset = true;
        clearActiveOperator();
      }
    }
    else if (this.classList.contains("btn-operator")) {
      clearActiveOperator();
      this.classList.add("active");
      if (operator && !shouldReset && previousInput !== "") {
        previousInput = String(compute(parseFloat(previousInput), parseFloat(currentInput), operator));
        updateDisplay(previousInput);
      } else {
        previousInput = currentInput;
      }
      operator = value;
      shouldReset = true;
      expressionEl.textContent = previousInput + " " + getSymbol(operator);
    }
    else if (this.classList.contains("btn-number")) {
      if (shouldReset) {
        currentInput = value;
        shouldReset = false;
      } else {
        if (currentInput === "0") {
          currentInput = value;
        } else {
          if (currentInput.length < 12) {
            currentInput = currentInput + value;
          }
        }
      }
      updateDisplay(currentInput);
    }
  });
}

function compute(a, b, op) {
  var result;
  if (op === "+") result = a + b;
  else if (op === "-") result = a - b;
  else if (op === "*") result = a * b;
  else if (op === "/") {
    if (b === 0) return "Error";
    result = a / b;
  }
  return parseFloat(result.toPrecision(12));
}

function getSymbol(op) {
  if (op === "+") return "+";
  if (op === "-") return "−";
  if (op === "*") return "×";
  if (op === "/") return "÷";
  return op;
}

function clearActiveOperator() {
  var ops = document.querySelectorAll(".btn-operator");
  for (var i = 0; i < ops.length; i++) {
    ops[i].classList.remove("active");
  }
}
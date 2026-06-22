// Calculator memory
let current = "0";
let previous = "";
let operator = "";
let justCalculated = false;

// Show current number on screen
function updateScreen() {
    document.getElementById("input").value = current;
}

// When a number button is clicked
function addDigit(digit) {
    if (justCalculated) {
        current = "0";
        justCalculated = false;
    }

    // Don't allow two dots
    if (digit === "." && current.includes(".")) return;

    // Handle "00" — don't add if screen is just "0"
    if (digit === "00" && current === "0") return;

    // Replace the starting "0" with the new digit
    if (current === "0" && digit !== "." && digit !== "00") {
        current = digit;
    } else {
        if (current.length >= 10) return; // max 10 digits
        current += digit;
    }

    updateScreen();
}

// When an operator button is clicked (+, -, ×, ÷)
function setOperator(op) {
    // If there's already a pending calculation, finish it first
    if (operator && previous !== "") {
        calculate();
    }

    previous = current;
    operator = op;
    current = "0";
    justCalculated = false;

    document.getElementById("history").textContent = previous + " " + op;
}

// When = is clicked
function calculate() {
    if (!operator || previous === "") return;

    let a = parseFloat(previous);
    let b = parseFloat(current);
    let result;

    if (operator === "÷") {
        if (b === 0) { current = "Error"; updateScreen(); return; }
        result = a / b;
    } else if (operator === "×") {
        result = a * b;
    } else if (operator === "-") {
        result = a - b;
    } else if (operator === "+") {
        result = a + b;
    }

    // Fix floating point (e.g. 0.1 + 0.2 = 0.3, not 0.30000000004)
    result = parseFloat(result.toPrecision(10));

    document.getElementById("history").textContent = previous + " " + operator + " " + current + " =";

    current = result.toString();
    previous = "";
    operator = "";
    justCalculated = true;

    updateScreen();
}

// C button — reset everything
function clearAll() {
    current = "0";
    previous = "";
    operator = "";
    justCalculated = false;
    document.getElementById("history").textContent = "";
    updateScreen();
}

// ⌫ button — delete last character
function deleteLast() {
    if (justCalculated) { clearAll(); return; }
    if (current.length === 1) {
        current = "0";
    } else {
        current = current.slice(0, -1);
    }
    updateScreen();
}

// % button — divide by 100
function percent() {
    if (current === "Error") return;
    current = (parseFloat(current) / 100).toString();
    updateScreen();
}

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    document.getElementById("theme-btn").textContent = isLight ? "🌙 Dark" : "☀️ Light";
}

// Keyboard support
document.addEventListener("keydown", function(e) {
    if (e.key >= "0" && e.key <= "9") addDigit(e.key);
    else if (e.key === ".") addDigit(".");
    else if (e.key === "+") setOperator("+");
    else if (e.key === "-") setOperator("-");
    else if (e.key === "*") setOperator("×");
    else if (e.key === "/") { e.preventDefault(); setOperator("÷"); }
    else if (e.key === "Enter" || e.key === "=") calculate();
    else if (e.key === "Backspace") deleteLast();
    else if (e.key === "Escape") clearAll();
});
const display = document.getElementById("text");
const result = document.getElementById("h1");

// Number buttons
const numbers = [
"button_9", "button_8", "button_7",
"button_6", "button_5", "button_4",
"button_3", "button_2", "button_1",
"button_0", "button_zz"
];

// Connect number buttons
numbers.forEach(className => {
const button = document.querySelector("." + className);

button.addEventListener("click", () => {
    display.value += button.textContent.trim();
});

});

// Operators
const operators = [
"button_p",
"button_m",
"button_di",
"button_mu",
"button_pe",
"button_d",
"button_bl",
"button_br"
];

// Connect operator buttons
operators.forEach(className => {
const button = document.querySelector("." + className);

button.addEventListener("click", () => {
    let value = button.textContent.trim();

    if (value === "×") value = "*";
    if (value === "÷") value = "/";

    display.value += value;
});

});

// Equal button
document.querySelector(".button_e").addEventListener("click", () => {

let expression = display.value;

try {

    // Check for empty input
    if (expression.trim() === "") {
        throw new Error("Empty");
    }

    // Allow only calculator characters
    if (!/^[0-9+\-*/().%\s]+$/.test(expression)) {
        throw new Error("Invalid characters");
    }

    // Check brackets
    let brackets = 0;

    for (let char of expression) {
        if (char === "(") brackets++;
        if (char === ")") brackets--;

        if (brackets < 0) {
            throw new Error("Invalid brackets");
        }
    }

    if (brackets !== 0) {
        throw new Error("Invalid brackets");
    }

    // Convert percentage
    expression = expression.replace(
        /(\d+(?:\.\d+)?)%/g,
        "($1/100)"
    );

    // Calculate
    const answer = Function(
        '"use strict"; return (' + expression + ')'
    )();

    // Prevent invalid results
    if (!Number.isFinite(answer)) {
        throw new Error("Invalid calculation");
    }

    display.value = answer;
    result.textContent = "Result: " + answer;

} catch (error) {

    result.textContent = "Invalid calculation";
}

});
    
    
// AC button - Clear everything
document.querySelector(".button_ac").addEventListener("click", () => {
    display.value = "";
    result.textContent = "";
});

// DEL button - Delete last character
document.querySelector(".button_del").addEventListener("click", () => {
    display.value = display.value.slice(0, -1);
    
    
});
    
    
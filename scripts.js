// =============================================================
//  Activity 5: Simple Math Operations Widget
//  scripts.js
// =============================================================


// -------------------------------------------------------------
// PART A: Element Selection and Setup
// -------------------------------------------------------------

// Grab the two input fields by their IDs
const number1Input = document.getElementById('number1');
const number2Input = document.getElementById('number2');

// Grab the result display div
const resultDisplay = document.getElementById('result');

// Grab all four operation buttons using querySelectorAll
const operationButtons = document.querySelectorAll('.buttons button');

// Grab individual buttons by ID for direct event listeners
const btnAdd      = document.getElementById('btn-add');
const btnSubtract = document.getElementById('btn-subtract');
const btnMultiply = document.getElementById('btn-multiply');
const btnDivide   = document.getElementById('btn-divide');

// Log all selected elements to verify they were found
console.log('--- Part A: Element References ---');
console.log('number1Input:',   number1Input);
console.log('number2Input:',   number2Input);
console.log('resultDisplay:',  resultDisplay);
console.log('operationButtons:', operationButtons);
console.log('btnAdd:',      btnAdd);
console.log('btnSubtract:', btnSubtract);
console.log('btnMultiply:', btnMultiply);
console.log('btnDivide:',   btnDivide);


// -------------------------------------------------------------
// PART B: Event Object Helper
// -------------------------------------------------------------

/**
 * Logs detailed information about an event to the console.
 * Accesses event.target to identify which element was clicked.
 * @param {Event} event - The event object passed from an event listener
 */
function logEventDetails(event) {
    console.log('--- Part B: Event Details ---');
    console.log('Event type:        ', event.type);
    console.log('event.target:      ', event.target);
    console.log('tagName:           ', event.target.tagName);
    console.log('textContent:       ', event.target.textContent.trim());
    console.log('currentTarget:     ', event.currentTarget);
}


// -------------------------------------------------------------
// PART C: Input Validation and Math Operations
// -------------------------------------------------------------

/**
 * Reads and validates both input fields.
 * Returns { valid: false, message } if invalid,
 * or { valid: true, a, b } with parsed numbers if valid.
 */
function getValidatedInputs() {
    const val1 = number1Input.value.trim();
    const val2 = number2Input.value.trim();

    // Check for empty inputs
    if (val1 === '' || val2 === '') {
        return { valid: false, message: 'Please enter both numbers.' };
    }

    const a = parseFloat(val1);
    const b = parseFloat(val2);

    // Check that both values are actual numbers
    if (isNaN(a) || isNaN(b)) {
        return { valid: false, message: 'Invalid input. Please enter valid numbers.' };
    }

    return { valid: true, a, b };
}

/**
 * Adds two numbers and returns the result string.
 * @param {number} a
 * @param {number} b
 * @returns {string}
 */
function add(a, b) {
    const result = a + b;
    return `${a} + ${b} = ${formatNumber(result)}`;
}

/**
 * Subtracts b from a and returns the result string.
 * @param {number} a
 * @param {number} b
 * @returns {string}
 */
function subtract(a, b) {
    const result = a - b;
    return `${a} − ${b} = ${formatNumber(result)}`;
}

/**
 * Multiplies two numbers and returns the result string.
 * @param {number} a
 * @param {number} b
 * @returns {string}
 */
function multiply(a, b) {
    const result = a * b;
    return `${a} × ${b} = ${formatNumber(result)}`;
}

/**
 * Divides a by b and returns the result string.
 * Handles division by zero with a friendly error message.
 * @param {number} a
 * @param {number} b
 * @returns {{ success: boolean, message: string }}
 */
function divide(a, b) {
    if (b === 0) {
        return { success: false, message: 'Cannot divide by zero!' };
    }
    const result = a / b;
    return { success: true, message: `${a} ÷ ${b} = ${formatNumber(result)}` };
}

/**
 * Formats a number: if it is a whole number, show no decimals;
 * otherwise round to 4 decimal places to avoid floating-point noise.
 * @param {number} n
 * @returns {string}
 */
function formatNumber(n) {
    return Number.isInteger(n) ? n.toString() : parseFloat(n.toFixed(4)).toString();
}


// -------------------------------------------------------------
// PART D: User Interface Interactions
// -------------------------------------------------------------

/**
 * Displays a successful result in the result div.
 * Applies the 'has-result' class for green styling.
 * @param {string} message
 */
function showResult(message) {
    resultDisplay.textContent = message;
    resultDisplay.className   = 'result has-result';
}

/**
 * Displays an error message in the result div.
 * Applies the 'has-error' class for red styling.
 * @param {string} message
 */
function showError(message) {
    resultDisplay.textContent = message;
    resultDisplay.className   = 'result has-error';
}

/**
 * Resets the result display back to the neutral placeholder state.
 */
function clearResult() {
    resultDisplay.textContent = 'Enter two numbers and choose an operation.';
    resultDisplay.className   = 'result';
}

/**
 * Removes the 'active-op' highlight from all buttons,
 * then highlights only the button that was just clicked.
 * @param {HTMLElement} clickedButton
 */
function highlightActiveButton(clickedButton) {
    operationButtons.forEach(btn => btn.classList.remove('active-op'));
    clickedButton.classList.add('active-op');
}

/**
 * Master handler called by every operation button.
 * Logs the event, validates inputs, runs the correct operation,
 * and displays the result or an appropriate error.
 * @param {Event}  event - The click event
 * @param {string} operation - 'add' | 'subtract' | 'multiply' | 'divide'
 */
function handleOperation(event, operation) {
    // Part B: log event details to console
    logEventDetails(event);

    // Part D: highlight the clicked button
    highlightActiveButton(event.currentTarget);

    // Part C: validate inputs
    const inputs = getValidatedInputs();

    if (!inputs.valid) {
        showError(inputs.message);
        return;
    }

    const { a, b } = inputs;

    // Part C & D: run the chosen operation and display result
    switch (operation) {
        case 'add':
            showResult(add(a, b));
            break;

        case 'subtract':
            showResult(subtract(a, b));
            break;

        case 'multiply':
            showResult(multiply(a, b));
            break;

        case 'divide': {
            const divResult = divide(a, b);
            if (divResult.success) {
                showResult(divResult.message);
            } else {
                // Part D: handle division by zero with a clear error
                showError(divResult.message);
            }
            break;
        }

        default:
            showError('Unknown operation.');
    }
}

// -- Attach Event Listeners to each button --

btnAdd.addEventListener('click', (event) => handleOperation(event, 'add'));

btnSubtract.addEventListener('click', (event) => handleOperation(event, 'subtract'));

btnMultiply.addEventListener('click', (event) => handleOperation(event, 'multiply'));

btnDivide.addEventListener('click', (event) => handleOperation(event, 'divide'));

// Part D: Clear the result whenever the user starts typing new values
number1Input.addEventListener('input', clearResult);
number2Input.addEventListener('input', clearResult);

console.log('scripts.js loaded successfully.');
// ADD A FUNCTION CALLED CALCULATE
function calculate(x, y, operation) {
    let total;

    switch (operation) {
        case "add":
            total = x + y;
            alert('The total is: ' + total);
            break;
        case "subtract":
            total = x - y;
            alert('The total is: ' + total);
            break;
        case "multiply":
            total = x * y;
            alert('The total is: ' + total);
            break;
        case "divide":
            total = x / y;
            alert('The total is: ' + total);
            break;
        default:
            alert('You did not enter the correct operation. Please try again');
            break;
    }
}

// COLLECT FIRST NUMBER FROM USER
let getFirstNumber;

// COLLECT SECOND NUMBER FROM USER
let getSecondNumber;

// COLLECT OPERATION TO PERFORM (+,-,*,/) FROM USER
let getOperation;

do {
    getFirstNumber = Number(prompt('What is your first number?'));
    getSecondNumber = Number(prompt('What is your second number?'));
    getOperation = String(prompt(`What operation would you like to perform? (add / subtract / multiply / divide)`)).toLowerCase();
} while ((getOperation !== 'add' && 
    getOperation !== 'subtract' &&
    getOperation !== 'multiply' &&
    getOperation !== 'divide'    ))

// CALL THE FUNCTION AND RETURN THE RESULT WITHIN AN ALERT
calculate(getFirstNumber,getSecondNumber,getOperation)
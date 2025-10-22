//STEP 1
function halfNumber(number) {
    const half = number / 2
    console.log(`Half of ${number} is ${half}`)
    return half;
}

//STEP 2
function squareNumber(number) {
    const squared = (number)*(number)
    console.log(`The result of squaring the number ${number} is ${squared}`)
    return squared;
}

//STEP 3
function percentOf(firstNumber, secondNumber) {
    const percent = (firstNumber / secondNumber) * 100
    console.log(`${firstNumber} is ${percent}% of ${secondNumber}`)
    return percent;
}

//STEP 4
function findModulus(firstNumber, secondNumber) {
    const modulus = firstNumber % secondNumber
    console.log(`${modulus} is the modulus of ${firstNumber} and ${secondNumber}`)
    return modulus
}

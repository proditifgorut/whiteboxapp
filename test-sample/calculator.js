// Sample Calculator for Testing White Box
function calculator(operation, a, b) {
    if (operation === 'add') {
        return a + b;
    } else if (operation === 'subtract') {
        return a - b;
    } else if (operation === 'multiply') {
        return a * b;
    } else if (operation === 'divide') {
        if (b === 0) {
            throw new Error('Division by zero');
        }
        return a / b;
    } else {
        throw new Error('Invalid operation');
    }
}

function factorial(n) {
    if (n < 0) {
        throw new Error('Negative number');
    }
    
    if (n === 0 || n === 1) {
        return 1;
    }
    
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    
    return result;
}

function isPrime(num) {
    if (num <= 1) {
        return false;
    }
    
    if (num === 2) {
        return true;
    }
    
    if (num % 2 === 0) {
        return false;
    }
    
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) {
            return false;
        }
    }
    
    return true;
}

function gradeCalculator(score) {
    if (score >= 90) {
        return 'A';
    } else if (score >= 80) {
        return 'B';
    } else if (score >= 70) {
        return 'C';
    } else if (score >= 60) {
        return 'D';
    } else {
        return 'F';
    }
}

module.exports = { calculator, factorial, isPrime, gradeCalculator };

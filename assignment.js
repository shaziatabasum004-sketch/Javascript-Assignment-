// =====================
// Question 1
// Take two numbers from the user and display their sum
// =====================
let num1 = prompt("Enter first number:");
let num2 = prompt("Enter second number:");
let sum1 = Number(num1) + Number(num2);
console.log("The sum is: " + sum1);

// =====================
// Question 2
// Add three numbers entered by the user
// =====================
let n1 = prompt("Enter first number:");
let n2 = prompt("Enter second number:");
let n3 = prompt("Enter third number:");
let total = Number(n1) + Number(n2) + Number(n3);
console.log("The total is: " + total);

// =====================
// Question 3
// Add two numbers and show result using alert()
// =====================
let a = prompt("Enter first number:");
let b = prompt("Enter second number:");
let result3 = Number(a) + Number(b);
alert("The sum is: " + result3);

// =====================
// Question 4
// Display sum, difference, product, and quotient
// =====================
let x = Number(prompt("Enter first number:"));
let y = Number(prompt("Enter second number:"));
console.log("Sum: " + (x + y));
console.log("Difference: " + (x - y));
console.log("Product: " + (x * y));
console.log("Quotient: " + (x / y));

// =====================
// Question 5
// Greet the user with addition result
// =====================
let name = prompt("Enter your name:");
let numA = Number(prompt("Enter first number:"));
let numB = Number(prompt("Enter second number:"));
let sumAB = numA + numB;
console.log(Hello ${name}, the sum of ${numA} and ${numB} is ${sumAB});

// =====================
// Question 6
// Convert inputs to integers, then add
// =====================
let int1 = parseInt(prompt("Enter first number:"));
let int2 = parseInt(prompt("Enter second number:"));
console.log("Sum: " + (int1 + int2));

// =====================
// Question 7
// Check if both inputs are numbers
// =====================
let val1 = prompt("Enter first number:");
let val2 = prompt("Enter second number:");
if (!isNaN(val1) && !isNaN(val2)) {
    console.log("Sum: " + (Number(val1) + Number(val2)));
} else {
    console.error("Error: Please enter valid numbers!");
}

// =====================
// Question 8
// Add 10 to user input
// =====================
let numInput = Number(prompt("Enter a number:"));
console.log("Result after adding 10: " + (numInput + 10));

// =====================
// Question 9
// Check if sum is even or odd
// =====================
let p = Number(prompt("Enter first number:"));
let q = Number(prompt("Enter second number:"));
let sumPQ = p + q;
if (sumPQ % 2 === 0) {
    console.log(The sum ${sumPQ} is Even);
} else {
    console.log(The sum ${sumPQ} is Odd);
}

// =====================
// Question 10
// Simple calculator
// =====================
let numOne = Number(prompt("Enter first number:"));
let numTwo = Number(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /):");
let calcResult;
if (operator === "+") {
    calcResult = numOne + numTwo;
} else if (operator === "-") {
    calcResult = numOne - numTwo;
} else if (operator === "*") {
    calcResult = numOne * numTwo;
} else if (operator === "/") {
    calcResult = numOne / numTwo;
} else {
    console.error("Invalid operator!");
}
if (calcResult !== undefined) {
    console.log(Result: ${calcResult});
}
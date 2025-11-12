alert("Welcome to my website!");
var myName = "Abbas Shahani";
console.log("My name is: " + myName);
var num1 = 10;
var num2 = 5;
var sum = num1 + num2;
console.log("The sum is: " + sum);
var userName;
var totalAmount;
var $price;
var _count;
var myVariable123;
var a = 20;
var b = 4;
console.log("Addition: " + (a + b));
console.log("Subtraction: " + (a - b));
console.log("Multiplication: " + (a * b));
console.log("Division: " + (a / b));
var number = 7;
if (number % 2 === 0) {
    console.log(number + " is Even");
} else {
    console.log(number + " is Odd");
}
var num = 10;
console.log("Original num: " + num);

console.log("++num = " + (++num)); 
console.log("num++ = " + (num++)); 
console.log("After num++: " + num);

console.log("--num = " + (--num)); 
console.log("num-- = " + (num--)); 
console.log("After num--: " + num);



var firstName = "Abbas";
var lastName = "Shahani";
var fullName = firstName + " " + lastName;
console.log("Full Name: " + fullName);


var favoriteColor = prompt("What is your favorite color?");
alert("Your favorite color is " + favoriteColor);


var checkNum = 15;
if (checkNum > 10) {
    console.log("The number is greater than 10");
}



console.log(5 == "5");   
console.log(5 === "5"); 




var marks = prompt("Enter your marks:");
marks = Number(marks);

if (marks >= 80 && marks <= 100) {
    alert("A Grade");
} else if (marks >= 60 && marks <= 79) {
    alert("B Grade");
} else if (marks >= 40 && marks <= 59) {
    alert("C Grade");
} else if (marks < 40) {
    alert("Fail");
} else {
    alert("Invalid Marks!");
}


var numA = Number(prompt("Enter first number:"));
var numB = Number(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /):");
var result;

if (operator === "+") {
    result = numA + numB;
} else if (operator === "-") {
    result = numA - numB;
} else if (operator === "*") {
    result = numA * numB;
} else if (operator === "/") {
    result = numA / numB;
} else {
    result = "Invalid operator!";
}

alert("Result: " + result);
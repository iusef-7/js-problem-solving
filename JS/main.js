// Q-1
// var name = window.prompt("Enter ur name")
// var age = Number(window.prompt("Enter ur age"))
// var born = 2026 - age

// console.log("Hello " + name + "!" + " You are " + age + " years old and you were born around " +  born);


// Q-2
// var USD = 47.22
// var EUR = 18.40
// var GBP = 16.14
// var userInput = Number(window.prompt("Enter the value in EGP:"))

// console.log(userInput + " EGP" + " = " + "$" + userInput / USD + " USD" + ", " + "€" + userInput / EUR + " EUR" + ", " + " £" + userInput / GBP + " GBP");


// Q-3
// var userInput = Number(window.prompt("Enter a number:"))
// if (userInput % 2 == 0) {
//     console.log(userInput + " is an even number"); 
// } else {
//     console.log(userInput + " is an odd number");
// }


// Q-4
// var time = 12
// if (time <= 11) {
//   console.log("Good morning!");
// }
// else if (time >= 12 && time <= 17) {
//   console.log("Good afternoon!");
// }
// else if (time >= 18 && time <= 23) {
//   console.log("Good evening");
// }
// else {
//   console.log("Please enter a number");
// }

// Q - 5
// var score_1 = Number(window.prompt("Enter a score 1:"))
// var score_2 = Number(window.prompt("Enter a score 2:"))
// var score_3 = Number(window.prompt("Enter a score 3:"))
// var average = (score_1 + score_2 + score_3) / 3

// if (average >= 50) {
//   console.log("Average: " + average + ", " + "status: Pass");
// } else {
//   console.log("Average: " + average + ", " + "status: Fail");
// }

// Q-6
// var num1 = Number(window.prompt("Enter the first number:"))
// var num2 = Number(window.prompt("Enter the second number:"))
// var operatour = window.prompt("Enter the operatour")

// switch (operatour) {
//     case "+":
//         console.log(num1 + " + " + num2 + " = " + Number(num1 + num2));
//         break;
//     case "/":
//         console.log(num1 + " / " + num2 + " = " + num1 / num2);
//         break;
//     case "*":
//         console.log(num1 + " * " + num2 + " = " + num1 * num2);
//         break;
//     case "-":
//         console.log(num1 + " - " + num2 + " = " + Number(num1 - num2));
//         break;

//     default:
//         console.log("Check ur input");
//         break;
// }



// Q-7
// var userInput = Number(window.prompt("Enter a number: "))
// for ( i = 1; i <= 10 ; i++) {
//     i * userInput
//     console.log(userInput + " x " + i + " = " + Number(userInput * i));

// }


// Q-8
// for (i=1; i <= 10; i++) {
//     if (i %2 == 0) {
//         console.log(i);
//     }
// }


// Q-9
// var result = 1
// for (i=1 ; i<=5 ; i++) {
//     result *= i
// }
// console.log(result);


// Q-10
// var n = 1
// while (n ** 2 <= 50) {
//     n++
// }
// console.log(n);


// Q-11
// var userInput_1 = Number(window.prompt("Enter the 1st number: "))
// var userInput_2 = Number(window.prompt("Enter the 2nd number: "))



// Q-12
// var age = Number(window.prompt("Enter ur age: "));
// var hasTicket = Boolean(window.prompt("Do u have a tichet?"));

// if (age >= 18 || hasTicket) {
//     console.log("Access granted: true");
// } else {
//     console.log("Access granted: false");
// }



// Q-13
// var userInput_1 = Number(window.prompt("Enter the 1st number: "));
// var userInput_2 = Number(window.prompt("Enter the 2nd number: "));
// var userInput_3 = Number(window.prompt("Enter the 3rd number: "));

// if (userInput_1 > userInput_2) {
//     if (userInput_1 > userInput_3) {
//         console.log("Largest number is: " + userInput_1);
//     } else {
//         console.log("Largest number is: " + userInput_3);
//     }
// } else {
//     if (userInput_2 > userInput_3) {
//         console.log("Largest number is: " + userInput_2);
//     } else {
//         console.log("Largest number is: " + userInput_3);
//     }
// }



// Q-14
// var hour = Number(window.prompt("Hours: "))
// var rate = Number(window.prompt("Rate: "))

// if (hour > 40) {
//     var overTime = hour - 40
//     console.log("Regular: $" + Number((hour - overTime) * rate) + ", Overtime: $" + Number(overTime * (rate * 1.5)) + ", Total: $" + Number(((hour - overTime) * rate) + (overTime * (rate * 1.5))));

// } else {
//     console.log("Regular: $" + Number(hour * rate) + ", Overtime: $0, Total: $" + Number(hour * rate));
// }


// Q-15
// var wight = Number (window.prompt("Enter ur wight in kg: "))
// var height = Number (window.prompt("Enter ur height m: "))
// var BMI = Number (wight / height**2)
// if (BMI <= 18.5) {
//     console.log("Underwight");
// }
// else if (BMI > 18.5) {
//     if (BMI < 25) {
//         console.log("Normalwight");
//     }
//     else if (BMI <= 30) {
//         console.log("Overweight");
//     }
//     else if (BMI > 30) {
//         console.log("Obese");
//     }
// }


// Q-16
// var amount = Number(window.prompt("Enter the amount:"));
// var tax = amount * 0.10;

// if (amount == 0) {
//     console.log("Enter a valid value");
// } else if (amount > 100) {
//     var discount = amount * 0.05;
//     console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + Number(amount + tax - discount));
// } else {
//     console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $0, Final: $" + Number(amount + tax));
// }


// Q-17
// var balance = Number(window.prompt("1:Balance, 2:Withdraw, 3:Deposit"));
// var currentBalance = 500;

// switch (balance) {
//     case 1:
//         console.log("ur balance is: $" + currentBalance);
//         break;
//     case 2:
//         var amount = Number(window.prompt("Enter the value u wanna withdraw"));
//         console.log("Withdrew $" + amount + ". New balance: $" + (currentBalance - amount));
//         break;
//     case 3:
//         var amount = Number(window.prompt("Enter the value u wanna deposit"));
//         console.log("Deposited $" + amount + ". New balance: $" + (currentBalance + amount));
//         break;
//     default:
//         console.log("Enter a valid value");
//         break;
// }



// Q-18
// for (var i = 1; i <= 100; i++) {
//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");
//     }
//     else if (i % 5 == 0) {
//         console.log("Buzz");
//     } else if (i % 3 == 0) {
//         console.log("Fizz");
//     }
//     else{
//         console.log(i);
//     }
// }


// Q-19
// var rows = Number(window.prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {
//     var line = "";
//     for (var j = 1; j <= i; j++) {
//         line += "*";
//     }
//     console.log(line);
// }

// Q-20
// var userInput = window.prompt("Enter a number:")
// var sum = 0
// for (var i = 0; i < userInput.length; i++) {
//     sum += Number(userInput[i])
// }
// console.log(sum);
/*  Qeustion(1)
// 1- Write a program that allow to user enter number then print it

var userInput = window.prompt('Enter a number:');
if(isNaN(userInput)){
    window.alert(' Enter a valid number! ');
}
else{
    console.log(userInput);
}

*/

/*  Qeustion(2)
//2- Write a program that take number from user then print yes if that number can divide by 3 
//and 4 otherwise print no

var userInput = window.prompt("Enter a number:");
if (isNaN(userInput)) {
  window.alert(" Enter a valid number! ");
} else {
  userInput = Number(userInput);
  if (userInput % 3 === 0 && userInput % 4 === 0) {
    console.log("Yes");
  } else {
    console.log("No");
  }
}
*/

/*  Qeustion(3)
3- Write a program that allows the user to insert 2 integers then print the max 
Example1 
Input: 3 5 
Output: 5 
Example 2 
Input: 10  7 
Output: 10

var firstNum = window.prompt("Enter the First number");
var secondNum = window.prompt("Enter the Second number");
if (isNaN(firstNum) || isNaN(secondNum)) {
  window.alert("Enter a valid Number!");
} else {
  if (firstNum > secondNum) {
    console.log(firstNum);
  } else {
    console.log(secondNum);
  }
}
*/

/*  Qeustion(4)
4- Write a program that allows the user to insert an integer then print negative if it is 
negative number otherwise print positive. 
Example 1 
Input: -5 
Output negative 
Example2 
Input: 10  
Output positive 

var userInput = window.prompt("Enter a number");
if (isNaN(userInput)) {
  window.alert("Enter a valid Number!");
} else {
  if (userInput > 0) {
    console.log("Positive");
  } else {
    console.log("Negative");
  }
}
*/

/*  Qeustion(5)
5- Write  a  program  that  take  3  integers  from  user  then  print  the  max  element 
and the min element. 
Example 1 
   Input:7,8,5 
Output: 
max element = 8  
min element = 5  
 
Example2 
Input: 3 6 9 
Outputs: 
Max element = 9 
Min element = 3

var firstNum = window.prompt("Enter the First Number");
var secondNum = window.prompt("Enter the Second Number");
var thidNum = window.prompt("Enter the Third Number");
if (isNaN(firstNum) || isNaN(secondNum) || isNaN(thidNum)) {
  window.alert("Enter a Valid Number!");
} else {
  firstNum = Number(firstNum);
  secondNum = Number(secondNum);
  thidNum = Number(thidNum);

  var max = firstNum;
  if (secondNum > max) {
    max = secondNum;
  }
  if (thidNum > max) {
    max = thidNum;
  }

  var min = firstNum;
  if (secondNum < min) {
    min = secondNum;
  }
  if (thidNum < min) {
    min = thidNum;
  }

  console.log("Max element = " + max);
  console.log("Min element = " + min);
}
*/

/*  Qeustion(6)
6- Write a program that allows the user to insert integer number then 
 check If a number is oven or odd 
 
var userInput = window.prompt("Enter a Number");
if (isNaN(userInput)) {
  window.alert("Enter a Valid Number!");
} else {
  if (userInput % 2 == 0) {
    console.log("Even");
  } else {
    console.log("Odd");
  }
}
*/

/*  Qeustion(7)
7- Write a program that take character from user then if it is vowel chars (a,e,I,o,u) 
then print vowel otherwise print consonant 
Example1 
Input: O 
 Output: vowel  
Example 2 
Input: b 
Output: 
 Consonan

var char = window.prompt("Enter a single character:");
if (!char || char.length !== 1) {
    alert("Please enter exactly one character!");
} else{
    char = char.toLowerCase();
    if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
        console.log("Vowel");
    } else {
        console.log("Consonant");
    }
}
 */

/*  Qeustion(8)
8- Write a program that allows user to insert integer then print all numbers between 1 to 
that’s number 
Example Input 5 
Output 1, 2, 3, 4, 5

var userInput = window.prompt("Enter a Number:");
if (isNaN(userInput)) {
  alert("Enter a valid integer!");
} else {
  if (userInput < 1) {
    alert("Enter a number greater than or equal to 1!");
  } else {
    var output = "";
    for (var i = 1; i <= userInput; i++) {
      output += i;
      if (i !== userInput) {
        output += ",";
      }
    }
    console.log(output);
  }
}
*/

/*  Qeustion(9)
9-  Write a program that allows user to insert integer then print a multiplication table up to 12. 
Example 
Input: 5 
Outputs: 
5 10 15 20 25 30 35 40 45 50 55 60

var userInput = window.prompt("Enter a Number:");
if (isNaN(userInput)) {
  alert("Enter a valid integer!");
}
else{
    userInput = Number(userInput);
    var output = "";
    for( var i=1 ; i<= 12 ; i++){
        output += (userInput*i)+" ";
    }
    console.log(output);
}
*/

/*  Qeustion(10)
10-  Write a program that allows to user to insert number then print all even numbers 
between 1 to this number 
Example: 
Input: 15 
 
Output: 2 4 6 8 10 12 14

var userInput = window.prompt("Enter a Number:");
if (isNaN(userInput)) {
  alert("Enter a valid integer!");
} else {
  userInput = Number(userInput);
  var output = "";
  for (var i = 1; i <= userInput; i++) {
    if (i % 2 === 0) {
      output += i + " ";
    }
  }
  console.log(output);
}
*/

/*  Qeustion(11)
11-  Write a program that take two integers then print the power 
Example: 
Input: 4 3 
Output:  64 
Hint how to calculate 4^3 = 4 * 4 * 4 =64

var base = window.prompt("Enter the First number");
var power = window.prompt("Enter the Second number");
if (isNaN(base) || isNaN(power)) {
  window.alert("Enter a valid Number!");
} else {
  base = Number(base);
  power = Number(power);
  var result = 1;
  for (var i = 1; i <= power; i++) {
    result = result * base;
  }
  console.log(result);
}
*/

/*  Qeustion(12)
12- Write a program to enter marks of five subjects and calculate total, average and 
percentage. 
Example 
Input: - Enter Marks of five subjects: 
 
95 
76 
58 
90 
89 
 
Output:-.Total marks = 435 
                 Average Marks =87 
   Percentage =87 

var subject1 = prompt("Enter marks of subject 1:");
var subject2 = prompt("Enter marks of subject 2:");
var subject3 = prompt("Enter marks of subject 3:");
var subject4 = prompt("Enter marks of subject 4:");
var subject5 = prompt("Enter marks of subject 5:");
if (
    isNaN(subject1) || isNaN(subject2) || isNaN(subject3) ||
    isNaN(subject4) || isNaN(subject5)
) {
    alert("Please enter valid numbers for all subjects!");
} else {
    subject1 = Number(subject1);
    subject2 = Number(subject2);
    subject3 = Number(subject3);
    subject4 = Number(subject4);
    subject5 = Number(subject5);

    var total = subject1 + subject2 + subject3 + subject4 + subject5;
    var average = total / 5;
    var percentage = (total / (5 * 100)) * 100;

    console.log("Total marks = " + total);
    console.log("Average Marks = " + average);
    console.log("Percentage = " + percentage);
}
*/

/*  Qeustion(13)
13-Write a program to input month number and print number of days in that 
month. 
Example: 
Input: - Month Number: 1 
Output:-.  Days in Month: 31

var month = prompt("Enter month number (1-12):");

if (isNaN(month) || month < 1 || month > 12) {
    alert("Please enter a valid month number between 1 and 12!");
} else {
    month = Number(month);
    
    switch (month) {
        case 1: 
        case 3: 
        case 5: 
        case 7: 
        case 8: 
        case 10: 
        case 12: 
            console.log("Days in Month: 31");
            break;

        case 4: 
        case 6: 
        case 9: 
        case 11: 
            console.log("Days in Month: 30");
            break;

        case 2: 
            console.log("Days in Month: 28 or 29");
            break;
    }
}
*/

/*  Qeustion(14)
14- Write a program to input marks of five subjects 
Physics, Chemistry, Biology, Mathematics and Computer 
  , Find percentage and grade  
 
Percentage >= 90%: Grad A 
Percentage >= 80%: Grad B 
Percentage >= 70%: Grad C 
Percentage >= 60%: Grad D 
Percentage >= 40%: Grad E 
Percentage < 40%: Grad F

var physics = prompt("Enter marks for Physics:");
var chemistry = prompt("Enter marks for Chemistry:");
var biology = prompt("Enter marks for Biology:");
var math = prompt("Enter marks for Mathematics:");
var computer = prompt("Enter marks for Computer:");

if (
    isNaN(physics) || isNaN(chemistry) || isNaN(biology) ||
    isNaN(math) || isNaN(computer)
) {
    alert("Please enter valid numbers for all subjects!");
} else {
    physics = Number(physics);
    chemistry = Number(chemistry);
    biology = Number(biology);
    math = Number(math);
    computer = Number(computer);

    var total = physics + chemistry + biology + math + computer;
    var percentage = (total / 500) * 100;

    if (percentage >= 90) {
        console.log("Grade: A");
    } else if (percentage >= 80) {
        console.log("Grade: B");
    } else if (percentage >= 70) {
        console.log("Grade: C");
    } else if (percentage >= 60) {
        console.log("Grade: D");
    } else if (percentage >= 40) {
        console.log("Grade: E");
    } else {
        console.log("Grade: F");
    }
}
*/

/*  Qeustion(15)
15- Write a program to print total number of days in month

var month = parseInt(window.prompt("Enter month number (1-12):"));
var days;

switch(month){
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        days =31;
        break;
    
    case 4: 
    case 6: 
    case 9: 
    case 11:
        days = 30;
        break; 
    case 2:
        days = 28;
        break;
    
    default: 
       console.log('invalid month number!');    
}
if(days){
    console.log(`Number of days in month ${month} is ${days}`  );
}
 */

/*  Qeustion(16)
16- Write a program to check whether an alphabet is vowel or consonant 

var char = prompt("Enter an alphabet: ").toLowerCase();

switch (char) {
    case 'a':
    case 'e':
    case 'i':
    case 'o':
    case 'u':
        console.log(`${char} is a vowel.`);
        break;
    default:
        console.log(`${char} is a consonant.`);
}
 */

/*  Qeustion(17)
17- Write a program to find maximum between two numbers

var num1 = +window.prompt("Enter the First number");
var num2 = +window.prompt("Enter the Second number");
switch (true) {
  case (num1 > num2):
    console.log(num1 + " is greater");
    break;

  case (num2 > num1):
    console.log(num2 + " is greater");
    break;

  default:
    console.log("Both numbers are equal");
}
 */

/*  Qeustion(18)
18- Write a program to check whether a number is even or odd

var num = parseInt(prompt("Enter a number:"));

switch (num % 2) {
    case 0:
        console.log("Even number");
        break;
    case 1:
        console.log("Odd number");
        break;
    default:
        console.log("Invalid input");
}
*/

/*  Qeustion(19)
19- Write a program to check whether a number is positive or negative or zero

var num = parseFloat(prompt("Enter a number:"));

switch (true) {
    case (num > 0):
        console.log("The number is positive");
        break;
    case (num < 0):
        console.log("The number is negative");
        break;
    case (num === 0):
        console.log("The number is zero");
        break;
    default:
        console.log("Invalid input");
}
*/

/*  Qeustion(20)
20- Write a program to create Simple Calculator

var num1 = parseFloat(prompt("Enter the first number:"));
var operation = prompt("Enter the operation (+, -, *, /):");
var num2 = parseFloat(prompt("Enter the second number:"));

var result;

switch (operation) {
    case "+":
        result = num1 + num2;
        break;
    case "-":
        result = num1 - num2;
        break;
    case "*":
        result = num1 * num2;
        break;
    case "/":
        if (num2 !== 0) {
            result = num1 / num2;
        } else {
            result = "Error! Division by zero.";
        }
        break;
    default:
        result = "Invalid operation!";
}

console.log("Result:", result);
*/
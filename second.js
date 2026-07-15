//  operators is javascript

let a = 5;
let b = 6;

console.log("a = ", a, "b =", b);
console.log("a-b", a - b);
console.log("a + b", a + b);
console.log("a * b", a * b);
console.log("a/b =", a / b);
console.log("a %b = ", a % b);
//  exponentiaition
console.log("a ** b = ", a ** b);
// here ** is meant by ^

// unirary operators (increment and decrement)
console.log("++a = ", ++a);
console.log("--b = ", --b);

//       *****assignment operators
a = +9;
console.log(a);
// it means the new value of a will be a + 9
// similarly -= , *= , /= , %= , **= can also be used as assignment operators

//  to write a string and a variable in console.log we can use comma to seperate them

//       **** Comparison Operators

console.log("a == b", a == b);
console.log("a != b", a != b);
console.log("a > b", a > b);
console.log("a < b", a < b);
console.log("a >= b", a >= b);
console.log("a <= b", a <= b);

//  they return the true and false output of a statement

//  example of comparison operators in case of string and number variable

let numx = 56;
let strx = "56";
console.log("numx == strx", numx == strx); // it will return true because it is comparing the value of numx and strx not the data

//  if we dont want the upper statement to be true  we can use stricter comparison here

console.log("numx === strx", numx === strx); // it will return false because it is also comparing the value and data of numx and strx
//  here === means equal to and type comparison

console.log("numx !== strx", numx !== strx); // it will return true because it is comparing the value and data of numx and strx
//  here !== means type and not equal to

//       ****** logical operators

let x = 5;
let y = 6;
let z = 7;
console.log("x < y && x < z", x < y && x < z);
//  it will return true because both condition will be true

// && is logical AND
// || is logical OR
//  ! is logical NOT

//       ***** Conditional statements

let age = 24;
if (age >= 18) {
  console.log("you can drive");
} else {
  console.log("you can't drive");
}

//     ***** Ternary Operator   ( has 3 operands)  (also can be called compact If else )
// syntax of ternary operator condition ? value_if_true : value_if_false

let age1 = 24;
let canDrive = age1 >= 18 ? "you can drive" : "you can't drive";
console.log(canDrive);

// taking input from user in JS

// let name1 = prompt("Enter your name");
// console.log("Hello ", name1);

//     grades of students using if and else statements
let marks = prompt("Enter your marks");
if (marks <= 100 && marks >= 80) {
  console.log("your grade is A");
} else if (marks <= 79 && marks >= 60) {
  console.log("your grade is B");
} else if (marks <= 59 && marks >= 40) {
  console.log("your grade is C");
} else if (marks <= 39 && marks >= 33) {
  console.log("your grade is D");
} else if (marks <= 32 && marks >= 0) {
  console.log("your grade is F");
}

//  functions in js
//  we've already covered functions in JS like .push() , .toUpperCase(), .log()  etc in the previous lessons
function myFunction1() {
  console.log("this indicates my function is working");
  console.log("this also indicates its working");
} // the input variable of a function on the time of function declaration is called a parameter

myFunction1(); // while when the function is called the input variable/value passed to the function is called argument

function sum(a, b) {
  // a and b are local variables of sum function
  return a + b;
  // console.log(a + b);
}
let val = sum(5, 6);
console.log(val);

//     *** Arrow Functions *** ( Compact way of writing a function )

let sum1 = (a, b) => {
  return a + b;
}; // almost the same syntax as a normal function but without the function keyword and along with the arrow included
//  at times the arrow function doesn't even requites the curly braces
//  arrow function can be stored in a variable or in a constant as well
//  in short a variable is storing a function definition in it

let multiply = (x, y) => {
  return x * y;
};
//  generally arrow function is used to write small functions

function countVowels(str) {
  let count = 0;
  for (letter of str) {
    if (
      letter === "a" ||
      letter === "e" ||
      letter === "i" ||
      letter === "o" ||
      letter === "u"
    ) {
      console.log(letter);
      count++;
    } else {
      continue;
    }
  }
  console.log("count = ", count);
}

countVowels("hello");

//  difference of function and methods
// if a function is associated / bind with  with an object then it will be called a method
//  example : string.toUpperCase ( here toUpperCase is a method)
// if a function is not associated with an object then it will be called a function
//  example : countVowels ( here countVowels is a function)

//  in javascript function can be passed to other functions as parameters like normal variables
//  in javascript function can be also returned from other functions as values like normal variables
//  we can also use the function as an argument in other functions ( it will be called a callback function )

//  for each loop in arrays
//  for each loop is used to iterate over each element of an array
//  like we do in for of loop for each letter of a string
let arr = [1, 2, 3, 4, 5];
arr.forEach(function (element) {
  //  here element variable will be given to each element of array as the loop progresses for more indices
  console.log(element * element);
});
//  the function in the for each loop can also be written as an arrow function
let cities = [" tokyo", "Lahore", "Karachi", "Seoul", "Paris", "Shanghai"];
cities.forEach((city) => {
  console.log(city.toUpperCase());
});
// we can use 3 parameters in the callback function ( these rae optional)
// let cities = [" tokyo", "Lahore", "Karachi", "Seoul", "Paris", "Shanghai"];
// cities.forEach((city, index, cities) => {
//   console.log(index, city, cities);      **** one is the variable that we have assigned to each of the element in for each loop
//                                          **** 2nd is the index ( we can print index also)
//                                          **** 3rd is the array itself
//   console.log(city.toUpperCase());
// });
//      higher order functions are those in which
//      * functions can be passed as arguments
//      * functions can be returned from other functions
//      * functions can be used as arguments in other functions
//     **** forEach loop functions can also be called as higher order functions / methods

//  map method of arrays ( similar to for each method of arrays)
// map method returns a new array with performed operations in the previous array
//  the vale that a map returns is used to form a new array

let arr1 = [1, 2, 3, 4, 5];
//  using map method to store the squares of an array elements into another array
let arr2 = arr1.map(function (element) {
  return element * element;
});
console.log(arr2);

//     **** Filter method of arrays
//     filter method returns a new array with only those elements that satisfy the condition
//     the value that a filter returns is used to form a new array
let arr3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let arr4 = arr3.filter(function (element) {
  return element > 5;
});
console.log(arr4);
//  the returned values of the filter method can also be stored in the new array

//   **** reduce method of arrays
//  reduce method performs operations and returns array to a single value and returns that
let arr5 = [1, 2, 3, 4, 5];
let arr6 = arr5.reduce(function (accumulator, currentValue) {
  //  the accumulator parameter here is the result value or previous value ( here 1 in the array)
  //  the currentValue parameter here is the current value/ next value ( here 2 in the array)
  return accumulator + currentValue;
  //  to return the largest number
  //  return Math.max(accumulator, currentValue);   OR
  //  return accumulator > currentValue ? accumulator : currentValue;
});
console.log(arr6); //15

//  filtering marks of student from an array
let marks = [34, 67, 75, 89, 68, 79];
let toppers = marks.filter(function (element) {
  return element > 70;
});
console.log(toppers);

//  taking input from user and storing the previous values from that number in an array
let arr7 = [];
let n = prompt(" enter a number from 1 to 10");
if (!isNaN(n)) {
  for (let i = 1; i <= n; i++) {
    arr7.push(i);
  }
} else {
  console.log("please enter a valid number");
}
console.log(arr7);
console.log("the sum of the arr7 items is ");
let sum3 = arr7.reduce(function (accumulator, currentValue) {
  return accumulator + currentValue;
});
console.log(sum3);
console.log("the product of elements of arr7 is ");
let product = arr7.reduce(function (accumulator, currentValue) {
  return accumulator * currentValue;
});
console.log(product);

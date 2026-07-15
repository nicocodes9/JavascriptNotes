//       ******   synchronous meaning in programming .
//  synchronous means that the code is executed in a single thread and the execution is blocked until the
//  operation is completed. This means that the code will not continue to execute until the previous operation is completed
//  and the result is available.

//      ******    asynchronous meaning in programming .
//  asynchronous means that the code is executed in multiple threads and the execution is not blocked until the
//  operation is completed. This means that the code can continue to execute while the operation is in
//  progress and the result is not yet available.

//  sometimes in synchronous programming some lines code can cause a delay to load , while it also temporarily blocks the flow and the later lines of the code from execution
// in that case it is bettor to use asynchronous programming approach so that it doesn't blocks the flow of code
// example API execution

// set timeout function in js
// let hello = function () {
//   console.log("Hello!");
// };
// setTimeout(hello, 3000);
// if i write any statement after this , it will print before hello is printed

//     *** Callback n JS
//  callback is a function passed as an argument to another function, to be executed after some operation
//  is completed. It is a way to handle asynchronous operations in JavaScript.
//  example of callback function in js
//  first i make a function called greet
//    (     working explanation steps starts from   *1*     )
let greet = function (name, callback) {
  // now the Wick argument will be stored in name parameter , while the whole function argument will be stored in callback parameter
  console.log(`hello Mr. ${name}`); // this will simply use the name
  callback(); // while this one will be used to execute  the whole function we defined and passed as an argument to greet
};
// then i will call this function as
greet("Wick", function () {
  // *1* while calling the greet function i passed a whole function with definition as an argument
  console.log("How are you");
});

// nesting in programming means
// 1.  a function is called inside another function
// 2.  a function is called inside another function and that function is also called inside another
// 3.  a loop inside a loop and so on

// having individual separate delays for the execution for each similar function call
function getData(dataId, getNextData) {
  setTimeout(function () {
    console.log(dataId);
    console.log(`the given data is ${dataId}`);
    // the if statement below will be executed when a 2nd argument as a function will be passed to this getData function
    if (getNextData) {
      getNextData();
    }
  }, 3000);
}
// After 3 seconds, the following happens:
// console.log(dataId) logs "Jason".
// console.log(the given data is ${dataId}) logs "the given data is Jason".
// Since getNextData is provided, it calls the anonymous function.

getData("Jason", function () {
  getData("Marla");
});
//  i can also use give another function as a second argument after the "marla" argument to print something more and so on after more delay
//  but  that code will get too complex to understand and its a bad practice in coding
// that would be called , callback hell
// i.e: nested callbacks stacked below one another forming a pyramid like structure
// aka pyramid of doom

//  we can use promises to avoid callback hell

// it is covered in promises12th.js
//  we can also use async/await to avoid callback hell

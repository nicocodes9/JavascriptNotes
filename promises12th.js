// example of a promise
// promise has 3 states ,
// 1. pending 2. fulfilled 3. rejected
// Function that returns a promise

/*
function fetchData() {
  // Create a new promise
  return new Promise(function (resolve, reject) {
    const success = true; // Simulate a condition for success

    if (success) {
      // If the operation is successful, resolve the promise
      // resolved is the pre built function in JS
      resolve("Data fetched successfully!"); //resolve means the promise is in fulfilled state
      // the value/string given in resolved will be the result of promise
    } else {
      // If the operation fails, reject the promise
      // reject is also a prebuilt function in JS
      reject("Failed to fetch data!"); // reject means the promise is in rejected state
      // the value given in reject will become as an error and displayed in console
    }
  });
}

// Consume the promise using .then() and .catch()
fetchData()
  .then((message) => {
    // This block runs if the promise is resolved
    console.log(message); // Output: "Data fetched successfully!"
  })
  .catch((error) => {
    // This block runs if the promise is rejected
    console.error(error); // Output: "Failed to fetch data."
  });*/

/*### Explanation:
  promise is a constructor that takes 2 arguments (which is a function with 2 handlers) *handler is a way function can be executed in response to an event or condition (2handlers are resolve / reject)
  
  1. **Creating a Promise**: 
     - The `fetchData` function returns a new `Promise` object. Object promise is an object from a Built-in class in JS
     - Inside the promise, we simulate an asynchronous operation using [setTimeout].
  
  2. **Resolving or Rejecting the Promise**:
     - After a delay of 2 seconds, we check a condition (`success`).
     - If `success` is `true`, we call `resolve()` with a success message.
     - If `success` is `false`, we call `reject()` with an error message.
  
  3. **Consuming the Promise**:
     - We call `fetchData()` and use `.then()` to handle the resolved promise. The `message` parameter receives the value passed to `resolve()`.
     - We use `.catch()` to handle any errors if the promise is rejected. The `error` parameter receives the value passed to `reject()`.
  
  This example demonstrates how promises can be used to handle asynchronous operations in a clear and structured way. */

// lets make a function that returns a data after making a promise
// const serveData = function (dataID, getNextData) {
//   return new Promise(function (resolve, reject) {
//     // Simulate an asynchronous operation
//     setTimeout(function () {
//       console.log("data = ", dataID);
//       // If the operation is successful, resolve the promise
//       resolve("Data fetched successfully!"); //resolve means the promise is in fulfilled state
//       if (getNextData) {
//         getNextData();
//       }
//     }, 5000);
//   });
// };
// serveData("hello i was the value promised in serveData :)", function () {
//   serveData("i am the next data that was promised in serveData");
// });

// this function makes a promise and takes a callback function as an argument.
// in the settimeout it takes 5 seconds to display the dataID
// the resolve function is called after the setTimeout and it takes a string as an argument

// *****
// the resolve function is used to resolve the promise and it takes a value that will be passed to
// the "then" function in the caller of the fetchData function
// *****
// the reject functions value will be passed to the .catch handler
//  the value in the reject is printed in the console

// a simple promise
const prom1 = new Promise(function (resolve, reject) {
  console.log("promise created");
  setTimeout(function () {
    console.log("promise resolved"); //
    resolve(); // both lines are for resolve condition
    // // suppose if the promise is rejected
    // reject(" prom1 promise rejected");
  }, 2000);
});

// prom1.then(function (value) {
//   console.log(value);
// });
// prom1.catch(function () {
//   console.log("rejected");
// });
//  we can put our desired code according to the fulfillment and rejection of a promise

// **********************
// promise chaining in JS
// 1. we can chain multiple promises together
// 2. we can use the then method to chain promises together
// 3. we can use the catch method to catch the error in the promise chain
// 4. we can use the finally method to execute the code regardless of the promise state
// 5. we can use the all method to wait for all promises to be resolved
const prom2 = new Promise(function (resolve, reject) {
  console.log("promise 2 created");
  setTimeout(function () {
    console.log("promise 2 resolved"); //
    resolve(); // both lines are for resolve condition
    // // suppose if the promise is rejected
    // reject(" prom1 promise rejected");
  }, 2000);
});
prom1.then(function () {
  console.log("promise 1 is resolved");
  prom2.then(function () {
    console.log("promise 2 resolved");
  });
});
// now here we will run the 2nd promise after the fulfillment of the first promise

// now explore th more simpler methods of doing the same

const getData = function (data_id) {
  return new Promise(function (resolve, reject) {
    setTimeout(() => {
      console.log(" Data = ", data_id);
      resolve();
    }, 2000);
  });
};
getData(1)
  .then(() => {
    console.log("Data 1 is resolved");
    return getData(2);
  })
  .then(() => {
    console.log("Data 2 is resolved");
    return getData(3);
  });
// here we are chaining the promises together using the then method
// we can also use the catch method to catch the error in the promise chain
// we can use the finally method to execute the code regardless of the promise state
// **********************

// using Async -Await in JS
// 1. we can use the async keyword to declare a function as an async function
// 2. we can use the await keyword to pause the execution of the async function until the promise is resolved
// 3. we can use the try-catch block to catch the error in the async function
// an async function will wait till the promise has a result

// any function can be made an async function
async function hello(nameOfPerson) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Hello ${nameOfPerson}`);
      resolve();
    }, 3000);
  });
}

async function greetPeople() {
  await hello("Daniel"); // 1st call
  await hello("Alex"); // 2nd call
  await hello("Billy"); // 3rd call
}
// await keyword only works within the async function
greetPeople();
// the await will wait till the previous promise is settled (resolved or rejected)

// now we can use the await keyword to pause the execution of the async function until the promise is resolved

// IIFE (Immediately Invoked Function Expressions)
// 1. IIFE is a function that is invoked immediately after it is defined
// 2. IIFE is used to create a new scope for the variables and functions defined inside
// 3. IIFE is used to prevent the global namespace from being polluted with variables and functions
// 4. IIFE is used to create a closure
// example of an IIFE
(function () {
  // Code here is executed immediately and has its own scope
  let privateVariable = "I am private";
  console.log(privateVariable);
})();
// enclosing function in in parenthesis and a () in the very end .

// fetch APi is used to receive and send resources
// fetch method is used to fetch info through API

const API_URL = "https://geek-jokes.sameerkumar.website/api?format=json";
let jokePara = document.querySelector(".jokeText");
let button = document.querySelector(".btn");

// let promiseOfDog = fetch(URl);
// now this fetch will return us a promise
// console.log(promiseOfDog);
// now we will include this in asynchronous function so that we can use it in our code
// we will use async and await keyword to wait for the promise to resolve
const getJoke = async () => {
  console.log("Getting Data......");
  let response = await fetch(API_URL);
  console.log(response); // the received response is generally in JSON format (JavaScript Object Notation)
  console.log(response.status);
  let data = await response.json(); //json method also returns a promise here
  // iit converts the fetched data from the API into a useable format
  console.log(data);
  // now the data fetched by this api will be an object
  // the object will have a joke property in it , which is our main concern to use it as innerText
  jokePara.innerText = data.joke;
};
// getJoke(); we can also call this function in an event listener
// in this example we sent a get request through the fetch method since we didn't sent any data in our request
// AJAX = asynchronous Javascript and XML (even though nowadays XML format is replaced by jSON format)

button.addEventListener("click", getJoke);
// this means when the button is clicked it should run the getJoke function

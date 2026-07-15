//  events in Javascript
//  events can also be written in html and  there are many events available for mouse / keyboard and more
//  example of events types in JS is onclick , ondblclick , onmouseover
// more can be found on events MDN documentations
//  we can do inline event handling in Html inline JS as well

//  onclick event handling in JS
let buttonVariable1 = document.querySelector(".myButton3");
buttonVariable1.onclick = function () {
  alert("Button no 3 was clicked");
}; // now here we have created  a function that occurs when the button is clicked
//  we can also use

//    Note : if we use both inline and JS event handling for a Html element , the JS one will be prioritized

//  ondblclick event handling in JS
let buttonVariable2 = document.querySelector(".myButton4");
buttonVariable2.ondblclick = function () {
  alert("Button no 4 was clicked twice");
};

//  event object in JS
let buttonVariable3 = document.querySelector(".myButton5");
buttonVariable3.onclick = function (evt) {
  // here evt is the event object , that contains info about the event when it occurred
  alert("Button no. 5 was clicked");
  console.log(evt); // here it will print the event object
  console.log(evt.type); // here it will only return the type of event that occurred   i.e: click
  console.log(evt.target); // here it will return the element that was clicked on
  console.log(evt.clientX, evt.clientY); // it will give tye x and y co ordinates where the event occurred
};

//   Event listeners in JS
//   event listeners are used to attach event handlers to elements
//   they are more powerful than the onclick method because they can be removed and added dynamically
//   they are also more efficient than the onclick method because they do not create a new function every time the event occurs
//   they are also more flexible than the onclick method because they can be used with any event type
//   they are also more secure than the onclick method because they do not expose the element to the global scope
//   they are also more maintainable than the onclick method because they can be easily removed and added
//  event listeners can be multiple for a single event
//  they can be removed using removeEventListener method

//  syntax of writing an event listener
//  element.addEventListener(event, function, useCapture) ,,, the event can be like onclick or etc
//  the function is the event handler that will be called when the event occurs
//  the useCapture is a boolean that indicates whether the event listener should be triggered in the capturing phase or the bubbling phase of the event flow
//  the useCapture is optional and defaults to false

let buttonVariable4 = document.querySelector(".myButton6");
buttonVariable4.addEventListener(
  "click",
  function () {
    alert("Button no. 6 was clicked");
  },
  false
); // here we created a function that is called when the event occurs
// here we have added an event listener to the button with the event type click and the event handler function and the useCapture is set to false
//  we can also use the addEventListener method to add multiple event listeners to a single element
//  we can also use the addEventListener method to add event listeners to elements that do not
//  exist yet in the DOM , because the addEventListener method will be called when the element
//  is added to the DOM
buttonVariable4.addEventListener(
  "click",
  function (evt) {
    // adding another listener( function to execute) for the same event
    alert(
      "Button no. 6 was clicked , this message is by the second handler made for this event"
    );
    console.log(evt); // here it will print the event object
  },
  false
);
const handler3 = function () {
  alert("Handler 3 : The button 6 was clicked ");
}; // handler 3 is a function name created
buttonVariable4.addEventListener(
  "click",
  handler3 // here i have passed the handler 3 function to the event listener
);
//  removing event listener
//  we can remove an event listener using the removeEventListener method
//  the removeEventListener method takes three arguments , the event type , the event handler function and the useCapture

buttonVariable4.removeEventListener(
  "click",
  handler3 // here i hae removed the handler 3 function from the event listeners of the click event on button 6
);

//  toggling light and dark mode on a webpage by using a button
//  we can use the addEventListener method to add an event listener to a button that toggles the light and dark mode on a webpage
//  we can use the getComputedStyle method to get the current color scheme of the webpage

let modeButton = document.querySelector(".colorMode");
let currentMode = "light";
modeButton.addEventListener("click", function () {
  if (currentMode === "light") {
    // here we are changing the current mode to dark
    currentMode = "dark";
    // here we are changing the background color of the body to rgb(1, 65, 49)
    document.body.style.backgroundColor = "rgb(1, 65, 49)";
    // here we are changing the color of the text to white
    document.body.style.color = "white";
  } else {
    // here we are changing the current mode to light
    currentMode = "light";
    // here we are changing the background color of the body to rgb(250, 164, 132)
    document.body.style.backgroundColor = "rgb(250, 164, 132)";
    // here we are changing the color of the text to black
    document.body.style.color = "black";
  }
});

//  we can also create two classes in CSS ( light and dark)
//  and change the class from body tag through JS
//  we can use the classList property to add or remove a class from an element
//  we can use the addEventListener method to add an event listener to a button that toggles
//  or i can use class attribute and switch classes keywords

//  alternative method
let bodyTag = document.querySelector("body");
let clrMode = "light";
let buttonVariable5 = document.querySelector(".myButton7");

buttonVariable5.addEventListener("click", function () {
  if (clrMode === "light") {
    clrMode = "dark";
    bodyTag.classList.add("dark");
    bodyTag.classList.remove("light");
  } else {
    clrMode = "light";
    bodyTag.classList.add("light");
    bodyTag.classList.remove("dark");
  }
});
// this event listener will add and remove the dark and light classes to the ody tag when the button 7 is on or off

//  set timeout function
//  we can use the setTimeout function to execute a function after a certain amount of time
//  we can use the clearTimeout function to cancel a timeout
//  we can use the setInterval function to execute a function at regular intervals
//  we can use the clearInterval function to cancel an interval

setTimeout(function () {
  console.log("Hello World! after 2 secs");
}, 2000); // this will print "Hello World!" after 2 seconds
// here we are executing a function after 5 seconds
//  set timeout takes 2 parameters , first is the function to execute 2nd is the time in mill seconds

//  set interval has the same syntax as well but it will keep running the function every 3 seconds

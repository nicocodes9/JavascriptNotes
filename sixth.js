console.log(window);
//  this will print the window object in the console
//  window object it is automatically created by the browser.
//   its a global object that contains consists of lots of properties and methods

window.console.log("hello!");
// so basically window is an object in JS that contains almost every property and method.
//  it is the parent of all objects in JS

//  document in window object
console.log(window.document);
//  this document sub-object in window object contains all the Html related items and code
//  to see the properties of the document object we can use

console.dir(window.document); // or console.dir(document);      (as window is a global object)
//  this will print the dir of the document object in the console
console.dir(document.body);
//  this will print the dir of the body object ( related to .html) in the console

//      ** Accessing html elements using DOM in JS
console.log(document.getElementById("heading1"));
//  by this we can access the element by its id name in .html   and print that in our console window
console.log(document.getElementsByClassName("para"));
//  by this we can access the element by its class name in .html   and print that in our console window
// the .getElementsByClassName returns an html collection which is very similar to an array ( as it will have index and like elements)

console.log(document.getElementsByTagName("p"));
//  by this we can access the element by its tag name in .html   and print that in our console window

//  Query selector in DOM
//  query selector returns node list
//  this query selector automatically detects the first element we intend to access in the document file
console.log(document.querySelector("#heading1"));
console.log(document.querySelector(".para"));
console.log(document.querySelector("p"));
console.log(document.querySelector("body"));
console.log(document.querySelector("html"));
console.log(document.querySelector("h1"));
console.log(document.querySelector("h2"));
//  these selectors only select the corresponding first element

//  Query selector all in DOM
console.log(document.querySelectorAll(".para"));
console.log(document.querySelectorAll("p"));
console.log(document.querySelectorAll("h1"));
console.log(document.querySelectorAll("h2"));

//  these selectors select all the elements

//  we can store the accessed elements in the form of variables in JS
let headingVariable = document.querySelector("h1");
console.log(headingVariable);
console.log(headingVariable.tagName);
// this will give the tagname for that element

// child
let childVariable = document.querySelector("div").children;
console.log(childVariable);

// inner text
let innerTextVariable = document.querySelector("p").innerText;
console.log(innerTextVariable);

// inner html
let innerHtmlVariable = document.querySelector("p").innerHTML;
console.log(innerHtmlVariable);

/* the difference of innerText and innerHtml is that one only displays the textual content ,
 while the other one displays whole Html with tags */

// outer html
let outerHtmlVariable = document.querySelector("p").outerHTML;

//  accessing the fruits div
let fruits = document.querySelector(".fruits");
console.dir(fruits);
console.log(fruits.innerText);

//  accessing and changing the text content
// fruits.innerText = "abcd";    ( this will change the entire div text to "abcd")
// cspell ignore: efgh
// fruits.innerText = fruits.innerText + "efgh";    ( this will add "efgh" to the existing text in the div )

// accessing textContent
// console.log(fruits.textContent);
//  this will display text content even when the text is hidden ( thats the difference b/w innerText and textContent)

let head1 = document.querySelector("h1");
head1.innerText += "New DOM Demo";
console.log(head1);

let listItems = document.querySelectorAll("li");
for (let i = 0; i < listItems.length; i++) {
  listItems[i].innerText += " 30 Dollars per Bag";
}
/* the elements selected with document.querySelectorAll  behave like an array object . that array object will be only modified by accessing
its indices , therefore we used the loop here */

//  DOM manipulation
//  Attributes are associated with Html elements , like class / id / src for image etc
//             accessing attributes

let divVariable = document.querySelector("div");
console.log(divVariable.getAttribute("id"));
//  this will print the id name of the div in console

// divVariable.setAttribute("id", "newID"); // this will change the id attribute to "newID"
// console.log(divVariable.getAttribute("id"));
//  this will print the changed new ID of the div

//  accessing style of an element

console.log(divVariable.style);
// this will print the style given to the div ( from style.css ) element in the console

divVariable.style.backgroundColor = "cornflowerblue"; // we can change the styling properties as well

console.log(divVariable.style.backgroundColor); // we can print individual style properties as well

//  creating new elements in JS

let newBtn = document.createElement("button");
newBtn.innerText = "Click me!";
console.log(newBtn.innerText); // we can print the inner text of the newly created button in html

//  adding created elements to the html
divVariable.append(newBtn); // here the created button will be added to the very end of the normal div we have in Html
//  append means to add an element to the very end of an element

// divVariable,prepend(newBtn);  this will add the created button to the starting of the div

// divVariable.after(newBtn);  this will add it just after and outside the div
// divVariable.before(newBtn);  this will add it just before and outside the div

//  similarly we can create other elements as well lik heading / para / div  and add them as well

//  *** removing elements in JS
let wastePara = document.querySelector("p");
wastePara.remove(); // this will remove the waste para from the html

//  append child in an unordered list
let ulVariable = document.querySelector("ul");
let liVariable = document.createElement("li");
liVariable.innerText = "Item no 4";
ulVariable.append(liVariable);

//  styling the button
newBtn.style.backgroundColor = "white";
newBtn.style.color = "cornflowerblue";
newBtn.style.padding = "7px";
newBtn.style.fontSize = "15px";
newBtn.style.border = "none";
newBtn.style.borderRadius = "7px";
newBtn.style.cursor = "pointer";
newBtn.style.marginTop = "5px";

let paragraph = document.querySelector(".para");
// adding a new class named "newClass" using classlist
paragraph.classList.add("newClass");

// class list can give us access to the classes an element have
//  class list can be eus ed to add or remove more classes to the element
//  simple replace add with remove to remove that class

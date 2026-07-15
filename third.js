//  loops in JS

for (let i = 0; i < 5; i++) {
  console.log(i);
}
//  same as C++ for loop syntax but just has the semicolons between the paranthesis elements

// to calculate the sum of n numbers using for loop

// let sum = 0;
// let n = prompt(" enter the count of numbers you want sum of");
// for (let i = 0; i < n; i++) {
//   sum = sum + i;
// }
// console.log(sum);

//  while loop

let i = 0; // printing from 1 to 5
while (i < 5) {
  console.log(i);
  i++;
}
// while loop has no semicolon in the end while the rest of loops have

//  do while loop

let j = 0; // printing from 1 to 5
do {
  console.log(j);
  j++;
} while (j < 5);

//  for of loop
//  these lops require a string variable or an array

let stringvariable = "normaltext";
let string_size = 0;

for (let i of stringvariable) {
  console.log("i= ", i);
  string_size++;
}
console.log(string_size);
//  used just for string and arrays

//  for in loop
//  used for objects and arrays aswell

let person = {
  name: "Alex",
  age: 25,
  marks: 90.5,
  hobbies: "cricket , football , reading",
  isPass: true,
};

for (let i in person) {
  console.log(i, person[i]);
}
//  it will return keys parameters () variables which are created in that object)
// the i will return the key (parameter)
//  while the person[i] will give the value in that variable / parameter of thet object

// guessing number untill its the correct game numbe using for loop

// let gameNumber = 8;

// let guessNumber = prompt("Guess a number between 1 and 10");

// while (gameNumber != guessNumber) {
//   guessNumber = prompt("You guessed it wrong ,Guess again");
// }

// alert("congrats you guessed the right number");

//  strings in JS
let exampleString = "alex";

// methods / functions  of strings
//  these methods dont change the orignal string unless str = str.ToUpperCase();
// strings areimmutable in JS

console.log(exampleString.length);
//  this will write the length of strings (total no. of chracters)

console.log(exampleString[2]);
// this will write the 3rd character of the string (indexing of this starts wih 0)

console.log(exampleString.toUpperCase());
// this will convert the string into upper case letters

console.log(exampleString.toLowerCase());
//  this will conver the string to lower case

console.log(exampleString.trim());
//  this will remove white spaces from starting and ending the string characters and words

console.log(exampleString.indexOf("l"));
//  this will return the index (location) of the character l in the string

console.log(exampleString.lastIndexOf("l"));
//  this will return the last index of the character l in the string

console.log(exampleString.slice(0, 2));
//  this will return the substring from 0th index to 2nd index

console.log(exampleString.concat(exampleString));
//  this will join the two strings

console.log(exampleString.replace("e", "y"));
//  this will replace the character e with y

console.log(exampleString.charAt(2));
//  this will return the character at 2 index no.

//  tempelate literals
let alex = {
  class: 6,
  School: "local School",
};

let literal = `the name is  ${exampleString}, i am in ${alex.class} class and i am from ${alex.School}`;
console.log(literal);
//  in template literals we can mention variables and object of varoiables aswell using the ${variablename} within it
//  these commas are backticks `` located  right beneath the escape button on the keyboard
//  writing the variables and expressions in template literals is called string inter-polation
//  we can also add expressions  suchass ${1+2+3} within the tempalate literals
//  wecam also use backslash \n in the template lliterals to jump into the next line \t provides tab space (they ar e called escape characters)
//  escape characters do count as a single character

//  practice question

let fullName = prompt(" Enter your username");

let username = `@${fullName.concat(fullName.length)}`;

console.log("your username is", username);

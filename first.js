console.log("Hello javascript");
console.log("Hello world");
//    Variales in JS
name = " James Bond 007";

x = null;
// null means empty value
//  null m value doesn't stores any value it doesn't measn zero

variable23 = undefined;
//  undefined means not know.
//  null is known to be empty but undefined is not known
console.log(name);
// ye waise hi error de rha hai kein asal main ye anaam valid hai

//     *** boolean variables in JS
isfollow = true;
//  isme kisi statement ko true ya false label kar saktay hain
notfollow = false;

console.log(isfollow);
//  this wil print true on console

//  isme kisi bhi variable main koi bhi type ki value edit kar saktay hain

// $ sign is allowed in variable name , space is not considered

//  js main keywords use karny hoty hain  like :;

let random = "myvariable";

// let keyword krnay k liye let keyword us e karna hai

//  var keyword bhi use hota hai lekin abb wo obsolete ho gya ha

console.log(random);

//  let keyword us ekarnay ke bad hum usi varaible main dubara let use nhi kar saktay. (for redecleration)
// lekin value uski direct update kr saktay hain

//  const ki value redeclare or update nhi ho sakt

const pi = 3.14;
// const pi;           *** this would be wrong coz it needs to be declared at all cost

//  this cant be changed
console.log(pi);

// let age = 27;
// typeof pi;
// typeof age;

//  type of se hum kisi variable ka datatype access kr sakty hain

{
  let aio = 25;
  console.log(aio);
}
{
  let aio = 56;
  console.log(aio);
}
//  since these varisblesare defined in seperate scopes so they ca be initializes seperatele and there scope is only linited to these blocks

//           ***   Objects in JS   ****
//  objects in js are collection of key value pairs
//  an object can contain variables of many datatypes
//  they are dclared as consts
//  objects are mutable in nature

const student = {
  fullName: "Alex",
  age: 25,
  marks: 90.5,
  hobbies: "cricket , football , reading",
  isPass: true,
};

console.log(student["age"]);
// or
console.log(student.age);
//  in brackets double quotes are necessary to put

student.age = student.age + 1;
//  we can change the value of an element of object

console.log(student.age);

//  to access student[fullName]

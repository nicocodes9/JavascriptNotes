// classes and objects in JS
// classes are templates for objects
// objects are instances of classes

//  creating an object can be done by
//                          ************     1. using object literal syntax
const person = {
  name: "John",
  age: 30,
  greet: function () {
    console.log("Hello, my name is " + this.name); // this .name here refers to person .name
    // otherwise it will return undefined
  },
}; // the properties of objects can be accessed like person.name in console
// by default every object contains the prototype object in itself
// prototype object is a special object that contains methods and properties that can be shared by all objects of
// a particular class  **** contains many methods and properties

//  prototype in JS
//  prototype is a special object that contains methods and properties that can be shared by all objects of a particular class
//  prototype is a property of the constructor function of a class
//  prototype object is used to add methods and properties to a class
//  it is also used to add the methods and function of one class in another class
//  when we use the __proto__ in a class to add the property of another class into it , the added property will be included in the prototype object
//  prototype object is a property of the constructor function of a class
// example
const salary = {
  salary: "20k",
};

const Julie = {
  name: "Julie",
  age: 27,
};
Julie.__proto__ = salary; // this will add the salary property to the prototype object
Object.setPrototypeOf(Julie, salary); // setPrototypeOf is used to set the prototype of an object

//  incase if the class prototype that is added in a class has same function name , the function that the class itself owns will be preferred in this case

//                         ***********     2. using the new keyword and a constructor function
class PersonInfo {
  constructor(name, age, id) {
    this.name = name;
    this.age = age;
    this.id = id;
  }
}
//  classes act as a template or blueprint to create objects
//  the constructor function is a special function that is used to initialize the properties of an object
//  the constructor function is called when an object is created using the new keyword
class TeslaCar {
  constructor(color, model) {
    this.color = color;
    this.model = model;
  }
}
//  creating an object using class template
let john = new PersonInfo("John", 30, 190786);
//  creating an object using class template
let teslaS = new TeslaCar("red", "model s");
// we can also use const keyword instead of let
// now if i write john in console it will give me the object john on the basis of PersonId template and give info stored in it
// i can also write john.name and it'll give me name

//  we can manipulate properties for a specific class later on also
//  we can add new properties to a class later on also
john.job = "Engineer";
john.address + "london River";
//  we can also delete properties from a class later on also
delete john.address;

console.log(john);
// inheritance of classes in JS
//  we can inherit properties of one class in another class using the extends keyword
class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
}
class Dog extends Animal {
  constructor(name, age, breed) {
    super(name, age); //  the super keyword is used to call the constructor of the parent class (Animal)
    this.breed = breed; // It allows us to access the properties and methods of the parent class
    // In this case, we're calling the constructor of Animal with the name and age parameters
  }
}

let Tony = new Dog("tony", 2, "German Shepard");
console.log(Tony);
//  now this will print the properties of tony object along with name and age from the animal(parent) class
//  if the names of methods in the parent class and child class collide , the child class method will be proffered
//  this is called method overriding

// Additional notes about the super keyword:
// - The super keyword can only be used in constructors and methods of derived classes (i.e., classes that extend another class)
// - When used in a constructor, super must be called before using the this keyword
// - The super keyword can also be used to access properties and methods of the parent class, not just the constructor
// - If you don't use the super keyword in a derived class constructor, JavaScript will automatically call the parent class constructor with no arguments. This can lead to unexpected behavior if the parent class constructor expects arguments.

//  example practice Qs
let DATA = "secret Information";

class user {
  constructor(name, age, email) {
    this.name = name;
    this.age = age;
    this.email = email;
  }
  viewData() {
    console.log(" View this website's Data =", DATA);
  }
}
let student1 = new user("Alice", 25, "example@mail.com");
console.log(student1);

let teacher1 = new user("Angela", 35, "angela@mail.com");
console.log(teacher1);
console.log(teacher1.viewData());
//  the above code will print the data of both the user objects and the viewData method

// admin class as a child class of user
class admin extends user {
  constructor(name, age, email, role) {
    super(name, age, email); //  the super keyword is used to call the constructor of
    // the parent class (user)
    this.role = role;
  }
  editData() {
    DATA = "some new Data";
    console.log("Data edited by admin =", DATA);
  }
}

let Director = new admin(
  "John Doe",
  40,
  "johndoe@email.com",
  "Director of the college , managing and Tasks"
);
console.log(Director);
console.log(Director.editData());
// console.log(DATA);

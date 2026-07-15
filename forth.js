//    Arrays in JS
//  generally same datatype variable values are stored in an array but we also can store different datatype variables(not~recommended)

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(arr);
// properties of array

console.log(arr.length);

console.log(arr[0]);

console.log(arr.length - 1);

//  array is called as an object in Javascript

//  arrays can be editable  ,, means we can re declare the element located at a specific index of an array

// like   arr[0] = 11;

//    looping over of arrays
//  we can loop over arrays using for loop, while loop, for each loop, for of , for of is a good loop way to access the array items

for (number of arr) {
  console.log(number);
  //   console.log(number.ToUpperCase);    this acn also be used if array contains strings
}

//  program to find the average of a given array of student marks

let marks = [34, 67, 75, 89, 68, 79];
let sum = 0;
for (let each of marks) {
  sum = sum + each;
  //   sum += each;
  //  now this will add every value of the marks array in the sum variable
}

let avg = sum / marks.length;
console.log("average marks of the class is", avg);

// program to apply discounts on the given prices in an array

let prices = [190, 400, 450, 570, 680];

for (let i = 0; i < prices.length; i++) {
  discount = prices[i] / 10;
  prices[i] = prices[i] - discount;

  console.log(prices[i]);
} // this program will change the prices array values to a 10% discounted prices value

//      **** Adding more items in an array in JS
let foodItems = ["pizza", "Burger", "Fries", "Chicken"];

foodItems.push("Noodles"); // always written with () instead of []
// this will add te noodles item in the array at the last possible index in the foodItems array

console.log(foodItems); // this will print the updated array with noodles item added at the end

//     *** removing items from an array
foodItems.pop();
// let deletedItem = foodItems.pop(); this can store the deleted value in the array as a variable
// this will delete an item from the end of the array and return the resultant array

console.log(foodItems);
//  this will print the updated array with noodles item deleted from the end

//     *** converting array to string

console.log(foodItems.toString());
//  to string doesn't disturbs the array itself , it just returns the items as a string while the original array remains intact

//  Array concat

let fruits = ["orange", "apples", "grapes", " bananas"];
let newFruits = fruits.concat("mangoes");
console.log(newFruits);
let vegetables = ["potato", "tomato", "cabbage", "reddish"];
let allItems = fruits.concat(vegetables);
console.log(allItems);
//  by this way we can concat both the arrays

//  shift and unshift in array methods
fruits.unshift("pear");
console.log(fruits);
//  now this will add the pear word in the starting of fruits array

fruits.shift();
console.log(fruits);
//  this will remove the first elements from the starting array
//   ***** slice method in array   ( return a piece of an array between/ from a specified indices)

console.log(vegetables.slice(0, 3)); // the last index 3 mentioned will be non inclusive in this method
console.log(vegetables.slice(2)); // if i specify just one index to slice it will return the items from that index to the end of the array

//  splice method in array
vegetables.splice(2, 0, "carrot");
//  the first index is where we want to insert the new item, the second index is how
// many elements we want to delete from the array (including and starting from that index)
// last index is which new items we want add in the array ( at the first specified index in splice)
console.log(vegetables);
//  if we do not specify the items to delete in splice , then it will delete all the elements from the specified index
//  if we do not specify any of the index then it will return no change in the original array

let companies = [
  "Bloomberg",
  "Microsoft",
  "Uber",
  "Amazon",
  "Google",
  "Nvidia",
  "OpenAi",
];
// companies.shift();
console.log(companies);
companies.splice(2, 1, "AMD");
console.log(companies);
companies.push("Dell");
console.log(companies);

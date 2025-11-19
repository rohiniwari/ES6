// emplate Literals & Shorthands
// Submit the Github Repo Link
// (Focus: template strings, object shorthand, methods)
// a) Create a variable username and course and print: "Hello , welcome to the course!" using template literals.

// b) Convert the below object into shorthand syntax:

// const name = "Sam";
// const age = 21;
// const student = {
//   name: name,
//   age: age,
//   greet: function () {
//     console.log("Hello");
//   }
// };
// c) Create a function getFullName(first, last) using arrow function shorthand (no return keyword).

const username = "Rohini";
const course = "Web Development";

console.log(`Hello ${username}, welcome to the ${course} course!`);
const name = "Sam";
const age = 21;

const student = {
  name,
  age,
  greet() {
    console.log("Hello");
  }
};
const getFullName = (first, last) => `${first} ${last}`;
console.log(getFullName("Rohini", "Sharma"));
// Output: "Hello Rohini, welcome to the Web Development course!"
// student.greet(); // Output: "Hello"
// console.log(getFullName("Rohini", "Sharma")); // Output: "Rohini Sharma"
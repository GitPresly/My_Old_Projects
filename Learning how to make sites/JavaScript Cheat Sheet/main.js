//In MDN there are many JS resources, including a JavaScript guide, reference, and tutorials.
// TypeScript is a superset of JavaScript, meaning it adds additional features to JavaScript.


/* Shows an Alert when you start up the page or run the console
alert ('Hello World') */

/* Prints in the console Hello World:  console.log('Hello World');
 Shows an error in the console: console.error('This is an error');
 Shows a warning in the console: console.warn('This is a warning'); */

//Variables: var(no longer in use in modern coding), let (lets something become something else/ reasign values), const (Sets a const)

/*let age = 30;
age = 31; reasigns value
console.log(age);*/

/*const age = 30;
age = 31; // This will throw an error because you cannot reassign a const variable 

/* Data Types: String, Number, Boolean, Symbols, null, undefined

const name = 'John';
const age = 30;
const rating = 4.5;
const isCool = true;
const x = null;
const y = undefined;
let z; //Also Undefined

console.log(typeof x); // Outputs: object (this is a known JavaScript quirk/bug, isn't actually an object it is null) */


/*Concatination and Template String
const name = 'John';
const age = 30;

// Concatenation
console.log('My name is ' + name + ' and I am ' + age);
// Template String
console.log(`My name is ${name} and I am ${age}`); // This is the preferred way to do it in modern JavaScript */

/*
const s = 'Hello World';

console.log(s.length); // Outputs: 11
console.log(s.toUpperCase()); // Outputs: HELLO WORLD 
console.log(s.substring(0, 5)); // Outputs: Hello 
console.log(s.substring(0, 5).upperCase()); // Outputs: HELLO
console.log(s.split('')); // Outputs: ['H', 'e', 'l', 'l', 'o', ' ', 'W', 'o', 'r', 'l', 'd'] 

const s = 'technology, code, programming, development';
console.log(s.split(', ')); // Outputs: ['technology', 'code', 'programming', 'development'] */


// Arrays: A collection of items, can be of any data type, can be mixed types, can be nested
/*const numbers = [1, 2, 3, 4, 5];
const fruits = ['apple', 'banana', 'orange', 'pear'];
console.log(numbers[0]); // Outputs: 1
console.log(fruits[1]); // Outputs: banana
console.log(fruits.length); // Outputs: 4 
fruits[3]= 'grape'; // Reassigns the value at index 3/ Adds Grapes to the array
console.log(fruits); // Outputs: ['apple', 'banana', 'orange', 'grape']

 Array Methods: push, pop, shift, unshift, splice, slice, indexOf, includes
fruits.push('kiwi'); // Adds kiwi to the end of the array
fruits.pop(); // Removes the last item from the array
fruits.shift(); // Removes the first item from the array
fruits.unshift('strawberry'); // Adds strawberry to the beginning of the array
fruits.splice(2, 1); // Removes the item at index 2 (orange)
fruits.slice(1, 3); // Returns a new array with the items from index 1 to index 3 (not including index 3)
console.log(fruits.indexOf('banana')); // Outputs: 1 (the index of banana in the array)
console.log(fruits.includes('apple')); // Outputs: true (checks if apple is in the array) */



/* const person = {
  firstName: 'John',
    lastName: 'Doe',
    age: 30,
    hobbies: ['music', 'movies', 'sports'],
    address: {
        street: '50 Main St',
        city: 'Boston',
        state: 'MA'
    }
};
console.log(person); // Outputs the entire person object 
console.log(person.firstName, lastName); // Outputs: John Doe
console.log(person.hobbies[1]); // Outputs: movies
console.log(person.address.city); // Outputs: Boston 

const {firstName, lastName, address: {city}} = person; // Destructuring
console.log(firstName, lastName, city); // Outputs: John Doe Boston 

person.email = 'presly56782@gmail.com'
console.log(person); // Outputs the entire person object with the new email property */


/* const todos = [
    {
        id: 1,
        text: 'Take out trash',
        isCompleted: true
    },
    {
        id: 2,
        text: 'Meeting with boss',
        isCompleted: true
    },
    {
        id: 3,
        text: 'Dentist appointment',
        isCompleted: false
    }
];

console.log(todos); // Outputs the entire todos array
console.log(todos[1].text); // Outputs: Meeting with boss */

/* JSON (JavaScript Object Notation) is a format for storing and exchanging data, there is this site freeformatter.com which can format JSON data for you
const todoJSON = JSON.stringify(todos); // Converts the todos array to a JSON string 
console.log(todoJSON); // Outputs the JSON string 
/* const todoObj = JSON.parse(todoJSON); // Converts the JSON string back to an object
console.log(todoObj); // Outputs the todos array as an object */


/*
for (let i = 0; i < 10; i++) {
    console.log(`For Loop Number: ${i}`);
}

white (i < 10) {
    console.log(`While Loop Number: ${i}`);
    i++;
} */

    /* Loop through the todos array and print the text of each todo
    for (let i = 0; i < 10; i++) {
        console.log(todos[i].text);
    } 

    
    for (let todo of todos) {
        console.log(todo.text); 
    } 

    forEach,map,filter,reduce

    todos.forEach(function(todo) {
    console.log(todo.text);
    }); //Outputs the text of each todo in the console

   const todoTexts = todos.map(function(todo) {
    return todo.text;
}); //Outputs an array of the text of each todo

const completedTodos = todos.filter(function(todo) {
    return todo.isCompleted === true;
}); //Outputs an array of todos that are completed 

const total = todos.reduce(function(total, todo) {
    return total + todo.id;
}, 0); //Outputs the sum of the id's of all todos

const todoCompleted = todo.filter (function(todo) {
return todo.isCompleted === true;
}).map(function(todo) {
return todo.text
})
console.log (todoCompleted); */


/* 
function addNums (num1 = 1, num2 = 1) {
return num1+num2;
} 
console.log (addNums (5,5)) //Long way
 
const addNums = (num1 = 1, num2 = 1) => {
return num1 + num2
}
console.log(addNums(5,5)) //Same as the above one-short way\

//It can also be done like this:
 const addNums (num1 = 1, num2 = 1) => console.log (num1 + num2);
 addNums (5,5) 

 //If you want to return something do it like this:
const addNums (num1 = 1, num2 = 1) => num1 + num2;
 console.log (addNums (5,5)) */



 //Object Orientated Programming- Whatever we are doing with Galka Power
 //you can create an dob (date if birth) object which gives you the exact date (Fri Sep 09 2008 00:00:00 GMT-0500 (Eastern Standard Time))
 //console.log (person2.dob.getFullYear()); //Outputs the Year (2008)












 

 /*This is from the YT page: 
 
 // LOGGING OUTPUT
alert('Hello World'); // Do not use for debugging. Stops script and only strings
console.log('Hello World');
console.error('This is an error');
console.warn('This is a warning');


// VARIABLES - var, let, const
let age = 30;

// let can be re-assigned, const can not
age = 31;


// DATA TYPES - String, Number, Boolean, null, undefined
const name = 'Brad';
const age = 37;
const rating = 3.5;
const isCool = true;
const x = null;
const y = undefined;
let z; // undefined

// Check type
console.log(typeof z);


// STRINGS

// Concatenation
console.log('My name is ' + name + ' and I am ' + age);
// Template literal (better)
console.log(`My name is ${name} and I am ${age}`);

// String methods & properties
const s = 'Hello World';
let val;
// Get length
val = s.length;
// Change case
val = s.toUpperCase();
val = s.toLowerCase();
// Get sub string
val = s.substring(0, 5);
// Split into array
val = s.split('');



// ARRAYS - Store multiple values in a variable
const numbers = [1,2,3,4,5];
const fruits = ['apples', 'oranges', 'pears', 'grapes'];
console.log(numbers, fruit);

// Get one value - Arrays start at 0
console.log(fruits[1]);

// Add value
fruits[4] = 'blueberries';

// Add value using push()
fruits.push('strawberries');

// Add to beginning
fruits.unshift('mangos');

// Remove last value
fruits.pop();

// // Check if array
console.log(Array.isArray(fruits));

// // Get index
console.log(fruits.indexOf('oranges'));



// OBJECT LITERALS
const person = {
  firstName: 'John',
  age: 30,
  hobbies: ['music', 'movies', 'sports'],
  address: {
    street: '50 Main st',
    city: 'Boston',
    state: 'MA'
  }
}

// Get single value
console.log(person.name)

// Get array value
console.log(person.hobbies[1]);

// Get embedded object
console.log(person.address.city);

// Add property
person.email = 'jdoe@gmail.com';

// Array of objects
const todos = [
  {
    id: 1,
    text: 'Take out trash',
    isComplete: false
  },
  {
    id: 2,
    text: 'Dinner with wife',
    isComplete: false
  },
  {
    id: 3,
    text: 'Meeting with boss',
    isComplete: true
  }
];

// Get specific object value
console.log(todos[1].text);

// Format as JSON
console.log(JSON.stringify(todos));


// LOOPS

// For
for(let i = 0; i <= 10; i++){
  console.log(`For Loop Number: ${i}`);
}

// While
let i = 0
while(i <= 10) {
  console.log(`While Loop Number: ${i}`);
  i++;
}

// Loop Through Arrays
// For Loop
for(let i = 0; i < todos.length; i++){
  console.log(` Todo ${i + 1}: ${todos[i].text}`);
}

// For...of Loop
for(let todo of todos) {
  console.log(todo.text);
}


// HIGH ORDER ARRAY METHODS (show prototype)

// forEach() - Loops through array
todos.forEach(function(todo, i, myTodos) {
  console.log(`${i + 1}: ${todo.text}`);
  console.log(myTodos);
});

// map() - Loop through and create new array
const todoTextArray = todos.map(function(todo) {
  return todo.text;
});

console.log(todoTextArray);

// filter() - Returns array based on condition
const todo1 = todos.filter(function(todo) {
  // Return only todos where id is 1
  return todo.id === 1; 
});


// CONDITIONALS

// Simple If/Else Statement
const x = 30;

if(x === 10) {
  console.log('x is 10');
} else if(x > 10) {
  console.log('x is greater than 10');
} else {
  console.log('x is less than 10')
}

// Switch
color = 'blue';

switch(color) {
  case 'red':
    console.log('color is red');
  case 'blue':
    console.log('color is blue');
  default:  
    console.log('color is not red or blue')
}

// Ternary operator / Shorthand if
const z = color === 'red' ? 10 : 20;



// FUNCTIONS
function greet(greeting = 'Hello', name) {
  if(!name) {
    // console.log(greeting);
    return greeting;
  } else {
    // console.log(`${greeting} ${name}`);
    return `${greeting} ${name}`;
  }
}


// ARROW FUNCTIONS
const greet = (greeting = 'Hello', name = 'There') => `${greeting} ${name}`;
console.log(greet('Hi'));


// OOP (OBJECT ORIENTATED PROGRAMMING)

// Constructor Function
function Person(firstName, lastName, dob) {
  // Set object properties
  this.firstName = firstName;
  this.lastName = lastName;
  this.dob = new Date(dob); // Set to actual date object using Date constructor
  // this.getBirthYear = function(){
  //   return this.dob.getFullYear();
  // }
  // this.getFullName = function() {
  //   return `${this.firstName} ${this.lastName}`
  // }
}

// Get Birth Year
Person.prototype.getBirthYear = function () {
  return this.dob.getFullYear();
}

// Get Full Name
Person.prototype.getFullName = function() {
  return `${this.firstName} ${this.lastName}`
}


// Instantiate an object from the class
const person1 = new Person('John', 'Doe', '7-8-80');
const person2 = new Person('Steve', 'Smith', '8-2-90');

console.log(person2);

// console.log(person1.getBirthYear());
// console.log(person1.getFullName());



// Built in constructors
const name = new String('Kevin');
console.log(typeof name); // Shows 'Object'
const num = new Number(5);
console.log(typeof num); // Shows 'Object'


// ES6 CLASSES
class Person {
  constructor(firstName, lastName, dob) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.dob = new Date(dob);
  }

  // Get Birth Year
  getBirthYear() {
    return this.dob.getFullYear();
  }

  // Get Full Name
  getFullName() {
    return `${this.firstName} ${this.lastName}`
  }
}

const person1 = new Person('John', 'Doe', '7-8-80');
console.log(person1.getBirthYear());


// ELEMENT SELECTORS !!!!!

// Single Element Selectors
console.log(document.getElementById('my-form'));
console.log(document.querySelector('.container'));
// Multiple Element Selectors
console.log(document.querySelectorAll('.item'));
console.log(document.getElementsByTagName('li'));
console.log(document.getElementsByClassName('item'));

const items = document.querySelectorAll('.item');
items.forEach((item) => console.log(item));


// MANIPULATING THE DOM
const ul = document.querySelector('.items');
// ul.remove();
// ul.lastElementChild.remove();
ul.firstElementChild.textContent = 'Hello';
ul.children[1].innerText = 'Brad';
ul.lastElementChild.innerHTML = '<h1>Hello</h1>';

const btn = document.querySelector('.btn');
// btn.style.background = 'red';


// EVENTS

// Mouse Event
btn.addEventListener('click', e => {
  e.preventDefault();
  console.log(e.target.className);
  document.getElementById('my-form').style.background = '#ccc';
  document.querySelector('body').classList.add('bg-dark');
  ul.lastElementChild.innerHTML = '<h1>Changed</h1>';
});

// Keyboard Event
const nameInput = document.querySelector('#name');
nameInput.addEventListener('input', e => {
  document.querySelector('.container').append(nameInput.value);
});


// USER FORM SCRIPT

// Put DOM elements into variables
const myForm = document.querySelector('#my-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const msg = document.querySelector('.msg');
const userList = document.querySelector('#users');

// Listen for form submit
myForm.addEventListener('submit', onSubmit);

function onSubmit(e) {
  e.preventDefault();
  
  if(nameInput.value === '' || emailInput.value === '') {
    // alert('Please enter all fields');
    msg.classList.add('error');
    msg.innerHTML = 'Please enter all fields';

    // Remove error after 3 seconds
    setTimeout(() => msg.remove(), 3000);
  } else {
    // Create new list item with user
    const li = document.createElement('li');

    // Add text node with input values
    li.appendChild(document.createTextNode(`${nameInput.value}: ${emailInput.value}`));

    // Add HTML
    // li.innerHTML = `<strong>${nameInput.value}</strong>e: ${emailInput.value}`;

    // Append to ul
    userList.appendChild(li);

    // Clear fields
    nameInput.value = '';
    emailInput.value = '';
  }
}
  

*/
  
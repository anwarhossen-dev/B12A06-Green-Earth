---
🌴 API Endpoints
---

1. Get 🌴All Plants

```bash
https://openapi.programming-hero.com/api/plants
```

2. Get 🌴All categories <br/>

```bash
https://openapi.programming-hero.com/api/categories
```

3. Get 🌴plants by categories <br/>

```bash
https://openapi.programming-hero.com/api/category/${id}
```

```bash
https://openapi.programming-hero.com/api/category/1
```

4. Get 🌴Plants Detail <br/>

```bash
https://openapi.programming-hero.com/api/plant/${id}
```

```bash
https://openapi.programming-hero.com/api/plant/1
```

---

## ✅ Main Requirements

#### 1) Navbar

- Website **logo/name** on the **left**
- **Menu items** in the **center**
- **Plant a Tree button** on the **right**

#### 2) Banner

- A **background image**
- A **title** and **subtitle**
- A **centered button**

#### 3) About Campaign

- **Section heading**
- **Image on the left**, **text on the right**

#### 4) Our Impact Section

- Show **3 cards** with campaign **statistics**

#### 5) Plant a Tree Today Section & Footer

- **Form**: Name, Email, Number of Trees
- **Footer** with copyright info

#### 6) Responsiveness

- Website must be **mobile responsive**

---

#### 7) Create a README file to answer the following question-

#### 1) What is the difference between var, let, and const?

## 1) Answer

Var, let, and const are the three keywords used to declare variables in JavaScript. The main differences between them are:

Scope
var: A variable declared with var has function scope. This means that if a variable is declared inside a function, it can only be accessed within that function. It cannot be accessed outside the function. However, it is not block-scoped. That is, even if it is declared inside {}, it can be accessed from outside.

let: A variable declared with let has block scope. This means that if it is declared inside {} (such as an if statement, for loop, or a function), it can only be accessed within that block. It cannot be accessed outside the block. It is more controlled and protected than var.

const: A variable declared with const also has block scope, just like let.

Reassignment
var: A variable declared with var can be reassigned. That is, once it has been assigned a value, it can be changed later.

let: A variable declared with let can also be reassigned.

const: A variable declared with const cannot be reassigned. Once a value is set, that value cannot be changed. Therefore, it is used for variables whose value is fixed or unchangeable.

Hoisting
var: A variable declared with var is hoisted. This means that it can be used before the variable is declared. However, the value is undefined.

let and const: Variables declared with let and const are also hoisted, but they do not behave like var. Trying to use the variable before it is declared will throw a ReferenceError. This is due to a condition called "Temporal Dead Zone".

Summary 📚
Properties var let const
Scope Function Scope Block Scope Block Scope
Reassignment ✅ Possible ✅ Possible ❌ Impossible
Hoisting ✅ Either (value remains undefined) ❌ Either (but throws ReferenceError) ❌ Either (but throws ReferenceError)

Export to Sheets
Typically, in modern JavaScript (ES6+) development, let and const are used instead of var. If the value of the variable does not need to be changed, then const should be used, as it makes the code safer and simpler to understand. If the value needs to be changed, then let is used.

#### 2) What is the difference between map(), forEach(), and filter()?

## 2) Answer

map(), forEach(), and filter() - These are all methods used to operate on arrays in JavaScript. The main difference between them is what they return and what their purpose is.

forEach()
The forEach() method runs a function for each element of the array. Its main purpose is to loop over the array and perform a specific action on each element. For example: printing to the console or updating an external variable.

What Returns: forEach() always returns undefined. It does not create a new array.

Use case: When you need to loop over each element of an array and create a side effect, such as updating the DOM, logging data, or calling an API for each item.

Example:

JavaScript

const numbers = [1, 2, 3];
numbers.forEach(num => console.log(num \* 2)); // Output: 2, 4, 6
map()
The map() method creates a new array by running a function on each element of the original array. This new array contains the results of the function.

What it returns: map() returns a new array with the same number of elements as the original array. It leaves the original array unchanged.

Use case: When you need to transform or transform each element of an array and store those results in a new array.

Example:

JavaScript

const numbers = [1, 2, 3];
const doubledNumbers = numbers.map(num => num \* 2);
console.log(doubledNumbers); // Output: [2, 4, 6]
filter()
The filter() method creates a new array that contains only those elements that meet a specific condition. This condition is defined by a function, which if true returns the element is added to the new array, and if false returns it is removed.

What it returns: filter() returns a new array, which is a subset of the original array. It leaves the original array unchanged.

Use case: When you need to create a new array by selecting specific elements from an array based on a condition.

Example:

JavaScript

const numbers = [1, 2, 3, 4, 5];
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // Output: [2, 4]
Summary
Features forEach() map() filter()
Returns undefined A new array A new array
Purpose Side-effects Iteration Transformation Selection
Does not change the original array (but may change the elements inside) No No

#### 3) What are arrow functions in ES6?

## 3) Answer

Arrow Functions are a new feature of ES6 (ECMAScript 2015), which is a shorthand way of writing functions. It uses the => (arrow) symbol, hence the name.

Main Features of Arrow Functions

1. Concise Syntax:
   Arrow functions are much shorter than regular function expressions.

Regular Functions:

JavaScript

function add(a, b) {
return a + b;
}
Arrow Functions:

JavaScript

const add = (a, b) => a + b; 2. Different Behavior of this Keyword:
The most important feature of arrow functions is the behavior of their this keyword. In regular functions, the this keyword changes according to the context in which it is called. But in arrow functions, this takes the value of this from its parent scope (lexical scope). This avoids confusion about the value of this inside the function.

Example:

JavaScript

const obj = {
name: "User",
greet: function() {
// Here 'this' refers to obj
console.log("Hello, " + this.name);

// Using arrow functions
setTimeout(() => {
// Here 'this' refers to obj from its parent scope (greet function)
// console.log("Hello again, " + this.name);
}, 1000);
}
};
obj.greet(); 3. Implicit Return:
If the body of the function contains only one expression, then the return keyword can be omitted.

Example:

JavaScript

// Implicit return
const square = num => num \* num;

// This is equivalent to the following function
const square = (num) => {
return num \* num;
}; 4. When should it be used?

When a function needs to be passed as an argument to another function (e.g. map(), filter(), reduce()).

When the use of the this keyword is convenient and to avoid any problems with context.

For writing short and one-line functions.

Some limitations
The arguments keyword cannot be accessed.

Cannot be used as a constructor function.

Cannot use the yield keyword.

In short, arrow functions make code more concise, straightforward, and modern, especially when dealing with this context.

#### 4) How does destructuring assignment work in ES6?

## 4) Answer

Array Destructuring
In array destructuring, we use square brackets [] and assign the elements of the array to variables according to their position or index.

General Method (ES5):

JavaScript

const colors = ['red', 'green', 'blue'];
const color1 = colors[0];
const color2 = colors[1];
console.log(color1, color2); // Output: red green
Destructuring Assignment (ES6):

JavaScript

const colors = ['red', 'green', 'blue'];
const [color1, color2] = colors;
console.log(color1, color2); // Output: red green
Some important uses:

Skipping specific elements: If you don't want to take an element at an index, you can simply skip it using a comma , .

JavaScript

const fruits = ['apple', 'banana', 'mango'];
const [firstFruit, , thirdFruit] = fruits;
console.log(firstFruit, thirdFruit); // Output: apple mango
Swapping variables: Swapping the values ​​of two variables without using a temporary variable.

JavaScript

let a = 1;
let b = 2;
[a, b] = [b, a]; // a = 2, b = 1
Object Destructuring
In object destructuring, we use curly brackets {} and assign values ​​to variables according to the property name.

Simple method (ES5):

JavaScript

const user = { name: 'Rahim', age: 30 };
const userName = user.name;
const userAge = user.age;
console.log(userName, userAge); // Output: Rahim 30
Destructuring Assignment (ES6):

JavaScript

const user = { name: 'Rahim', age: 30 };
const { name, age } = user;
console.log(name, age); // Output: Rahim 30
Some important uses:

Variables with different names: If you don't want to name the variable to match the property name, you can use a colon : to give it a different name.

JavaScript

const user = { name: 'Karim', age: 40 };
const { name: myName, age: myAge } = user;
console.log(myName, myAge); // Output: Karim 40
Nested Destructuring: It is easy to extract values ​​from nested objects.

JavaScript

const person = {
firstName: 'Ahmed',
address: { city: 'Dhaka' }
};
const { firstName, address: { city } } = person;
console.log(firstName, city); // Output: Ahmed Dhaka
Use in function parameters: It is very useful to extract properties directly from the object passed as an argument to the function.

JavaScript

function displayDetails({ name, age }) {
console.log(`Name: ${name}, Age: ${age}`);
}
const person = { name: 'Jahid', age: 25 };
displayDetails(person); // Output: Name: Jahid, Age: 25
<br>

JavaScript Destructuring Bangla Tutorial
This video discusses the use and syntax of destructuring assignments in detail.

#### 5) Explain template literals in ES6. How are they different from string concatenation?

## 5) Answer

Template Literals are a feature of ES6, which is a modern and flexible way to write strings. It is written with backticks (`) instead of single (') or double quotes (") like regular strings. Its main advantage is that variables and expressions can be easily embedded in it, which is much more convenient than string concatenation.

Template Literals vs. String Concatenation

1. Inserting variables and expressions:

String Concatenation: It uses the + operator to add variables or other strings to a string. This can be complicated and messy, especially when there are multiple variables.

JavaScript

const name = "Rahim";
const age = 30;
const message = "My name is " + name + " and I am " + age + " years old.";
console.log(message); // Output: My name is Rahim and I am 30 years old.
Template Literals: It allows you to insert variables or any JavaScript expression directly into a string using the dollar sign and curly brackets (${}) This makes the code much cleaner and easier to read.

JavaScript

const name = "Rahim";
const age = 30;
const message = `My name is ${name} and I am ${age} years old.`;
console.log(message); // Output: My name is Rahim and I am 30 years old.
Here, ${name} and ${age} are placeholders that are replaced with the values ​​of their respective variables.

2. Writing multi-line strings:

String concatenation: Writing multi-line strings requires using \n to enter a new line, which makes the code less readable.

JavaScript

const multiLineString = "Hello there.\n" + "This is a new line.";
console.log(multiLineString);
Template literals: Using template literals, you can write multi-line strings directly by pressing Enter. It shows the code as it is, which is much easier. Convenient.

JavaScript

const multiLineString = `Hello there.
This is a new line.`;
console.log(multiLineString);

### **Summary of key differences**

| Features               | Template Literals                                     | String Concatenation                                                       |
| :--------------------- | :---------------------------------------------------- | :------------------------------------------------------------------------- |
| **Syntax**             | Uses backticks (` `` `).                              | Uses single (`'`) or double (`"`) quotes and adds with the `+` operator.   |
| **Variable Insertion** | Easily inserts variables and expressions using `${}`. | Requires adding variables with the `+` operator, which can be complicated. |
| **Multi-line Strings** | Can be used directly by typing a newline.             | ​​Requires using the `\n` character.                                       |
| **Readability**        | The code is much cleaner and easier to read.          | Having multiple variables can make code messy.                             |

In short, template literals are a modern and efficient way to handle strings, which are used to concatenate strings.

## ⚙️ Functionalities

1. Category Loading
   Load Tree Categories dynamically on the left side.

2. Category Click → Tree Data
   On clicking a category: load trees of that category.

Display in a 3-column card layout.

3.  Card Contents
    Each card includes:

           - Image

           -  Name

           - Short description

           - Category

           - Price

           - Add to Cart button

4.  Modal on Card Click
    Clicking a tree name on a card opens a modal with full tree details.

## 🧪 Challenges

    1) Add to Cart
    Clicking Add to Cart: - Adds the tree to Cart List
                          - Shows tree name

    2) Total Calculation
    Calculate total price of trees in cart.

    3) Remove from Cart
    Clicking ❌ removes tree and deducts price from total.

    4) Loading Spinner
    Show spinner while data is loading.

    5) Active Button State
    Highlight active category button when selected.

🧰 Technology Stack:

        HTML

        CSS (Vanilla / Tailwind / DaisyUI)

        JavaScript (Vanilla only, no frameworks)

📌 Rules
✅ At least 5 meaningful commits

❌ No dummy text or Lorem Ipsum — must use relevant content

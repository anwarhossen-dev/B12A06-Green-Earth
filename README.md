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

#

#### 6 Responsiveness

- Website must be **mobile responsive**

---

### 7 Create a README file to answer the following question-

### 1 What is the difference between var, let, and const?

## 1 Answer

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

#### 2 What is the difference between map(), forEach(), and filter()?

## 2 Answer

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
The filter() method creates a new array that contains only those elements that meet a specific condition. This condition is defined by a function, which if trust

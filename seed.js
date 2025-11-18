const mongoose = require('mongoose');
const Course = require('./models/Course');
const Lesson = require('./models/Lesson');
require('dotenv').config();

const MONGODB_URI = process.env.const_uri || 'mongodb+srv://umarfarooq64317_db_user:Umarr808253@cluster3.c8t6o9q.mongodb.net/?appName=Cluster3';

// Sample lessons content
const lessonsData = {
  html: [
    {
      title: 'HTML Basics',
      slug: 'html-basics',
      order: 1,
      content: `# HTML Basics

HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of a web page.

## What is HTML?

HTML consists of a series of elements that tell the browser how to display content. Elements are represented by tags.

## Basic HTML Structure

\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <title>My First Page</title>
</head>
<body>
    <h1>Hello World!</h1>
    <p>This is my first HTML page.</p>
</body>
</html>
\`\`\`

## Common HTML Tags

- **<h1> to <h6>**: Headings (h1 is largest)
- **<p>**: Paragraphs
- **<a>**: Links
- **<img>**: Images
- **<div>**: Container/division
- **<span>**: Inline container

## Example

\`\`\`html
<h1>Welcome to HTML</h1>
<p>HTML is easy to learn!</p>
<a href="https://example.com">Visit Example</a>
\`\`\`

Start building your first HTML page today!`
    },
    {
      title: 'HTML Forms',
      slug: 'html-forms',
      order: 2,
      content: `# HTML Forms

Forms are essential for collecting user input on web pages.

## Form Structure

\`\`\`html
<form action="/submit" method="POST">
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" required>
    
    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>
    
    <button type="submit">Submit</button>
</form>
\`\`\`

## Input Types

- **text**: Single-line text input
- **email**: Email address
- **password**: Password field (hidden)
- **number**: Numeric input
- **date**: Date picker
- **checkbox**: Checkbox
- **radio**: Radio button
- **submit**: Submit button

## Form Attributes

- **action**: Where to send form data
- **method**: HTTP method (GET or POST)
- **required**: Makes field mandatory
- **placeholder**: Hint text

## Example Form

\`\`\`html
<form>
    <input type="text" placeholder="Enter your name" required>
    <input type="email" placeholder="Enter your email" required>
    <textarea placeholder="Your message"></textarea>
    <select>
        <option>Option 1</option>
        <option>Option 2</option>
    </select>
    <button type="submit">Send</button>
</form>
\`\`\`

Forms are crucial for user interaction!`
    },
    {
      title: 'HTML Tables',
      slug: 'html-tables',
      order: 3,
      content: `# HTML Tables

Tables are used to display data in rows and columns.

## Basic Table Structure

\`\`\`html
<table>
    <thead>
        <tr>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>John</td>
            <td>25</td>
            <td>New York</td>
        </tr>
        <tr>
            <td>Jane</td>
            <td>30</td>
            <td>London</td>
        </tr>
    </tbody>
</table>
\`\`\`

## Table Elements

- **<table>**: Container for table
- **<thead>**: Table header
- **<tbody>**: Table body
- **<tr>**: Table row
- **<th>**: Header cell
- **<td>**: Data cell

## Table Attributes

- **colspan**: Merge columns
- **rowspan**: Merge rows
- **border**: Add border (use CSS instead)

## Styled Table Example

\`\`\`html
<table style="width:100%; border-collapse: collapse;">
    <tr>
        <th style="border: 1px solid #ddd; padding: 8px;">Product</th>
        <th style="border: 1px solid #ddd; padding: 8px;">Price</th>
    </tr>
    <tr>
        <td style="border: 1px solid #ddd; padding: 8px;">Laptop</td>
        <td style="border: 1px solid #ddd; padding: 8px;">$999</td>
    </tr>
</table>
\`\`\`

Tables help organize data effectively!`
    },
    {
      title: 'HTML SEO',
      slug: 'html-seo',
      order: 4,
      content: `# HTML SEO Best Practices

SEO (Search Engine Optimization) helps your website rank higher in search results.

## Meta Tags

\`\`\`html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Your page description">
    <meta name="keywords" content="keyword1, keyword2">
    <title>Your Page Title</title>
</head>
\`\`\`

## Semantic HTML

Use semantic elements for better SEO:

- **<header>**: Site header
- **<nav>**: Navigation
- **<main>**: Main content
- **<article>**: Article content
- **<section>**: Section of content
- **<aside>**: Sidebar
- **<footer>**: Footer

## Alt Text for Images

Always include alt text for images:

\`\`\`html
<img src="image.jpg" alt="Descriptive text about the image">
\`\`\`

## Heading Hierarchy

Use headings in order (h1 → h2 → h3):

\`\`\`html
<h1>Main Title</h1>
<h2>Section Title</h2>
<h3>Subsection Title</h3>
\`\`\`

## Best Practices

1. Use descriptive titles
2. Include meta descriptions
3. Use semantic HTML
4. Add alt text to images
5. Create clean URL structure
6. Use proper heading hierarchy

SEO improves your website's visibility!`
    },
    {
      title: 'HTML Best Practices',
      slug: 'html-best-practices',
      order: 5,
      content: `# HTML Best Practices

Follow these practices for clean, maintainable HTML code.

## Code Organization

- Use proper indentation
- Comment complex sections
- Keep code DRY (Don't Repeat Yourself)
- Use consistent naming conventions

## Accessibility

\`\`\`html
<!-- Good: Semantic and accessible -->
<button aria-label="Close menu">×</button>
<input type="text" aria-label="Search" placeholder="Search...">
\`\`\`

## Performance

- Minimize HTML size
- Use appropriate tags
- Avoid inline styles (use CSS)
- Optimize images

## Validation

Always validate your HTML:

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Valid HTML</title>
</head>
<body>
    <!-- Content -->
</body>
</html>
\`\`\`

## Modern HTML5

Use HTML5 features:

- Semantic elements
- Form validation
- Audio/Video tags
- Canvas for graphics

## Tips

1. Always close tags
2. Use lowercase for tags
3. Quote attribute values
4. Validate your code
5. Test in multiple browsers

Following best practices makes your code professional!`
    }
  ],
  css: [
    {
      title: 'CSS Selectors',
      slug: 'css-selectors',
      order: 1,
      content: `# CSS Selectors

Selectors are patterns used to select elements for styling.

## Basic Selectors

\`\`\`css
/* Element selector */
p { color: blue; }

/* Class selector */
.my-class { color: red; }

/* ID selector */
#my-id { color: green; }
\`\`\`

## Combinator Selectors

\`\`\`css
/* Descendant */
div p { color: blue; }

/* Child */
div > p { color: red; }

/* Adjacent sibling */
div + p { color: green; }

/* General sibling */
div ~ p { color: orange; }
\`\`\`

## Attribute Selectors

\`\`\`css
/* Has attribute */
[type] { border: 1px solid; }

/* Exact value */
[type="text"] { color: blue; }

/* Contains value */
[class*="btn"] { padding: 10px; }
\`\`\`

## Pseudo-classes

\`\`\`css
a:hover { color: red; }
input:focus { border: 2px solid blue; }
li:first-child { font-weight: bold; }
li:nth-child(2n) { background: #f0f0f0; }
\`\`\`

## Pseudo-elements

\`\`\`css
p::before { content: "→ "; }
p::after { content: " ←"; }
p::first-line { font-weight: bold; }
\`\`\`

Master selectors to control your styling precisely!`
    },
    {
      title: 'CSS Flexbox',
      slug: 'css-flexbox',
      order: 2,
      content: `# CSS Flexbox

Flexbox is a layout method for arranging items in rows or columns.

## Flex Container

\`\`\`css
.container {
    display: flex;
    flex-direction: row; /* or column */
    justify-content: center; /* main axis */
    align-items: center; /* cross axis */
    flex-wrap: wrap;
}
\`\`\`

## Flex Properties

### Container Properties

- **flex-direction**: row, column, row-reverse, column-reverse
- **justify-content**: flex-start, center, flex-end, space-between, space-around
- **align-items**: flex-start, center, flex-end, stretch
- **flex-wrap**: nowrap, wrap, wrap-reverse
- **gap**: Space between items

### Item Properties

- **flex-grow**: How much item grows
- **flex-shrink**: How much item shrinks
- **flex-basis**: Initial size
- **align-self**: Override align-items

## Examples

\`\`\`css
/* Center content */
.container {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
}

/* Equal spacing */
.container {
    display: flex;
    justify-content: space-between;
}

/* Responsive cards */
.container {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
}
\`\`\`

Flexbox makes layouts flexible and responsive!`
    },
    {
      title: 'CSS Grid',
      slug: 'css-grid',
      order: 3,
      content: `# CSS Grid

Grid is a two-dimensional layout system for rows and columns.

## Grid Container

\`\`\`css
.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-template-rows: auto;
    gap: 20px;
}
\`\`\`

## Grid Properties

### Container Properties

- **grid-template-columns**: Define columns
- **grid-template-rows**: Define rows
- **gap**: Space between grid items
- **grid-template-areas**: Named grid areas
- **justify-items**: Align items horizontally
- **align-items**: Align items vertically

### Item Properties

- **grid-column**: Column span
- **grid-row**: Row span
- **grid-area**: Named area or position

## Examples

\`\`\`css
/* 3-column layout */
.container {
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;
    gap: 20px;
}

/* Responsive grid */
.container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
}

/* Named areas */
.container {
    display: grid;
    grid-template-areas:
        "header header header"
        "sidebar main main"
        "footer footer footer";
}
.header { grid-area: header; }
\`\`\`

Grid provides powerful layout capabilities!`
    },
    {
      title: 'CSS Animations',
      slug: 'css-animations',
      order: 4,
      content: `# CSS Animations

Animations bring life to your web pages with smooth transitions.

## Transitions

\`\`\`css
.button {
    background: blue;
    transition: background 0.3s ease;
}

.button:hover {
    background: red;
}
\`\`\`

## Keyframe Animations

\`\`\`css
@keyframes slideIn {
    from {
        transform: translateX(-100%);
    }
    to {
        transform: translateX(0);
    }
}

.element {
    animation: slideIn 0.5s ease-in-out;
}
\`\`\`

## Animation Properties

- **animation-name**: Name of keyframe
- **animation-duration**: How long
- **animation-timing-function**: ease, linear, ease-in-out
- **animation-delay**: Start delay
- **animation-iteration-count**: Number of times
- **animation-direction**: normal, reverse, alternate

## Transform

\`\`\`css
.element {
    transform: translateX(50px);
    transform: rotate(45deg);
    transform: scale(1.2);
    transform: translate(50px, 50px) rotate(45deg);
}
\`\`\`

## Examples

\`\`\`css
/* Fade in */
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

.fade-in {
    animation: fadeIn 1s;
}

/* Bounce */
@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
}

.bounce {
    animation: bounce 0.5s infinite;
}
\`\`\`

Animations enhance user experience!`
    },
    {
      title: 'CSS Media Queries',
      slug: 'css-media-queries',
      order: 5,
      content: `# CSS Media Queries

Media queries enable responsive design for different screen sizes.

## Basic Syntax

\`\`\`css
@media (max-width: 768px) {
    .container {
        flex-direction: column;
    }
}
\`\`\`

## Common Breakpoints

\`\`\`css
/* Mobile */
@media (max-width: 576px) { }

/* Tablet */
@media (min-width: 577px) and (max-width: 768px) { }

/* Desktop */
@media (min-width: 769px) { }

/* Large Desktop */
@media (min-width: 1200px) { }
\`\`\`

## Media Features

- **width**: Viewport width
- **height**: Viewport height
- **orientation**: portrait, landscape
- **resolution**: Screen resolution

## Mobile-First Approach

\`\`\`css
/* Base styles for mobile */
.container {
    padding: 10px;
}

/* Tablet and up */
@media (min-width: 768px) {
    .container {
        padding: 20px;
    }
}

/* Desktop */
@media (min-width: 1024px) {
    .container {
        padding: 40px;
    }
}
\`\`\`

## Responsive Typography

\`\`\`css
h1 {
    font-size: 24px;
}

@media (min-width: 768px) {
    h1 {
        font-size: 32px;
    }
}

@media (min-width: 1024px) {
    h1 {
        font-size: 48px;
    }
}
\`\`\`

Media queries make your site work on all devices!`
    }
  ],
  javascript: [
    {
      title: 'JavaScript Basics',
      slug: 'javascript-basics',
      order: 1,
      content: `# JavaScript Basics

JavaScript is a programming language that adds interactivity to web pages.

## Variables

\`\`\`javascript
// let (can be reassigned)
let name = "John";
name = "Jane";

// const (cannot be reassigned)
const age = 25;

// var (old way, avoid)
var city = "New York";
\`\`\`

## Data Types

\`\`\`javascript
// String
let text = "Hello";

// Number
let num = 42;

// Boolean
let isTrue = true;

// Array
let arr = [1, 2, 3];

// Object
let obj = { name: "John", age: 25 };
\`\`\`

## Operators

\`\`\`javascript
// Arithmetic
let sum = 5 + 3;
let diff = 5 - 3;
let product = 5 * 3;
let quotient = 5 / 3;

// Comparison
let isEqual = 5 === 5;
let isNotEqual = 5 !== 3;

// Logical
let result = true && false;
let result2 = true || false;
\`\`\`

## Conditionals

\`\`\`javascript
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

// Ternary
let status = age >= 18 ? "Adult" : "Minor";
\`\`\`

## Loops

\`\`\`javascript
// For loop
for (let i = 0; i < 5; i++) {
    console.log(i);
}

// While loop
let i = 0;
while (i < 5) {
    console.log(i);
    i++;
}
\`\`\`

Start coding with JavaScript today!`
    },
    {
      title: 'JavaScript Functions',
      slug: 'javascript-functions',
      order: 2,
      content: `# JavaScript Functions

Functions are reusable blocks of code that perform specific tasks.

## Function Declaration

\`\`\`javascript
function greet(name) {
    return "Hello, " + name;
}

let message = greet("John");
\`\`\`

## Function Expression

\`\`\`javascript
const greet = function(name) {
    return "Hello, " + name;
};
\`\`\`

## Arrow Functions

\`\`\`javascript
const greet = (name) => {
    return "Hello, " + name;
};

// Shorthand
const greet = name => "Hello, " + name;

// Multiple parameters
const add = (a, b) => a + b;
\`\`\`

## Default Parameters

\`\`\`javascript
function greet(name = "Guest") {
    return "Hello, " + name;
}

greet(); // "Hello, Guest"
greet("John"); // "Hello, John"
\`\`\`

## Higher-Order Functions

\`\`\`javascript
// Function as parameter
function calculate(a, b, operation) {
    return operation(a, b);
}

const add = (a, b) => a + b;
calculate(5, 3, add); // 8
\`\`\`

## Callback Functions

\`\`\`javascript
function processData(data, callback) {
    let result = data * 2;
    callback(result);
}

processData(5, (result) => {
    console.log(result); // 10
});
\`\`\`

Functions are the building blocks of JavaScript!`
    },
    {
      title: 'JavaScript Arrays',
      slug: 'javascript-arrays',
      order: 3,
      content: `# JavaScript Arrays

Arrays store multiple values in a single variable.

## Creating Arrays

\`\`\`javascript
let fruits = ["Apple", "Banana", "Orange"];
let numbers = [1, 2, 3, 4, 5];
let mixed = [1, "text", true];
\`\`\`

## Array Methods

### Adding/Removing

\`\`\`javascript
// Push (add to end)
fruits.push("Mango");

// Pop (remove from end)
fruits.pop();

// Shift (remove from start)
fruits.shift();

// Unshift (add to start)
fruits.unshift("Grape");
\`\`\`

### Iteration

\`\`\`javascript
// forEach
fruits.forEach(fruit => console.log(fruit));

// map (creates new array)
let lengths = fruits.map(fruit => fruit.length);

// filter (creates new array)
let longFruits = fruits.filter(fruit => fruit.length > 5);

// find
let apple = fruits.find(fruit => fruit === "Apple");
\`\`\`

### Other Methods

\`\`\`javascript
// includes
fruits.includes("Apple"); // true

// indexOf
fruits.indexOf("Banana"); // 1

// slice (copy portion)
let some = fruits.slice(1, 3);

// splice (modify array)
fruits.splice(1, 1, "Kiwi"); // Remove 1 at index 1, add "Kiwi"
\`\`\`

## Array Destructuring

\`\`\`javascript
let [first, second] = fruits;
let [first, ...rest] = fruits;
\`\`\`

Arrays are powerful for data manipulation!`
    },
    {
      title: 'JavaScript DOM',
      slug: 'javascript-dom',
      order: 4,
      content: `# JavaScript DOM

The DOM (Document Object Model) represents HTML elements as objects.

## Selecting Elements

\`\`\`javascript
// By ID
let element = document.getElementById("myId");

// By class
let elements = document.getElementsByClassName("myClass");

// By tag
let divs = document.getElementsByTagName("div");

// Query selector (modern)
let element = document.querySelector("#myId");
let elements = document.querySelectorAll(".myClass");
\`\`\`

## Modifying Content

\`\`\`javascript
// Text content
element.textContent = "New text";

// HTML content
element.innerHTML = "<strong>Bold text</strong>";

// Attributes
element.setAttribute("class", "new-class");
let value = element.getAttribute("id");
\`\`\`

## Creating Elements

\`\`\`javascript
// Create element
let div = document.createElement("div");
div.textContent = "New div";
div.className = "my-class";

// Append to DOM
document.body.appendChild(div);
\`\`\`

## Event Listeners

\`\`\`javascript
// Click event
button.addEventListener("click", function() {
    console.log("Clicked!");
});

// Arrow function
button.addEventListener("click", () => {
    console.log("Clicked!");
});

// Input event
input.addEventListener("input", (e) => {
    console.log(e.target.value);
});
\`\`\`

## Common Events

- **click**: Mouse click
- **input**: Input change
- **submit**: Form submit
- **load**: Page load
- **scroll**: Scroll event

## Example

\`\`\`javascript
let button = document.querySelector("#myButton");
button.addEventListener("click", () => {
    let div = document.createElement("div");
    div.textContent = "New item";
    document.body.appendChild(div);
});
\`\`\`

DOM manipulation makes pages interactive!`
    },
    {
      title: 'JavaScript Async',
      slug: 'javascript-async',
      order: 5,
      content: `# JavaScript Async

Asynchronous JavaScript handles operations that take time to complete.

## Promises

\`\`\`javascript
let promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Success!");
    }, 1000);
});

promise.then(result => {
    console.log(result); // "Success!"
}).catch(error => {
    console.log(error);
});
\`\`\`

## Async/Await

\`\`\`javascript
async function fetchData() {
    try {
        let response = await fetch("https://api.example.com/data");
        let data = await response.json();
        return data;
    } catch (error) {
        console.error("Error:", error);
    }
}
\`\`\`

## Fetch API

\`\`\`javascript
// GET request
fetch("https://api.example.com/data")
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));

// POST request
fetch("https://api.example.com/data", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ name: "John" })
})
    .then(response => response.json())
    .then(data => console.log(data));
\`\`\`

## setTimeout & setInterval

\`\`\`javascript
// Execute after delay
setTimeout(() => {
    console.log("Delayed message");
}, 2000);

// Execute repeatedly
let interval = setInterval(() => {
    console.log("Repeating message");
}, 1000);

// Clear interval
clearInterval(interval);
\`\`\`

## Promise Methods

\`\`\`javascript
// Promise.all (wait for all)
Promise.all([promise1, promise2])
    .then(results => console.log(results));

// Promise.race (first to complete)
Promise.race([promise1, promise2])
    .then(result => console.log(result));
\`\`\`

  Async JavaScript enables dynamic web applications!`
    },
    {
      title: 'JavaScript ES6+ & Best Practices',
      slug: 'javascript-es6-best-practices',
      order: 6,
      content: `# JavaScript ES6+ & Best Practices

Modern JavaScript (ES6+) adds powerful features that make your code cleaner and easier to maintain.

## let & const

- Use **const** by default (values that don't get reassigned)
- Use **let** for variables that change
- Avoid **var** in modern code

## Template Literals

\`\`\`javascript
const name = 'Umar';
const score = 95;
const msg = \`Hello \${name}, your score is \${score}.\`;
console.log(msg);
\`\`\`

## Destructuring

\`\`\`javascript
const user = { name: 'Ali', age: 22, city: 'Lahore' };
const { name, age } = user;

const arr = [10, 20, 30];
const [first, second] = arr;
\`\`\`

## Spread & Rest

\`\`\`javascript
// Spread
const base = [1, 2];
const extended = [...base, 3, 4];

// Rest
function sum(...nums) {
  return nums.reduce((acc, n) => acc + n, 0);
}
\`\`\`

## Arrow Functions & this

\`\`\`javascript
const numbers = [1, 2, 3];
const doubled = numbers.map(n => n * 2);
\`\`\`

Arrow functions keep the surrounding **this** context. Avoid using them as methods when you need dynamic this.

## Modules

\`\`\`javascript
// math.js
export function add(a, b) {
  return a + b;
}

// app.js
import { add } from './math.js';
console.log(add(2, 3));
\`\`\`

## Best Practices

1. Prefer **const** and **let**
2. Keep functions small and focused
3. Use meaningful variable and function names
4. Avoid deep nesting; return early
5. Handle errors with **try/catch** around async code

Practise rewriting older JS into modern ES6+ style for cleaner, more readable code.`
    }
  ],
  'data-structures': [
    {
      title: 'Data Structures Overview',
      slug: 'ds-overview',
      order: 1,
      content: `# Data Structures Overview

Data structures organize data so algorithms can work efficiently. Picking the right structure improves memory usage and runtime.

## Why They Matter

- Faster access (arrays, hash tables)
- Flexible inserts/deletes (linked lists, trees)
- Modeling relationships (graphs)

## Categories

1. **Linear**: arrays, linked lists, stacks, queues
2. **Hierarchical**: trees, heaps
3. **Associative**: hash maps
4. **Network**: graphs

## Big-O Refresher

\`\`\`
Operation        Array   LinkedList   HashMap   Balanced Tree
Access           O(1)    O(n)         O(1)      O(log n)
Insert/Delete    O(n)    O(1)         O(1)      O(log n)
Search           O(n)    O(n)         O(1)      O(log n)
\`\`\`

Mastering data structures lets you reason about performance before writing code.`
    },
    {
      title: 'Arrays & Strings',
      slug: 'arrays-strings',
      order: 2,
      content: `# Arrays & Strings

Arrays store elements contiguously in memory. Strings are usually immutable arrays of characters.

## Array Basics

\`\`\`text
Index:   0   1   2   3
Value:  [5] [7] [9] [2]
\`\`\`

- **Access**: O(1)
- **Insert/Delete**: O(n) due to shifting

## Dynamic Arrays

- Resize when capacity is reached (usually double)
- Amortized insert at end: O(1)

## Common Operations

\`\`\`javascript
const arr = [2, 4, 6];
arr.push(8);          // insert end
arr.unshift(0);       // insert front
arr.splice(1, 1);     // remove
\`\`\`

## Strings

- Immutable in JS, Python, Java
- To build large strings, use builders or arrays to avoid repeated copies

Practice: reverse array, rotate array, check palindrome, implement two-pointer patterns.`
    },
    {
      title: 'Linked Lists',
      slug: 'linked-lists',
      order: 3,
      content: `# Linked Lists

Linked lists store nodes that point to the next (and possibly previous) node.

\`\`\`text
[HEAD] -> [10|•] -> [23|•] -> [54|null]
\`\`\`

## Types

- **Singly**: node -> next
- **Doubly**: node -> prev & next
- **Circular**: last node points back to head

## Pros / Cons

- ✅ O(1) insert/delete at head
- ✅ No need for contiguous memory
- ❌ O(n) access by index
- ❌ Extra pointer memory

## Example Node
\`\`\`javascript
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}
\`\`\`

Practice tasks: reverse list, detect cycle (Floyd), merge two lists, remove nth node from end.`
    },
    {
      title: 'Stacks & Queues',
      slug: 'stacks-queues',
      order: 4,
      content: `# Stacks & Queues

Stacks are LIFO (last in, first out) while queues are FIFO (first in, first out).

## Stack

- Push / Pop / Peek
- Used for undo history, expression evaluation, DFS

\`\`\`javascript
const stack = [];
stack.push(5);
stack.push(9);
stack.pop(); // 9
\`\`\`

## Queue

- Enqueue / Dequeue
- Used for scheduling, BFS, buffering

\`\`\`javascript
const queue = [];
queue.push(5);       // enqueue
queue.shift();       // dequeue
\`\`\`

## Variations

- **Deque**: insert/remove at both ends
- **Priority queue / heap**: removes highest priority first

Practice: valid parentheses (stack), sliding window maximum (deque), BFS tree traversal (queue).`
    },
    {
      title: 'Trees & Graphs',
      slug: 'trees-graphs',
      order: 5,
      content: `# Trees & Graphs

Trees are hierarchical structures where nodes have parent/child relationships. Graphs generalize trees by allowing cycles and multiple connections.

## Tree Vocabulary

- **Root**: top node
- **Leaf**: node with no children
- **Height**: longest path to a leaf
- **Traversal**: preorder, inorder, postorder

## Binary Search Tree (BST)

Left subtree < node < right subtree. Average operations O(log n), worst O(n) if unbalanced.

## Graph Representations

1. **Adjacency List**
   \`\`\`javascript
   const graph = {
     A: ['B', 'C'],
     B: ['A', 'D'],
     C: ['A'],
     D: ['B']
   };
   \`\`\`
2. **Adjacency Matrix**

## Traversal

- **DFS**: use stack/recursion
- **BFS**: use queue

Practice: level-order traversal, find shortest path (BFS), detect cycle, topological sort.`
    }
  ],
  aptitude: [
    {
      title: 'Percentage',
      slug: 'percentage',
      order: 1,
      content: `# Percentage

Percentage is a way of expressing a number as a fraction of 100.

## Basic Concepts

Percentage = (Part / Whole) × 100

## Example Problems

### Problem 1: Basic Calculation

If 25 out of 100 students passed, what percentage passed?

**Solution:**
Percentage = (25 / 100) × 100 = 25%

### Problem 2: Finding Part

What is 20% of 500?

**Solution:**
Part = (20 / 100) × 500 = 100

### Problem 3: Finding Whole

If 30 is 15% of a number, what is the number?

**Solution:**
Whole = (30 / 15) × 100 = 200

## Percentage Increase/Decrease

Percentage Change = ((New Value - Old Value) / Old Value) × 100

### Example

If price increases from $100 to $120, what is the percentage increase?

**Solution:**
Increase = ((120 - 100) / 100) × 100 = 20%

## Common Formulas

- **Percentage of a number**: (Percentage / 100) × Number
- **Percentage increase**: ((New - Old) / Old) × 100
- **Percentage decrease**: ((Old - New) / Old) × 100
- **Original value after increase**: New Value / (1 + Percentage/100)
- **Original value after decrease**: New Value / (1 - Percentage/100)

## Practice Problems

1. What is 35% of 200? (Answer: 70)
2. If 40% of a number is 80, what is the number? (Answer: 200)
3. A shirt costs $50. If price increases by 10%, what is the new price? (Answer: $55)

Master percentage calculations for quantitative aptitude!`
    },
    {
      title: 'Profit & Loss',
      slug: 'profit-loss',
      order: 2,
      content: `# Profit & Loss

Understanding profit and loss is essential for business and competitive exams.

## Basic Terms

- **Cost Price (CP)**: Price at which item is bought
- **Selling Price (SP)**: Price at which item is sold
- **Profit**: When SP > CP
- **Loss**: When SP < CP

## Formulas

### Profit

Profit = Selling Price - Cost Price
Profit % = (Profit / Cost Price) × 100

### Loss

Loss = Cost Price - Selling Price
Loss % = (Loss / Cost Price) × 100

## Example Problems

### Problem 1: Calculating Profit

A shopkeeper buys a watch for $100 and sells it for $120. Find the profit percentage.

**Solution:**
Profit = 120 - 100 = $20
Profit % = (20 / 100) × 100 = 20%

### Problem 2: Calculating Loss

A trader buys goods for $200 and sells for $170. Find the loss percentage.

**Solution:**
Loss = 200 - 170 = $30
Loss % = (30 / 200) × 100 = 15%

### Problem 3: Finding Selling Price

If cost price is $150 and profit is 25%, find selling price.

**Solution:**
Profit = (25 / 100) × 150 = $37.50
Selling Price = 150 + 37.50 = $187.50

Or directly: SP = CP × (1 + Profit%/100) = 150 × 1.25 = $187.50

## Common Scenarios

### Successive Profit/Loss

If an item is sold at 20% profit, then at 10% loss, find overall profit/loss.

**Solution:**
Let CP = 100
First SP = 100 × 1.20 = 120
Second SP = 120 × 0.90 = 108
Overall Profit = 8%

### Marked Price and Discount

Marked Price = $200, Discount = 15%, Find Selling Price

**Solution:**
Discount = (15 / 100) × 200 = $30
Selling Price = 200 - 30 = $170

## Practice Problems

1. CP = $80, SP = $100. Find profit %. (Answer: 25%)
2. CP = $120, Loss = 20%. Find SP. (Answer: $96)
3. SP = $90, Profit = 12.5%. Find CP. (Answer: $80)

Master profit and loss for quantitative success!`
    },
    {
      title: 'Ratio & Proportion',
      slug: 'ratio-proportion',
      order: 3,
      content: `# Ratio & Proportion

Ratio compares two quantities, while proportion shows equality of ratios.

## Ratio

Ratio of a to b is written as a:b or a/b

### Example

If there are 20 boys and 30 girls, ratio of boys to girls is 20:30 = 2:3

## Simplifying Ratios

Divide both terms by their GCD (Greatest Common Divisor)

Example: 24:36 = 2:3 (dividing by 12)

## Proportion

If a:b = c:d, then a, b, c, d are in proportion.

a/b = c/d implies a × d = b × c (cross multiplication)

## Example Problems

### Problem 1: Basic Ratio

Divide $1000 in ratio 3:2

**Solution:**
Total parts = 3 + 2 = 5
First part = (3/5) × 1000 = $600
Second part = (2/5) × 1000 = $400

### Problem 2: Finding Missing Term

If 4:5 = x:20, find x

**Solution:**
4/5 = x/20
x = (4 × 20) / 5 = 16

### Problem 3: Ratio Problems

Ages of A and B are in ratio 5:3. If A is 25, find B's age.

**Solution:**
5/3 = 25/B
B = (3 × 25) / 5 = 15 years

## Compound Ratio

If a:b and c:d are two ratios, compound ratio is ac:bd

Example: 2:3 and 4:5 gives compound ratio 8:15

## Continued Ratio

If a:b and b:c are given, continued ratio a:b:c can be found.

Example: a:b = 2:3, b:c = 4:5
Find LCM of b values: LCM(3,4) = 12
a:b = 8:12, b:c = 12:15
Therefore, a:b:c = 8:12:15

## Practice Problems

1. Divide 120 in ratio 2:3:5 (Answer: 24, 36, 60)
2. If 3:4 = 15:x, find x (Answer: 20)
3. Ages in ratio 7:5, sum is 60. Find ages. (Answer: 35, 25)

Master ratio and proportion for quantitative aptitude!`
    },
    {
      title: 'Time & Work',
      slug: 'time-work',
      order: 4,
      content: `# Time & Work

Time and work problems involve calculating work done and time taken.

## Basic Concepts

- **Work**: Task to be completed
- **Time**: Duration to complete work
- **Efficiency**: Work done per unit time

## Formulas

Work = Time × Efficiency
Efficiency = Work / Time
Time = Work / Efficiency

## Example Problems

### Problem 1: Single Person

A can complete a work in 10 days. How much work in 3 days?

**Solution:**
Work in 1 day = 1/10
Work in 3 days = 3/10

### Problem 2: Two People Working Together

A can do work in 6 days, B in 12 days. How long if both work together?

**Solution:**
A's 1 day work = 1/6
B's 1 day work = 1/12
Together 1 day work = 1/6 + 1/12 = 3/12 = 1/4
Time together = 4 days

### Problem 3: Efficiency Ratio

A is twice as efficient as B. If B takes 20 days, how long does A take?

**Solution:**
If B's efficiency = 1, A's efficiency = 2
B's time = 20 days
A's time = 20 / 2 = 10 days

## Common Patterns

### Pattern 1: Alternate Days

A and B work on alternate days. A starts. Find total time.

**Solution:**
Calculate work done in 2 days (one cycle)
Divide total work by work per cycle

### Pattern 2: Work and Leave

A works for some days, then B completes. Find total time.

**Solution:**
Calculate work done by A
Remaining work / B's efficiency = B's time
Total = A's time + B's time

## Practice Problems

1. A in 15 days, B in 20 days. Together? (Answer: 60/7 ≈ 8.57 days)
2. A is 3 times efficient as B. B takes 18 days. A takes? (Answer: 6 days)
3. A works 5 days, B completes in 10 more days. If A alone takes 15 days, find B's time. (Answer: 30 days)

Master time and work for competitive exams!`
    },
    {
      title: 'Series',
      slug: 'series',
      order: 5,
      content: `# Series (Reasoning)

Series problems involve finding patterns and missing numbers.

## Types of Series

### Arithmetic Series

Difference between consecutive terms is constant.

Example: 2, 5, 8, 11, 14, ?
Difference = 3
Next term = 14 + 3 = 17

### Geometric Series

Ratio between consecutive terms is constant.

Example: 2, 6, 18, 54, ?
Ratio = 3
Next term = 54 × 3 = 162

### Fibonacci Series

Each term is sum of previous two terms.

Example: 1, 1, 2, 3, 5, 8, 13, ?
Next term = 8 + 13 = 21

## Example Problems

### Problem 1: Arithmetic

Find missing: 5, 10, 15, ?, 25

**Solution:**
Difference = 5
Missing = 15 + 5 = 20

### Problem 2: Geometric

Find missing: 3, 9, 27, ?, 243

**Solution:**
Ratio = 3
Missing = 27 × 3 = 81

### Problem 3: Mixed Pattern

Find missing: 2, 6, 12, 20, ?

**Solution:**
Differences: 4, 6, 8 (increasing by 2)
Next difference = 10
Missing = 20 + 10 = 30

## Common Patterns

- **Square series**: 1, 4, 9, 16, 25 (n²)
- **Cube series**: 1, 8, 27, 64 (n³)
- **Prime numbers**: 2, 3, 5, 7, 11, 13
- **Alternating**: 2, 4, 8, 16, 32 (powers of 2)

## Practice Problems

1. 7, 14, 21, ?, 35 (Answer: 28)
2. 1, 4, 9, 16, ? (Answer: 25)
3. 1, 2, 4, 8, ? (Answer: 16)

Identify patterns to solve series problems!`
    },
    {
      title: 'Blood Relation',
      slug: 'blood-relation',
      order: 6,
      content: `# Blood Relation

Blood relation problems test your ability to understand family relationships.

## Common Relationships

- **Father/Mother**: Parent
- **Son/Daughter**: Child
- **Brother/Sister**: Sibling
- **Grandfather/Grandmother**: Parent's parent
- **Uncle/Aunt**: Parent's sibling
- **Cousin**: Parent's sibling's child
- **Nephew/Niece**: Sibling's child
- **Son-in-law/Daughter-in-law**: Child's spouse

## Example Problems

### Problem 1: Direct Relation

A is B's father. B is C's father. What is A to C?

**Solution:**
A → B (father)
B → C (father)
Therefore, A is C's grandfather

### Problem 2: Complex Relation

A says to B, "You are the son of my father's only son." What is A to B?

**Solution:**
A's father's only son = A (assuming A is male) or A's brother
If A is the son, then B is A's son
If A has a brother, then B is that brother's son (A's nephew)
Context needed: Usually A is the son, so B is A's son

### Problem 3: Gender Identification

Pointing to a man, a woman said, "His mother is the only daughter of my mother." How is the woman related to the man?

**Solution:**
Woman's mother's only daughter = Woman herself
Woman is man's mother
Therefore, woman is the man's mother

## Tips for Solving

1. Draw a family tree
2. Identify genders when possible
3. Work step by step
4. Use symbols: + (male), - (female)
5. Read carefully for "only", "elder", "younger"

## Practice Problems

1. A is B's brother. C is B's mother. D is C's father. What is A to D? (Answer: Grandson)
2. E is F's daughter. G is F's mother. H is G's father. What is E to H? (Answer: Great-granddaughter)
3. "He is the son of my father's brother." What relation? (Answer: Cousin)

Master blood relations for reasoning success!`
    },
    {
      title: 'Seating Arrangement',
      slug: 'seating-arrangement',
      order: 7,
      content: `# Seating Arrangement

Seating arrangement problems involve arranging people or objects based on given conditions.

## Types of Arrangements

### Linear Arrangement

People sit in a row (single line)

Example: A, B, C, D, E sit in a row. A is not at ends. B is next to C.

### Circular Arrangement

People sit around a circular table

Example: 5 people sit around a table. A is opposite to B.

### Rectangular/Square Table

People sit around a rectangular or square table

## Example Problems

### Problem 1: Linear

Five friends A, B, C, D, E sit in a row. A sits at one end. B sits next to A. C sits in the middle. Find arrangement.

**Solution:**
Positions: 1, 2, 3, 4, 5
A at end (position 1 or 5)
B next to A
C in middle (position 3)

If A at 1: A, B, C, ?, ?
If A at 5: ?, ?, C, B, A

### Problem 2: Circular

Six people sit around a table. A is opposite to D. B is next to A. C is between E and F. Find arrangement.

**Solution:**
Draw circle, place A
D opposite to A
B next to A
Place C, E, F with C between E and F

## Solving Strategy

1. **Identify fixed positions**: Who must sit where
2. **Use conditions**: Apply all given conditions
3. **Draw diagram**: Visual representation helps
4. **Check possibilities**: Consider different cases
5. **Verify**: Ensure all conditions are met

## Common Conditions

- "A sits next to B"
- "A sits opposite to B"
- "A sits between B and C"
- "A sits at one end"
- "A sits in the middle"
- "A sits to the left/right of B"

## Practice Tips

1. Start with most restrictive condition
2. Use symbols or diagrams
3. Consider all cases
4. Eliminate impossible arrangements
5. Verify final arrangement

## Practice Problems

1. A, B, C sit in row. A not at ends. B at one end. Find positions. (Answer: B, A, C or C, A, B)
2. Four people around table. A opposite C. B next to A. Find arrangement.
3. Five people in row. A in middle. B and C at ends. Find arrangement.

Master seating arrangements for reasoning tests!`
    },
    {
      title: 'Coding-Decoding',
      slug: 'coding-decoding',
      order: 8,
      content: `# Coding-Decoding

Coding-decoding involves finding patterns in coded messages.

## Types of Coding

### Letter Coding

Letters are replaced with other letters based on a pattern.

Example: If CAT is coded as DBU, find pattern.
C → D (+1)
A → B (+1)
T → U (+1)
Pattern: Each letter shifted by +1

### Number Coding

Letters are replaced with numbers.

Example: A=1, B=2, C=3, etc.
CAT = 3, 1, 20

### Symbol Coding

Letters replaced with symbols.

Example: A = @, B = #, C = $

## Example Problems

### Problem 1: Letter Shift

If MOUSE is coded as NPTVF, code TIGER.

**Solution:**
M → N (+1)
O → P (+1)
U → V (+1)
S → T (+1)
E → F (+1)
Pattern: +1 to each letter

TIGER → UJHFS

### Problem 2: Reverse Coding

If DOG is coded as GOD, code CAT.

**Solution:**
Pattern: Letters reversed
CAT → TAC

### Problem 3: Position Coding

If A=1, B=2, C=3... Z=26, find code for "HELLO"

**Solution:**
H = 8
E = 5
L = 12
L = 12
O = 15
Code: 8, 5, 12, 12, 15

## Common Patterns

- **Forward shift**: A→B, B→C (+1)
- **Backward shift**: B→A, C→B (-1)
- **Reverse**: CAT→TAC
- **Position number**: A=1, B=2
- **Opposite**: A→Z, B→Y (27-position)
- **Mixed**: Different rules for different positions

## Solving Strategy

1. Identify the pattern
2. Test with given example
3. Apply pattern to required word
4. Verify the answer

## Practice Problems

1. If APPLE = BQQMF, find ORANGE (Answer: PSBOHF - +1 pattern)
2. If CAT = 3120 (position numbers), find DOG (Answer: 4157)
3. If ZEBRA = YDAQZ (reverse alphabet), find LION (Answer: ORLM)

Master coding-decoding for reasoning success!`
    }
  ]
};

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Course.deleteMany({});
    await Lesson.deleteMany({});

    // Create courses and lessons
    const courses = [
      { title: 'HTML Notes', description: 'Learn HTML from basics to advanced', slug: 'html', thumbnail: '📄' },
      { title: 'CSS Notes', description: 'Master CSS styling and layouts', slug: 'css', thumbnail: '🎨' },
      { title: 'JavaScript Notes', description: 'JavaScript programming fundamentals', slug: 'javascript', thumbnail: '⚡' },
      { title: 'Data Structure Notes', description: 'Core data structures with examples', slug: 'data-structures', thumbnail: '🧠' },
      { title: 'Aptitude Notes', description: 'Quantitative and Reasoning aptitude', slug: 'aptitude', thumbnail: '📊' }
    ];

    for (const courseData of courses) {
      const course = new Course(courseData);
      const lessons = lessonsData[courseData.slug] || [];
      const createdLessons = [];

      for (const lessonData of lessons) {
        const lesson = new Lesson({
          ...lessonData,
          courseId: course._id
        });
        await lesson.save();
        createdLessons.push(lesson._id);
      }

      course.lessons = createdLessons;
      await course.save();
      console.log(`Created course: ${course.title} with ${lessons.length} lessons`);
    }

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();


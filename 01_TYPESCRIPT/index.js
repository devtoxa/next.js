"use strict";
const title = document.getElementById('title');
if (title) {
    title.textContent = 'TypeScript 실행 성공!';
}
function add(a, b) {
    return a + b;
}
console.log(add(5, 10));
function greet(name) {
    return `Hello ${name}`;
}
const message = greet('World');
console.log(message);

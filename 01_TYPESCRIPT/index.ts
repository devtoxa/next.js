const title = document.getElementById('title')
if (title) {
    title.textContent = 'TypeScript 실행 성공!'
}

function add(a: number, b: number): number {
    return a + b;
}

console.log(add(5, 10));
function greet(name: string): string {
    return `Hello ${name}`;
}
const message: string = greet('World');
console.log(message);
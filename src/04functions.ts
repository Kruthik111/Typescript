//Basic functions with types
function add(a:number, b:number):number {
    return a + b;
}

//Optional parameters
function greet(name:string = "Guest",greeting?: string):string {
    if(greeting) {
        return `${greeting}, ${name}!`;
    }
    return `Hello, ${name}!`;
}

console.log(greet("Kruthik", "Hi"));
console.log(greet("Kruthik"));


//Rest parameters
function addNumbers(...numbers:number[]):number {
    return numbers.reduce((sum, num) => sum + num, 0);
}

//Arrow functions
const divide = (a:number, b:number):number => a / b;

//Function types
let calc = (a:number, b:number):number => a + b;
calc = add;

console.log(calc(1, 2));
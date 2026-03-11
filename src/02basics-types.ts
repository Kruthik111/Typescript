//Primitive Types
let username:string = "Kruthik";
let age:number = 23;
let isStudent:boolean = true;

//Arrays
let numbers:number[] = [1, 2, 3, 4, 5];
let strings:string[] = ["Hello", "World"];

//Tuples
let tuple: [string, number] = ["Kruthik", 23];

//Enums
enum Color {
    Red,
    Green,
    Blue
}

let color: Color = Color.Red;

// Any (avoid when possible)
let randomValue: any = "Hello";
randomValue = 123;
randomValue = true;
randomValue = {name: "Kruthik"};
randomValue = [1, 2, 3];
randomValue = (a:number, b:number):number => {
    return a + b;
}

//Unknown (safer than any)

//Notes: Any lets you do anything with the variable, but unknown is safer because it requires you to check the type before using it.
let userInput: unknown;
userInput = "Hello";
userInput = 123;
userInput = true;
userInput = {name: "Kruthik"};
userInput = [1, 2, 3];
userInput = (a:number, b:number):number => {
    return a + b;
}

//Functions
//void (for functions that don't return anything)
function subscribe(message: string): string {
    console.log(message);
    return "hello";
}

// null and undefined
let nullValue: null = null;
let undefinedValue: undefined = undefined;
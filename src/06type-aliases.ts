//Type alias
type Point = {
    x:number;
    y:number;
}

let point: Point = {
    x: 10,
    y: 20,
}

type ID = number | string;

let userId: ID = 1;
let productId: ID = "1";

//Type alias vs interface
interface Animal{
    name:string;
}

interface Dog extends Animal{
    breed:string;
}

let mydog: Dog = {
    name: "Buddy",
    breed: "Labrador",
    bark: () => {
        console.log("Woof!");
    },
}

//interface can be reassign

interface Animal {
    age?:number;
}

let dog : Animal = {
    name: "Buddy",
    age: 3,
}
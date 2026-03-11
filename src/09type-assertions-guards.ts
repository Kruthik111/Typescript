//Type assertions
let someValue: unknown = "Hello";
let strLength: number = (someValue as string).length;

//Or

let someValue2: unknown = "Hello";
let strLength2: number = (<string>someValue2).length;

//Type guards
function processvalue(value: string | number): void {
    if(typeof value === "string") {
        console.log(value.length);
    } else {
        console.log(value.toFixed(2));
    }
}


//interface type guard
class Dog {
    bark(): void {
        console.log("Woof!");
    }
}

class Cat {
    meow(): void {
        console.log("Meow!");
    }
}

function makeSound(animal: Dog | Cat): void {
    if(animal instanceof Dog) {
        animal.bark();
    } else {
        animal.meow();
    }
}

makeSound(new Dog());
makeSound(new Cat());
class Person {
    //Properties
   private name: string;
    protected age: number;
    public email: string;

    constructor(name: string, age: number, email: string) {
        this.name = name;
        this.age = age;
        this.email = email;
    }

    //Methods
    public introduce(): void {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old. My email is ${this.email}.`);
    } 

    //Getters and setters
    public getEmail(): string {
        return this.email;
    }

    public setEmail(email: string): void {
        this.email = email;
    }
}

class Employee{
    constructor(private name: string, private age: number, private email: string) {}
    
    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}, Email: ${this.email}`;
    }
}

let kruthik = new Person("Kruthik", 23, "kruthik@gmail.com");
console.log(kruthik.introduce());
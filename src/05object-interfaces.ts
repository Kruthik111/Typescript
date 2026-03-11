//Interfaces
interface User{
    name:string,
    age:number;
    email?:string;
    readonly id:number;
}

//Object type annotations
let user: User = {
    name: "Kruthik",
    age: 23,
    email: "kruthik@gmail.com",
    id: 1,
}


// user.id = 2;

//Interfaces with functions
interface Product{
    name:string;
    price:number;
    getDiscount(percentage:number):number;
}

let laptop: Product = {
    name: "Laptop",
    price: 1000,
    getDiscount(percentage:number):number {
        return this.price * (percentage / 100);
    }
}
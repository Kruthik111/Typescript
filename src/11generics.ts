

//Generics in Typescript
function identity<MyType>(arg: MyType): MyType {
    return arg;
}

let output = identity("Hello");
let output2 = identity(123);


//generic with array
function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0];
}

let myNum = getFirstElement([1, 2, 3, 4, 5]);
let myStr = getFirstElement(["Hello", "World"]);

console.log(myNum);
console.log(myStr);

//Generic intefaces

interface keyValuePair<K, V>{
    key: K;
    value: V;
}

let stringNumber : keyValuePair<string, number> = {
    key: "age",
    value: 23,
}

let stringBoolean : keyValuePair<string, boolean> = {
    key: "isStudent",
    value: true,
}

console.log(stringNumber);
console.log(stringBoolean);
//Union types (OR)
type status = "pending" | "shipped" | "delivered";

function setStatus(status: status):void {
    console.log(`The status is ${status}`);
}

setStatus("pending");

//Intersection types (AND)
interface Colorful {
    color:string;
}
interface Circle {
    radius:number;
}

type ColorfulCircle = Colorful & Circle;

let circle: ColorfulCircle = {
    color: "red",
    radius: 10,
}

console.log(circle);
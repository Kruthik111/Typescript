// String literal types
let direction: "up" | "down" | "left" | "right" = "up";

direction="down";

//combining with other types
type SuccessResponse = {
    status: "success";
    data: any;
}

type ErrorResponse = {
    status: "error";
    message: string;
}

type ApiResponse = SuccessResponse | ErrorResponse;

let successResponse: ApiResponse = {
    status: "success",
    data: "Hello",
}

let errorResponse: ApiResponse = {
    status: "error",
    message: "Error",
}
 let wrongResponse: ApiResponse = {
    status: "success",
    data: "Hello",
    // message: "Error", //Error because data is required in SuccessResponse
 }
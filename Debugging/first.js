function print() {
    console.log("This is print function");
}

function add(a,b) {
    console.log("This is add function");
    print(); //Calling function
    return a+b;
}

let result = add(5, 3); //Calling function

console.log(result);
console.log(++result);
console.log(++result);
console.log(++result);

//Display result on webpage
document.getElementById("output").innerHTML = "Result: " + result;


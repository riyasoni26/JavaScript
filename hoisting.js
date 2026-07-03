//1.) variable hoisting

console.log(num)
var num = 20
// const num=20
// let num=20

//2.) function hoisting (declaration)
disp()
function disp() {
    console.log("Hello")
}

//2.) function hoisting (expression)
hello() 
var hello = function() {
    console.log("Hiii")
}
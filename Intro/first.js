// Synchronous JS

console.log("Start")

function greet() {
    console.log("Hello")
}
greet() //calling

console.log("End")

// Asynchronous JS
console.log("Start")

setTimeout(()=>{
    console.log("Hello after 2 seconds")
},2000)

console.log("End")

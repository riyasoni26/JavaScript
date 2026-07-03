//Function with default set parameter
function fun(name="Riya"){
    return "Hello"+name
}
console.log(fun("Ankush"))

//Anonymous function
const result=function(name) {
    return "Hello "+name
}

console.log(result("Ankush"))

//Callback function
function user(name, callback) {
    console.log(name)
    callback()
}
user("Akhil",()=>console.log("Done!!!"))
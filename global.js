let num=10 //global
console.log(num)
function disp() {
    let num2=20
    console.log(num)
    if(num) {
        console.log(num2)
    }
    console.log(num2)
}

disp()
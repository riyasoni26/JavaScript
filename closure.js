function outer() {
    let count=0
    console.log(count)
    return function inner() {
        count++;
        console.log(count)
    }
}

const counter=outer()
counter() //1
counter() //2
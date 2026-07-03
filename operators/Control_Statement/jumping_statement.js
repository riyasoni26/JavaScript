//jumping statement

//1. break
for(let i=1;i<=10;i++) {
    if(i==5) {
        break
    }
    console.log(i)
}

//2. continue
for(let i=1;i<=10;i++) {
    if(i==5) {
        continue
    }
    console.log(i)
}

//3. return
function checkNum(num) {
    if(num>0) {
        return "Positive"
    }
    return "Equal to zero or Negative"
}
const result=checkNUm(9)
console.log(result)
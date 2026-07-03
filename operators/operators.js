//Primitive Datatype.

const age=25; //number
const name="Riya"; //String
const isTrue=true; //boolean
let value; //undefined

console.log(age, name, isTrue,value)

//Operators:-

// #Arithmetic Operators
let a=10, b=5;
console.log(a+b); 
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);

//Assignment Operators

let c=10;
c+=5; //c=c+5->15
c-=3; //c=c-3->12
c*=2; //c=c*2->24
c/=4; //c=c/4->6
console.log(c);

//Relational (Comparison) Operators

let d=10, e=20;
console.log(d==e);  //false
console.log(d!=e);  //true
console.log(d>e);  //false
console.log(d<e);  //true
console.log(d>=e);  //true
console.log(d<=e);  //true

// Logical Operators

let p = true, q = false;
console.log(p && q); //AND -> false
console.log(p || q); //OR -> true
console.log(!p); //NOT -> false

//Ternary Operator

let born = 18;
let result = (born >= 10) ? "Adult" : "Minor";
console.log(result)


const users=["Kumari","Riya","Soni"]

//forEach(). --> Loop (Printing Data)
users.forEach(user=>console.log(user))

//Map(). --> Transform Data
const upperCaseUserValue=users.map(u=>u.toLocaleUpperCase())
console.log(upperCaseUserValue)

//filter().
const filteredValue=users.filter(user=>user==="Soni")
console.log(filteredValue)
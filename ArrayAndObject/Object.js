 const users=[
    {
        id:2,
        name:"Riya",
        email:"riya@gmail"
    },
    {
        id:3,
        name:"Sonali",
        email:"sonali@gmail" 
    },
    {
        id:4,
        name:"Sweety",
        email:"sweety@gmail" 
    },
 ]

 users.forEach(user=>console.log(user))

const upperCaseUserValue=users.map(u=>u.name.toLocaleUpperCase())
console.log(upperCaseUserValue)

const filteredValue=users.filter(user=>user.name==="Riya")
console.log(filteredValue)

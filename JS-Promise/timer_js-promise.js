console.log("Start!!");

const obj=new Promise((resolve,reject)=>{
    console.log("Promise <Pending>");
    setTimeout(()=>{
        const PIN=1254
        if(PIN==1254) {
            resolve("Promise <Resolved>")
        } else {
            reject(new Error("Promise <Rejected>"))
        }
    },4000)
})

obj.then(res=>console.log(res))
    .catch(err=>console.error(err))

    console.log("End!!");
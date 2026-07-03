// console.log(num)

// try {
//     console.log(num)
// } catch (error) {
//     console.error("An error occured: ", error.message)
// }

async function getData() {
    try {
        console.log("Before fetch");
        const response=await fetch('https://jsonplaceholder.typicode.com/posts/1');
        //Waits for fetch -> gets Pesponse object

        // console.log(response);
        //Logs raw Response

        const data=await response.json();
        //Waits for JSOn parsing -> gets actual data

        console.log(data);
        //Logs final JSON data
    } catch (error) {
        console.error('Error:', error.message);
    }
}
getData();

console.log("After fetch");
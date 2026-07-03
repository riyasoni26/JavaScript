function orderFood(customer,callback) {
    console.log("Order placed by "+ customer);

    setTimeout(() => {
        console.log("Restaurant accepted your order!");

        setTimeout(() => {
            console.log("Food is being prepared!");

            setTimeout(()=> {
                console.log("Your food is out for delivery!");
                callback()
            },2000)
        },2000)
    },2000)
}

function deliverFood() {
    console.log("Food Delivered!! You can enjoy your meal.");
}

orderFood("Ankush", deliverFood)
//promises chaining
const ticketBooking =() =>{
    return new Promise((resolve,reject) =>{
        resolve("Ticket booked.");
    });
};
const popcorn =(msg) =>{
    return new Promise((resolve,reject) =>{
        resolve(msg + "Buy popcorn.");
    });
};
const coke =(msg) =>{
    return new Promise((resolve,reject) =>{
        resolve(msg + "Get coke.");
    })
};
ticketBooking().then((result) =>{
    return popcorn(result);
}).then((result) =>{
    return coke(result);
}).then((result) =>{
    console.log("Wanna to go Movie." + result);
}).catch((error) =>{
    console.log(error);
});
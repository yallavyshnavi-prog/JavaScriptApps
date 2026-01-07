//callback function as Anonymous function
let prices =[20000,30000,40000,50000];
const newPrices = prices.map((val) =>{
    return val-5000;
})
console.log(newPrices);
//callback function with name
function sample(){
    console.log("HI");
}
function demo(callback){
    return callback;
}
demo(sample());
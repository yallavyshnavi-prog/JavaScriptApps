//functions in java script
function showmessage(){
    console.log("HI");
}
showmessage();
//function with parameters
//[a,b] are parameters and [10,20] are arguments
function sumOfNumbers(a,b){
    console.log(a+b);
}
sumOfNumbers(10,20);
//return a value from function
function mulOfNumbers(a,b){
    return a*b;
}
let res=mulOfNumbers(10,20);
console.log(res);
//ES6 new functions
//Arrow function(fact arrow notation)
const arrow_demo = () => {
    console.log("Arrow function demo");
}
arrow_demo();
// Arrow function with parameters
const addNumbers =(num1,num2) => {
console.log(num1+num2);
}
addNumbers(20,30);
// Arrow function in a simple way
const addNums1 =(num1,num2) => num1+num2;
console.log(addNums1(30,40));
//with return
const mulNums1 = (num1,num2) => {return num1*num2}
let r1=mulNums1(20,30);
console.log(r1);
//with out return
const mulNums2 = (num1,num2) => num1*num2
let r=mulNums1(10,20);
console.log(r);
//rest parameter
const printNumbers = (a,b,...c) => 
    {
        console.log(a);
        console.log(b);
        console.log(...c);
}
printNumbers(10,20,30,40,50);
//default parameters
const sumNumbers = (a=10,b) => 
    {
        console.log(a+b);
    }
sumNumbers(40);

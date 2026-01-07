//with out closure
let counter =1;//global variable
const countResult = () => {
    let counter =0;//local variable
    counter +=1;
    return counter;
}
console.log(countResult());
console.log(countResult());
console.log(countResult());

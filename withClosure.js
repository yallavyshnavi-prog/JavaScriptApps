//with closure
const countResult =(() => {
    let counter = 0;
    return function(){
        counter +=1;
        return counter;
    }
})();//self invoking functions
console.log(countResult());
console.log(countResult());
console.log(countResult());
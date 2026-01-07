//Arrays in java script
//ways to create array
let p_names=["realme","vivo","samsung","LG"];//literal syntax
let prices=new Array(20000,30000,50000,40000);//object syntax
// To get array values
console.log(p_names[2]);
for (let names of p_names)
{
    console.log(names);
}
//using for each method
let names = p_names.forEach(
    (val) =>{
    console.log(val);
    }
)
//to add elements
//push method,unshift method,splice method
p_names.push("oneplus");
for (let names of p_names)
{
    console.log(names);
}
p_names.unshift("poco");
for (let names of p_names)
{
    console.log(names);
}
p_names.splice(2,0,"oppo","moto");
for (let names of p_names)
{
    console.log(names);
}
// to remove elements
//pop method,shift method,splice method ,(delete operator)
p_names.pop();
for (let names of p_names)
{
    console.log(names);
}
p_names.shift();
for (let names of p_names)
{
    console.log(names);
}
p_names.splice(2,1);
for (let names of p_names)
{
    console.log(names);
}
//delete p_names [3];
//for (let names of p_names)
//{
  //  console.log(names);
//}
//portion of an array
//slice method
console.log(p_names.slice(2,4));
console.log(p_names.slice(-4,-2));
//to search
//index of,last index of,includes,find are the methods
console.log(p_names.indexOf("realme"));
//sort
//sort method
console.log(p_names.sort());
console.log(p_names.reverse());
//Array advance methods(ES6)
//reduce
let sum = prices.reduce((total , value) => {
    return total+value;
    
});
console.log(sum);
//map
let offerPrice = prices.map(( value) =>
{
    return value-5000;
});
console.log(offerPrice);
//to concate
let p_names1 =["moto","poco"];
console.log(p_names.concat( p_names1));
//spread operator
let brands = [...p_names ,...p_names1];
//includes method
console.log(p_names.includes(2));
//filter
let res=prices.filter(n => n>20000);
console.log(res);
//some method
console.log(prices.some(n => n%2===0));



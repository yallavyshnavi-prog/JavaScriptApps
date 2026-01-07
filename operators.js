//operators in java script
//Arithmetic operators
let a=10;
let b=20;
let c=20;//Literal syntax
let d=new Number(20);//Object syntax
console.log("addition",a+b);
console.log("subraction",a-b);
console.log("multiplication",a*b);
console.log("division",a/b);
console.log("remainder",a%b);
//tricky
console.log(a+b+"HI");
console.log("HI"+a+b);
console.log("20"-"10");
console.log("20"*"10");
console.log("20"/"2");
console.log("20"/2);
console.log("30"/"HI");
//Comparision Operators
console.log(b==c);
console.log(b===c);
console.log(b==d);
console.log(b===d);
//logical operators
let isindian=true;
let hasaadhar=false;
if(isindian || haspass)
{
    console.log("you are a indian");
}
let age=18;
let has_healthissue=true;
if(age>=18 && has_healthissue){
    console.log("you are eligible for roller coaster");
}
let hasloggedin=false;
if(!hasloggedin){
    console.log("you are eligible for internship");
}
//Bitwise operators
let A=8;
let B=5;
console.log(A&B);
console.log(A|B);
console.log(A^B);
console.log(A<<B);//multiplies by 2
console.log(A>>B);//divides by 2
//String operators
let s1="Vyshnavi";
let s2="Ram";
console.log(s1+" "+s2);
//ternary opeartors
let Age=18;
let eligible=(Age>=18) ?"Adult":"Minor";
console.log(eligible);


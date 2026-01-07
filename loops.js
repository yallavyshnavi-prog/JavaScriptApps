//loops in java script
//for loop
for(let i=1;i<=10;i++){
    console.log(i);
}
//while loop
let i=1;
while(i<=10){
    console.log(i);
    i++;
}
//do-while loop
let j=1;
do{
    console.log(j);
    j++;
}while(j<=10)
//New loops in ES6
//for-in ,for-of loops
//These loops are used to retrieve data from iterables[arrays]
let p_names=["samsung","realme","oppo","vivo"];
for(let names of p_names){
    console.log(names);
}//used to retreive the elements
for(let names in p_names){
    console.log(p_names[names]);
}
let emp_info={
    e_id:1001,
    e_name:"Ramsai",
    e_salary:100000,
}
for(let info in emp_info){
    console.log(emp_info[info]);
}
//how to retreive from string
let clg_name="vignan";
for(let n of clg_name){
    console.log(n);
}




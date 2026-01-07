//datatypes in javascript
var empid=1001;
console.log(typeof(empid));//number
var emobilenumber=9866750131;
console.log(typeof(emobilenumber));
var esalary=25000.88;
console.log(typeof(esalary));
var ename="ram";
console.log(typeof(ename));
var c_employee=true;
console.log(typeof(c_employee));
var pf;
console.log(typeof(pf));
var esi=null;
console.log(typeof(esi));
var dese=["developer","HR","manager"];
console.log(typeof(dese));
var customer_info={
    c_id:2001,
c_name:"Vyshnavi",
c_address:"Guntur"};
console.log(typeof(customer_info));
//Advanced datatypes(ES6)
var tcs_turnover=BigInt(23456432786567865);
console.log(typeof(tcs_turnover));
var p_name=Symbol("samsung");
var p_name1=Symbol("samsung");
console.log(typeof(p_name));
console.log((p_name==p_name1));
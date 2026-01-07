//events  in java script
//event logic
function sample(){
    alert("Hi");
}
let button_value =document.getElementById("demo");
button_value.addEventListener("click", sample);
function sample1(){
    alert("hello");
}
let button_value1 =document.getElementById("dongli");
button_value1.addEventListener("click" ,sample1);

let headervalue = document.getElementById("header");
const mousehover =() =>{
                headervalue.style.color = "blue";
};

let mouseout =() =>{
    headervalue.style.color ="";
};
headervalue.addEventListener("mouseover",mousehover);
headervalue.addEventListener("mouseout",mouseout);

let inputvalue =document.getElementById("ip");
let pvalue =document.getElementById("para");
const ipvalue =() => {
           let uservalue = inputvalue.value;
           pvalue.textcontent = uservalue;

};
inputvalue.addEventListener("change" ,ipvalue );
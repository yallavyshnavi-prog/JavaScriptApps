//this keyword
const empInfo ={
    firstName :"Vyshnavi",
    lastName :"Yalla",
    fullName : function(){
        return this.firstName+" "+this.lastName;
    }
};
console.log(empInfo.fullName());
//validation logic
function validate(){
    //request data gathering logic
    let user_name = document.getElementById("username").value;
    let pwd = document.getElementById("password").value;
    let confirm_password=document.getElementById("cnfpass").value;
    let mobile_no =document.getElementById("mobile").value;
    let email=document.getElementById("Email").value;
    let genders =document.getElementById("gender");
    let mbregex =/[0-9]{10}/;
    let regex = /[a-z][A-Z]/;
    //validation logic
    if(user_name == ""){
        alert("please enter username.");
        return false;
    } 
    if(pwd ==""){
        alert("please enter password");
        return false;
    }
    if(pwd.length <8 || pwd.length>12){
        alert("password should be minimum 8 characters and maximum 12 characters")
        return false;
    }
    if(!regex.test(pwd)){
        alert("password should be combination of small letters,capitals and numbers");
        return false;
    }
    if(confirm_password != password){
        alert("confirm your password");
    }
    if(mobile_no ==""){
        alert("please enter mobile number");
        return false;
    }
    if(!mbregex.test(mobile_no)){
        alert("mobile number should be 10 digits");
        return false;

    }
    if(email==""){
        alert("please enter your email");
        return false;

    }
     if(!email.includes(".com")){
        alert("enter valid email");
        return false;
     }
     if(genders==""){
        alert("please select your gender");
        return false;
     }
     if(!emailregex.test(email)){
        alert("email should include only alphanum & '_' and domain should be gmail");
        return false;
    }
    if(dob==""){
        alert("Please select a  date of birth");
        return false;
    }
    if(dob > today){
        
        alert("select a valid DOB");
        return false;
    }
    if(address == ""){
        alert("Enter your address");
        return false;
    }
    if(degree ==""){
        alert("Select a valid degree");
        return false;
    }
    if(sskills.length==0){
        alert("select skills");
        return false;
    }
    if(!shift){
    alert("select your preffered shift");
    return false;
    }
    if(resume.files.length==0){
        alert("Upload your resume");
        return false;
    }

    return true;
}

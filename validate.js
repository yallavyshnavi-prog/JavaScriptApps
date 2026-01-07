//validation logic
function validate(){
    //request data gathering logic
    let user_name = document.getElementById("username").value;
    let pwd = document.getElementById("password").value;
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
    
    return true;
}

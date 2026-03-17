// SHOW REGISTER FORM
function showRegister(){
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("registerBox").style.display = "block";
}

// SHOW LOGIN FORM
function showLogin(){
    document.getElementById("loginBox").style.display = "flex";
    document.getElementById("registerBox").style.display = "none";
}
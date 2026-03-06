function create(){
var email = document.getElementById('email').value;
var password = document.getElementById('psw').value;
var confirmPassword = document.getElementById('confirmPsw').value;
console.log("it worst")
if (email.trim() === '') {
    alert('Please enter an email address.');
    return false;
}

var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailPattern.test(email)) {
    alert('Please enter a valid email address.');
    return false;
}

if (password.trim() === '') {
    alert('Please enter a password.');
    return false;
}

if (password !== confirmPassword) {
    alert('Passwords do not match.');
    return false;
}
window.location.href ="file:///C:/html%20file/portfolio.html"
return true;
}

var dil= document.getElementById("id02");
window.onclick=function(event){
    if(event.target == dil){
        dil.style.display="none";
    }
}
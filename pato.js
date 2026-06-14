document.getElementById("login-btn") .addEventListener("click", function(){
 const numberinput =document.getElementById("input-number");
 const contactnumber =  numberinput.value;
 console.log(contactnumber);
const inputpin=document.getElementById("input-pin");
const pin = inputpin.value;
console.log(pin);
if(contactnumber=="01317592043" && pin=="1234"){
    alert("login succesfilly")
    window.location.assign("home.html");
}
else{
    alert("invalid number or pin");
}

});
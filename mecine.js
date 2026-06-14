// 1st 
function getValueFromInput(id){
const input =document.getElementById(id);
const value =input.value;
console.log(id, value);
return value;
}
function getbalance(){
    const balanceElement = document.getElementById("balance");
    const balance = balanceElement.innerText;
    console.log("current balance", Number(balance));
    return Number(balance);
}

function setbalance(value){
  const balanceElement = document.getElementById("balance");
  balanceElement.innerText = value;
}

 function showonly(id){
   const addmoney = document.getElementById("add money");
    const cashout = document.getElementById("cashout");
    addmoney.classList.add("hidden");
   cashout.classList.add("hidden");
   const selectedSection = document.getElementById(id);
   selectedSection.classList.remove("hidden");
 }
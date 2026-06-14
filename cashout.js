document.getElementById("cashout-btn").addEventListener("click", function(){
    const cashoutnumber=getValueFromInput("cashout-number");
    if(cashoutnumber.length !== 11){
        alert("invalid agent number");
        return;
    }
    //  2 point 
    const cashoutAmount =getValueFromInput("cashout-amount");
    // 3 pont 
    
const currentbalance = getbalance();
    // 4 point 
    const newbalance = currentbalance -Number(cashoutAmount);
    console.log(newbalance);
    if(newbalance< 0){
        alert("invalid amount");
        return;
    }
const pin=getValueFromInput("cashout-pin");
if(pin==="1234"){
    alert("cashout successfil");
    setbalance(newbalance);
}
else{
    alert("invalid pin");
    return;
}
})




















// document.getElementById("cashout-btn").addEventListener("click", function(){
// const cashoutnumberinput = document.getElementById("cashout-number");
// const cashoutnumber= cashoutnumberinput.value;
// console.log(cashoutnumber);
//     if (cashoutnumber.length !== 11) {
//         alert("invalid agent number");
//         return;
//     }
// // 2 Numberpoint 
// const cashoutAmountinput = document.getElementById("cashout-amount");
// const cashoutAmount =cashoutAmountinput.value;
// console.log(cashoutAmount);

// // 3point 
//  const balanceElement = document.getElementById("balance");
//  const balance=balanceElement.innerText;
// console.log(balance);
// //  4  point 
//  const newbalance = Number(balance) -Number( cashoutAmount);
//  if(newbalance <0){
//     alert("invalid amount");
//     return;
//  }
//  console.log( cashoutnumber, cashoutAmount, balance, newbalance);
// const cashoutpininput =document.getElementById("cashout-pin");
// const pin=cashoutpininput.value;
// if(pin==="1234"){
// alert("cashout successful");
// balanceElement.innerText=newbalance;
// }
// else{
//     alert("invalid pin");
//     return;
// }
// }) 
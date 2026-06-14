
document.getElementById("Add-money-btn").addEventListener("click", function () {
    // 1. Bank Select Check
    const bankAccount = getValueFromInput("Add-money-bank");

    // Khali thakle ba default select thakle alert dibe
    if (!bankAccount || bankAccount === "" || bankAccount.includes("selet")) {
        alert("Please select a bank");
        return;
    }

    // 2. Account Number Check
    const accno = getValueFromInput("Add-money-account");
    // .toString() use kora niramopottar jonno, jodi function-ti number return kore thake
    if (!accno || accno.toString().length !== 11) {
        alert("Invalid account number (Must be 11 digits)");
        return;
    }

    // 3. Amount ebong Pin Check
    const amount = getValueFromInput("Add-money-amount");
    const pin = getValueFromInput("Add-money-pin");

    if (pin.toString() === "1234") {
        const newblance = getbalance() + Number(amount);
        setbalance(newblance);
        alert("Money added successfully");
    }
    else {
        alert("Invalid pin");
        return;
    }
});
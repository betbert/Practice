function loginUser(username) {
    return `Welcome, ${username}!`; // changed message
}

function computeBalance(balance, deposit, withdraw) {
    return balance + deposit - withdraw; // added withdraw feature
}

console.log(loginUser("Carlos"));
console.log("Balance:", computeBalance(1000, 500, 200));
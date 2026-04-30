function loginUser(username) {
    return "User " + username + " logged in successfully.";
}

function computeBalance(balance, deposit) {
    return balance + deposit;
}

console.log(loginUser("Carlos"));
console.log("Balance:", computeBalance(1000, 500));
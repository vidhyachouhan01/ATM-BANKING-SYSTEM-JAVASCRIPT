// STEP 1: Default Account

let firstAccount = {

    name: "Rahul",
    pin: "1234",
    balance: 10000,
    transactions: []

};


// STEP 2: Get Account From Local Storage

let savedAccount = localStorage.getItem("atmAccount");

if (savedAccount === null) {

    localStorage.setItem("atmAccount", JSON.stringify(firstAccount));

}


// STEP 3: Convert JSON Into JavaScript Object

let account = JSON.parse(localStorage.getItem("atmAccount"));


// STEP 4: Save Account Function

function saveAccount() {

    localStorage.setItem("atmAccount", JSON.stringify(account));

}


// STEP 5: Show Balance Function

function showBalance() {

    document.getElementById("balance").innerText = account.balance;

}


// STEP 6: PIN Login With 3 Attempts

let wrongAttempts = 0;

function login() {

    let enteredPin = document.getElementById("pinInput").value;

    if (enteredPin === account.pin) {

        document.getElementById("loginSection").style.display = "none";

        document.getElementById("atmSection").style.display = "block";

        document.getElementById("userName").innerText = account.name;

        showBalance();

        wrongAttempts = 0;

        Swal.fire(
            "Welcome!",
            "Login Successful",
            "success"
        );

    }

    else {

        wrongAttempts++;

        let remainingAttempts = 3 - wrongAttempts;

        if (wrongAttempts < 3) {

            Swal.fire(
                "Incorrect PIN!",
                "You have " + remainingAttempts + " attempts remaining.",
                "warning"
            );

        }

        else {

            document.getElementById("pinInput").disabled = true;

            document.getElementById("loginBtn").disabled = true;

            Swal.fire(
                "Login Blocked!",
                "You entered the wrong PIN 3 times. Please refresh the page to try again.",
                "error"
            );

        }

    }

}

document.getElementById("loginBtn").addEventListener("click", login);


// STEP 7: Check Balance

function checkBalance() {

    Swal.fire(
        "Available Balance",
        "Your balance is ₹" + account.balance,
        "info"
    );

}

document.getElementById("checkBalanceBtn").addEventListener("click", checkBalance);


// STEP 8: Deposit Money

function depositMoney() {

    let input = document.getElementById("depositAmount");

    let amount = Number(input.value);

    if (input.value.trim() === "" || !Number.isFinite(amount) || amount <= 0) {

        Swal.fire(
            "Invalid Amount!",
            "Please enter an amount greater than ₹0.",
            "warning"
        );

        return;

    }


    account.balance = account.balance + amount;


    account.transactions.push({

        id: Date.now(),
        type: "Deposit",
        amount: amount

    });


    saveAccount();

    showBalance();

    input.value = "";


    Swal.fire(
        "Deposit Successful!",
        "₹" + amount + " has been deposited successfully.",
        "success"
    );

}

document.getElementById("depositBtn").addEventListener("click", depositMoney);


// STEP 9: Withdraw Money

function withdrawMoney() {

    let input = document.getElementById("withdrawAmount");

    let amount = Number(input.value);


    if (input.value.trim() === "" || !Number.isFinite(amount) || amount <= 0) {

        Swal.fire(
            "Invalid Amount!",
            "Please enter an amount greater than ₹0.",
            "warning"
        );

        return;

    }


    if (amount > account.balance) {

        Swal.fire(
            "Insufficient Balance!",
            "You do not have enough money in your account.",
            "error"
        );

        return;

    }


    account.balance = account.balance - amount;


    account.transactions.push({

        id: Date.now(),
        type: "Withdrawal",
        amount: amount

    });


    saveAccount();

    showBalance();

    input.value = "";


    Swal.fire(
        "Withdrawal Successful!",
        "₹" + amount + " has been withdrawn successfully.",
        "success"
    );

}

document.getElementById("withdrawBtn").addEventListener("click", withdrawMoney);


// STEP 10: Mini Statement

function showStatement() {

    let list = document.getElementById("transactionList");

    list.innerHTML = "";


    if (account.transactions.length === 0) {

        Swal.fire(
            "No Transactions!",
            "Your mini statement is empty.",
            "info"
        );

        return;

    }


    account.transactions.forEach(function(transaction) {

        let li = document.createElement("li");

        let details = document.createElement("span");

        details.innerText = transaction.type + " : ₹" + transaction.amount;


        let deleteButton = document.createElement("button");

        deleteButton.innerText = "🗑️";

        deleteButton.className = "delete-icon";


        deleteButton.addEventListener("click", function() {

            deleteTransaction(transaction.id);

        });


        li.appendChild(details);

        li.appendChild(deleteButton);

        list.appendChild(li);

    });

}

document.getElementById("statementBtn").addEventListener("click", showStatement);


// STEP 11: Delete Individual Transaction

function deleteTransaction(transactionId) {

    Swal.fire({

        title: "Are you sure?",

        text: "Do you want to delete this transaction record?",

        icon: "warning",

        showCancelButton: true,

        confirmButtonText: "Yes, Delete",

        cancelButtonText: "Cancel"

    }).then(function(result) {

        if (result.isConfirmed) {

            account.transactions = account.transactions.filter(function(item) {

                return item.id !== transactionId;

            });


            saveAccount();

            showStatement();


            Swal.fire(
                "Deleted!",
                "Transaction record deleted successfully.",
                "success"
            );

        }

    });

}


// STEP 12: Reset Complete ATM Data

function resetATM() {

    Swal.fire({

        title: "Reset ATM Data?",

        text: "Your balance and all transaction records will be reset.",

        icon: "warning",

        showCancelButton: true,

        confirmButtonText: "Yes, Reset",

        cancelButtonText: "Cancel"

    }).then(function(result) {

        if (result.isConfirmed) {

            account = {

                name: "Rahul",

                pin: "1234",

                balance: 10000,

                transactions: []

            };


            saveAccount();

            showBalance();


            document.getElementById("transactionList").innerHTML = "";

            document.getElementById("depositAmount").value = "";

            document.getElementById("withdrawAmount").value = "";


            Swal.fire(
                "Reset Successful!",
                "Your ATM data has been restored to its initial values.",
                "success"
            );

        }

    });

}

document.getElementById("resetBtn").addEventListener("click", resetATM);


// STEP 13: Logout

function logout() {

    document.getElementById("atmSection").style.display = "none";

    document.getElementById("loginSection").style.display = "block";

    document.getElementById("pinInput").value = "";

    document.getElementById("transactionList").innerHTML = "";

    document.getElementById("loginBtn").disabled = false;

    document.getElementById("pinInput").disabled = false;

    wrongAttempts = 0;

}

document.getElementById("logoutBtn").addEventListener("click", logout);
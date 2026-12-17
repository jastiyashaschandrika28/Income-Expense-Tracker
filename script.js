
// Array to store transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Access the HTML form
const form = document.getElementById("transaction-form");

// Handle form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Read input values
    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    const error = document.getElementById("error-message");

    // Validate inputs
    if (description === "" || amount <= 0 ||
        !Number.isFinite(amount) || type === "" ||
        category === "" || date === "") {

        error.textContent = "Please enter valid details.";
        return;
    }

    error.textContent = "";

    // Create a transaction object
    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date
    };

    // Add transaction to array
    transactions.push(transaction);

    saveTransactions();
    displayTransactions();
    updateSummary();

    console.log(transactions);


    // Clear the form
    form.reset();
});
function updateSummary() {

    let income = 0;
    let expense = 0;

    for (let transaction of transactions) {

        if (transaction.type === "income") {
            income = income + transaction.amount;
        } else {
            expense = expense + transaction.amount;
        }
    }

    let balance = income - expense;

    document.getElementById("total-income").textContent =
        "₹" + income.toFixed(2);

    document.getElementById("total-expense").textContent =
        "₹" + expense.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);
}
function displayTransactions() {

    const list = document.getElementById("transaction-list");
    const filter = document.getElementById("filter").value;

    let filteredTransactions = transactions;

if (filter !== "all") {
    filteredTransactions = transactions.filter(
        transaction => transaction.type === filter
    );
}

    list.innerHTML = "";

    if (filteredTransactions.length === 0) {
        list.innerHTML = "<p>No transactions yet.</p>";
        return;
    }

    for (let transaction of filteredTransactions) {

        const item = document.createElement("div");

        item.className = "transaction-item";

        const name = document.createElement("h3");
        name.textContent = transaction.description;

        const details = document.createElement("p");
        details.textContent =
            transaction.category + " | " + transaction.date;

        const amount = document.createElement("p");

        if (transaction.type === "income") {
            amount.className = "income-text";
            amount.textContent = "+ ₹" + transaction.amount;
        } else {
            amount.className = "expense-text";
            amount.textContent = "- ₹" + transaction.amount;
        }

        // Create delete button
const deleteButton = document.createElement("button");

deleteButton.textContent = "Delete";
deleteButton.className = "delete-btn";

deleteButton.addEventListener("click", function() {
    deleteTransaction(transaction.id);
});

// Add elements to transaction card
item.appendChild(name);
item.appendChild(details);
item.appendChild(amount);
item.appendChild(deleteButton);

list.appendChild(item);
    }
}
document.getElementById("filter").addEventListener(
    "change", displayTransactions
);
function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();
    displayTransactions();
    updateSummary();
}
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}
displayTransactions();
updateSummary();

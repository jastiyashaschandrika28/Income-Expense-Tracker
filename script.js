
// Array to store transactions
let transactions = [];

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

    // Display array in console
    console.log(transactions);

    // Clear the form
    form.reset();
});

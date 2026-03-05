const form = document.getElementById("orderForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        product: document.getElementById("product").value,
        quantity: document.getElementById("quantity").value
    };

    const response = await fetch("https://localhost:8080/api/orders", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (response.ok) {
        alert("Order successfully sent!");
        form.reset();
    } else {
        alert("Error sending order");
    }
});
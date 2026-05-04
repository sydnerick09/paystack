async function payNow() {
    const phone = document.getElementById("phone").value;
    const amount = document.getElementById("amount").value;
    const status = document.getElementById("status");

    status.innerText = "Processing payment...";

    const res = await fetch("/api/pay", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
       body: JSON.stringify({ phone, amount, email: "test@email.com" })
    });

    const data = await res.json();

    if (data.status) {
        status.innerText = "Check your phone to complete payment";
    } else {
        status.innerText = "Payment failed";
    }
}
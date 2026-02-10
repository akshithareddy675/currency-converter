function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
}

function validateAmount() {
    let usd = document.getElementById("usd").value;
    let error = document.getElementById("usdError");

    if (usd < 1 || usd > 1000) {
        error.style.display = "block";
        return false;
    } else {
        error.style.display = "none";
        return true;
    }
}

function convert() {
    if (!validateAmount()) return;

    let usd = document.getElementById("usd").value;
    let currency = document.getElementById("currency").value;

    if (currency === "") {
        alert("Please select currency");
        return;
    }

    let rates = { EUR: 0.92, INR: 83, GBP: 0.78 };
    document.getElementById("result").value =
        "$" + (usd * rates[currency]).toFixed(2);
}

function clearFields() {
    document.getElementById("usd").value = "";
    document.getElementById("currency").value = "";
    document.getElementById("result").value = "$0.00";
    document.getElementById("usdError").style.display = "none";
}

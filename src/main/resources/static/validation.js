function validateForm() {
    let today = new Date();
    today.setHours(0, 0, 0, 0); // normalize time

    let depDate = new Date(document.getElementById("departureDate").value);
    let retDateInput = document.getElementById("returnDate").value;
    let retDate = retDateInput ? new Date(retDateInput) : null;

    let roundTrip = document.getElementById("roundTrip").checked;

    let expiryDate = new Date(document.querySelector("input[name='expiryDate']").value);
    let issueDate = new Date(document.querySelector("input[name='issueDate']").value);

    let email = document.getElementById("email").value.trim();
    let confirmEmail = document.getElementById("confirmEmail").value.trim();

    let fromCity = document.getElementById("fromCity").value;
    let toCity = document.getElementById("toCity").value;

    // 1. From and To must be different
    if (fromCity && toCity && fromCity === toCity) {
        alert("Departure and Destination cities cannot be the same.");
        return false;
    }

    // 2. Departure date must be a future date
    if (depDate <= today) {
        alert("Departure date must be a future date.");
        return false;
    }

    // 3. If round trip selected, return date is mandatory and after departure
    if (roundTrip) {
        if (!retDateInput) {
            alert("Return date is required for round trip.");
            return false;
        }
        if (retDate <= depDate) {
            alert("Return date must be after departure date.");
            return false;
        }
    }

    // 4. Expiry date must be greater than today
    if (expiryDate <= today) {
        alert("Passport expiry date must be a future date.");
        return false;
    }

    // 5. Issue date must be <= today
    if (issueDate > today) {
        alert("Passport issue date cannot be in the future.");
        return false;
    }

    // 6. Email and confirm email must match
    if (email !== confirmEmail) {
        alert("Email and Confirm Email must match.");
        return false;
    }

    return true; // ✅ All validations passed
}

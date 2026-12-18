function confirmBooking() {
    let form = document.querySelector("form");

    if (form.checkValidity()) {
        alert("Booking request submitted successfully!");
        form.reset();
    } else {
        form.reportValidity();
    }
}
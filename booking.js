
function confirmBooking() {
    let form = document.querySelector("form");

    if (form.checkValidity()) {

        let inputs = form.querySelectorAll("input");

        let booking = {
            id: Date.now(),
            name: inputs[0].value,
            email: inputs[1].value,
            phone: inputs[2].value,
            pickup: inputs[3].value,
            returnLocation: inputs[4].value,
            pickupDate: inputs[5].value,
            returnDate: inputs[6].value
        };

        let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

        bookings.push(booking);

        localStorage.setItem("bookings", JSON.stringify(bookings));

        alert("Booking request submitted successfully!");

        form.reset();

    } else {
        form.reportValidity();
    }
}

let car = sessionStorage.getItem("carName") || "";
let price = sessionStorage.getItem("carPrice") || "";
document.getElementById("carName").value = car;
document.getElementById("carPrice").value = price;

let daysInput = document.getElementById("days");
let pickup = document.getElementById("pickupDate");
let ret = document.getElementById("returnDate");

function calculatePrice() {
  let days = Number(daysInput.value);
  let rate = Number(price.replace(/[^0-9]/g, ""));
  if (days < 1 || rate < 1) {
    document.getElementById("total").innerText = "Total Rent: Rs. 0";
    return;
  }
  document.getElementById("total").innerText =
    "Total Rent: Rs. " + (days * rate).toLocaleString();
}

function calculateDays() {
  if (pickup.value && ret.value) {
    let diff = new Date(ret.value) - new Date(pickup.value);
    let d = Math.ceil(diff / (1000 * 60 * 60 * 24));
    daysInput.value = d > 0 ? d : 0;
    calculatePrice();
  }
}

daysInput.addEventListener("input", calculatePrice);
pickup.addEventListener("change", calculateDays);
ret.addEventListener("change", calculateDays);
function confirmBooking() {
    let form = document.querySelector("form");

    if (form.checkValidity()) {

        let inputs = form.querySelectorAll("input");

        let booking = {
            id: Date.now(),
            name: inputs[2].value,
            email: inputs[3].value,
            phone: inputs[4].value,
            pickup: inputs[5].value,
            returnLocation: inputs[6].value,
            pickupDate: inputs[7].value,
            returnDate: inputs[8].value,
            days: inputs[9].value,
            totalRent: document.getElementById("total").innerText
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
document.getElementById("calculate").addEventListener("click", calculatePrice);
document.getElementById("bookingForm").addEventListener("submit", function (e){
    e.preventDefault();
    confirmBooking();
});
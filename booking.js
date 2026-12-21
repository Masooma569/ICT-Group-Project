
let car = sessionStorage.getItem("carName") || "";
let price = sessionStorage.getItem("carPrice") || "";

document.getElementById("carName").value = car;
document.getElementById("carPrice").value = price;

let daysInput = document.getElementById("days");
let pickup = document.getElementById("pickupDate");
let ret = document.getElementById("returnDate");

let istStudent = document.getElementById("istStudent");
let istDetails = document.getElementById("istDetails");

let rollNumber = document.getElementById("rollNumber");
let department = document.getElementById("department");

// Show or hide IST details
istStudent.addEventListener("change", function () {
    if (istStudent.value === "yes") {
        istDetails.style.display = "block";
        rollNumber.required = true;
        department.required = true;
    } else {
        istDetails.style.display = "none";
        rollNumber.required = false;
        department.required = false;
        rollNumber.value = "";
        department.value = "";
    }

    calculatePrice();
});

// Calculate rent and discount
function calculatePrice() {

    let days = Number(daysInput.value);
    let rate = Number(price.replace(/[^0-9]/g, ""));

    if (days < 1 || rate < 1) {
        document.getElementById("total").innerText = "Total Rent: Rs. 0";
        document.getElementById("discount").innerText = "Discount: Rs. 0";
        document.getElementById("finalTotal").innerText = "Final Rent: Rs. 0";
        return;
    }

    let totalRent = days * rate;
    let discountAmount = 0;

    if (istStudent.value === "yes") {
        discountAmount = totalRent * 0.20;
    }

    let finalRent = totalRent - discountAmount;

    document.getElementById("total").innerText =
        "Total Rent: Rs. " + totalRent.toLocaleString();

    document.getElementById("discount").innerText =
        "Discount (20%): Rs. " + discountAmount.toLocaleString();

    document.getElementById("finalTotal").innerText =
        "Final Rent: Rs. " + finalRent.toLocaleString();
}

// Calculate days from dates
function calculateDays() {

    if (pickup.value && ret.value) {

        let diff = new Date(ret.value) - new Date(pickup.value);

        let days = Math.ceil(diff / (1000 * 60 * 60 * 24));

        daysInput.value = days > 0 ? days : 0;

        calculatePrice();
    }
}

daysInput.addEventListener("input", calculatePrice);
pickup.addEventListener("change", calculateDays);
ret.addEventListener("change", calculateDays);

document.getElementById("calculate").addEventListener("click", calculatePrice);

// Confirm booking
document.getElementById("bookingForm").addEventListener("submit", function (event) {

    event.preventDefault();



    let form = document.getElementById("bookingForm");

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }


    let days = Number(daysInput.value);
    let rate = Number(price.replace(/[^0-9]/g, ""));

    if (days < 1 || rate < 1) {
        alert("Please select a car and calculate valid rent.");
        return;
    }

    let totalRent = days * rate;
    let discountAmount = istStudent.value === "yes" ? totalRent * 0.20 : 0;
    let finalRent = totalRent - discountAmount;

    let booking = {
        id: Date.now(),
        name: document.getElementById("customerName").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        pickup: document.getElementById("pickupLocation").value,
        returnLocation: document.getElementById("returnLocation").value,
        pickupDate: pickup.value,
        returnDate: ret.value,
        days: days,
        carName: car,
        totalRent: totalRent,
        istStudent: istStudent.value,
        rollNumber: istStudent.value === "yes" ? rollNumber.value : "",
        department: istStudent.value === "yes" ? department.value : "",
        discount: discountAmount,
        finalRent: finalRent
    };

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.push(booking);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    alert("Booking request submitted successfully!");

    form.reset();

    istDetails.style.display = "none";
    rollNumber.required = false;
    department.required = false;

    calculatePrice();
});

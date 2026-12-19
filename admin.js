
function loadBookings() {

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    let table = document.getElementById("bookingTable");

    document.getElementById("totalCars").textContent = 9;
    document.getElementById("totalBookings").textContent = bookings.length;

    table.innerHTML = "";

    if (bookings.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="8">No bookings available</td>
            </tr>
        `;
        return;
    }

    bookings.forEach(function(booking) {

        let row = document.createElement("tr");

        let values = [
            booking.name,
            booking.email,
            booking.phone,
            booking.pickup,
            booking.returnLocation,
            booking.pickupDate,
            booking.returnDate
        ];

        values.forEach(function(value) {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        let actionCell = document.createElement("td");

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteBooking(booking.id);
        };

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);

    });
}

function deleteBooking(id) {

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings = bookings.filter(function(booking) {
        return booking.id !== id;
    });

    localStorage.setItem("bookings", JSON.stringify(bookings));

    loadBookings();
}

loadBookings();


function adminLogin() {

    let username = document.getElementById("adminUsername").value;
    let password = document.getElementById("adminPassword").value;

    // Demo login credentials
    if (username === "admin" && password === "drive123") {

        document.getElementById("loginSection").style.display = "none";

        document.getElementById("dashboardSection").style.display = "block";

        loadBookings();

    } else {

        document.getElementById("loginMessage").textContent =
            "Invalid Username or Password!";
    }
}


function loadBookings() {

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    let table = document.getElementById("bookingTable");

    document.getElementById("totalCars").textContent = 9;
    document.getElementById("totalBookings").textContent = bookings.length;

    let searchInput = document.getElementById("searchBooking");
    let searchText = searchInput ? searchInput.value.toLowerCase() : "";

    bookings = bookings.filter(function(booking) {
        return (
            booking.name.toLowerCase().includes(searchText) ||
            booking.email.toLowerCase().includes(searchText) ||
            booking.phone.includes(searchText) ||
            booking.pickup.toLowerCase().includes(searchText) ||
            booking.returnLocation.toLowerCase().includes(searchText)
        );
    });

    table.innerHTML = "";

    if (bookings.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 20px;">
                     No bookings found. Try another search!
               </td>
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


document.getElementById("searchBooking").addEventListener("input", loadBookings);

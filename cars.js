function calculatePrice() {

    let price = document.getElementById("car").value;
    let days = document.getElementById("days").value;

    if (days <= 0 || days === "") {
        document.getElementById("total").innerHTML =
            "Please enter valid days";
    } else {
        let total = price * days;

        document.getElementById("total").innerHTML =
            "Total Price: Rs. " + total;
    }
}
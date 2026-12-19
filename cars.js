let buttons = document.querySelectorAll(".car a");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let car = button.parentElement;

        let name = car.querySelector("h3").innerText;
        let price = car.querySelector("h2").innerText;

        sessionStorage.setItem("carName", name);
        sessionStorage.setItem("carPrice", price);

    });

});
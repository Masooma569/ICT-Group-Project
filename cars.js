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
function sortCars(order) {
  let container = document.querySelector(".car-container");
  let cars = Array.from(container.querySelectorAll(".car"));

  function getPrice(car) {
    return Number(car.querySelector("h2").innerText.replace(/[^0-9]/g, ""));
  }

  cars.sort(function (a, b) {
    return order === "low" ? getPrice(a) - getPrice(b) : getPrice(b) - getPrice(a);
  });

  cars.forEach(function (car) {
    container.appendChild(car);
  });
}

sortCars("low");
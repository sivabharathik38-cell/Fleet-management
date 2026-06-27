const busData = {
    "101": { driver: "ravi", route: "dindidgul" },
    "102": { driver: "ram", route: "dindidggul" },
    "103": { driver: "sekar", route: "vedasanthur" },
    "104": { driver: "suresh", route: "chinnalapatti" },
    "105": { driver: "David", route: "madurai" },
    "106": { driver: "Sarath", route: "natham" },
    "107": { driver: "maaran", route: "sanarpatti" }
};

// Search Function
function searchBus() {
    let input = document.getElementById("searchBar").value.toLowerCase();
    let busList = document.getElementById("busList").getElementsByTagName("li");

    for (let i = 0; i < busList.length; i++) {
        let busNumber = busList[i].innerText;
        if (busNumber.toLowerCase().includes(input)) {
            busList[i].style.display = "block";
            busList[i].classList.add("highlight");
        } else {
            busList[i].style.display = "none";
            busList[i].classList.remove("highlight");
        }
    }
}

// Show Bus Details in Modal
function showBusDetails(busNumber) {
    document.getElementById("busNumber").textContent = busNumber;
    document.getElementById("driverName").textContent = busData[busNumber].driver;
    document.getElementById("busRoute").textContent = busData[busNumber].route;
    document.getElementById("busModal").style.display = "block";
}

// Close Modal
function closeModal() {
    document.getElementById("busModal").style.display = "none";
}
const selected = JSON.parse(
    sessionStorage.getItem("selectedTables") || "[]"
);

// DISPLAY SELECTED TABLES
document.getElementById("selected-tables").textContent =
    selected.length > 0
    ? selected.map(number => "Table " + number).join(", ")
    : "No tables selected.";

// CONFIRM RESERVATION
document.querySelector(".confirm-button").addEventListener("click", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const contact = document.getElementById("contact").value.trim();

    // CHECK SELECTED TABLES
    if (selected.length === 0) {
        alert("Please select a table first!");
        return;
    }

    // CHECK NAME
    if (name === "") {
        alert("Please enter your name!");
        document.getElementById("name").focus();
        return;
    }

    // CHECK CONTACT
    if (contact === "") {
        alert("Please enter your contact number!");
        document.getElementById("contact").focus();
        return;
    }

    // SAVE RESERVATION
    let confirmed = JSON.parse(
        localStorage.getItem("confirmedReservations3") || "[]"
    );

    const expirationTime = Date.now() + (5 * 60 * 1000);

    selected.forEach(number => {

        if (!confirmed.some(item => item.number === number)) {
            confirmed.push({
                number: number,
                name: name,
                contact: contact,
                expiresAt: expirationTime
            });
        }

    });

    localStorage.setItem(
        "confirmedReservations3",
        JSON.stringify(confirmed)
    );

    sessionStorage.removeItem("selectedTables");

    alert("Your reservation has been confirmed!");

    window.location.href = "reserve3.html";
});
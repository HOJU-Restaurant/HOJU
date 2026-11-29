const tables = document.querySelectorAll(".table");

const availableList = document.getElementById("available-list");
const reservedList = document.getElementById("reserved-list");
const confirmedList = document.getElementById("confirmed-list");

let selectedTables = [];

// LOAD CONFIRMED RESERVATIONS
let confirmedReservations = JSON.parse(
    localStorage.getItem("confirmedReservations") || "[]"
);

// REMOVE EXPIRED RESERVATIONS
function cleanExpiredReservations() {
    const now = Date.now();

    confirmedReservations = confirmedReservations.filter(
        item => item.expiresAt > now
    );

    localStorage.setItem(
        "confirmedReservations",
        JSON.stringify(confirmedReservations)
    );
}

function updateTables() {

    cleanExpiredReservations();

    const confirmedNumbers = confirmedReservations.map(
        item => item.number
    );

    // SAVE SELECTED TABLES
    sessionStorage.setItem(
        "selectedTables",
        JSON.stringify(selectedTables)
    );

    // AVAILABLE TABLES
    let availableTables = [];

    for (let i = 1; i <= 24; i++) {
        if (
            !selectedTables.includes(i) &&
            !confirmedNumbers.includes(i)
        ) {
            availableTables.push("Table " + i);
        }
    }

    availableList.innerHTML = availableTables.length > 0
        ? availableTables.join("<br>")
        : "No available tables.";

    // SELECTED TABLES
    reservedList.innerHTML = "";

    if (selectedTables.length === 0) {
        reservedList.textContent = "No tables selected.";
    } else {
        selectedTables.forEach(number => {

            const selected = document.createElement("button");
            selected.textContent = "Table " + number;
            selected.classList.add("selected-table");

            selected.addEventListener("click", function() {

                selectedTables = selectedTables.filter(
                    table => table !== number
                );

                updateTables();
            });

            reservedList.appendChild(selected);
        });
    }

    // CONFIRMED RESERVED TABLES
    confirmedList.innerHTML = "";

    if (confirmedReservations.length === 0) {
        confirmedList.textContent = "No reserved tables.";
    } else {
        confirmedReservations.forEach(item => {

            const reserved = document.createElement("div");

            reserved.textContent = "Table " + item.number;
            reserved.classList.add("confirmed-table");

            confirmedList.appendChild(reserved);
        });
    }

    // UPDATE APPLE BUTTONS
    tables.forEach(table => {

        const number = Number(table.dataset.table);

        const isConfirmed = confirmedNumbers.includes(number);
        const isSelected = selectedTables.includes(number);

        table.classList.toggle("confirmed", isConfirmed);
        table.classList.toggle("reserved", isSelected);

        table.disabled = isConfirmed || isSelected;
    });

    // RESERVE BUTTON COLOR
    const reserveButton = document.querySelector(".reserve-button");

    if (reserveButton) {
        reserveButton.classList.toggle(
            "has-selection",
            selectedTables.length > 0
        );

        reserveButton.classList.toggle(
            "no-selection",
            selectedTables.length === 0
        );
    }
}

// APPLE CLICKING
tables.forEach(table => {

    table.addEventListener("click", function() {

        const number = Number(this.dataset.table);

        if (selectedTables.includes(number)) return;

        if (confirmedReservations.some(
            item => item.number === number
        )) return;

        selectedTables.push(number);

        updateTables();
    });
});

// RESERVE BUTTON
const reserveButton = document.querySelector(".reserve-button");

if (reserveButton) {
    reserveButton.addEventListener("click", function(event) {

        if (selectedTables.length === 0) {
            event.preventDefault();
            alert("Please select a table first!");
        }
    });
}

// INITIAL DISPLAY
updateTables();

// CHECK FOR EXPIRED RESERVATIONS EVERY SECOND
setInterval(updateTables, 1000);
document.querySelector(".confirm-button").addEventListener("click", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const contact = document.getElementById("contact").value.trim();

    if (selected.length === 0) {
        alert("Please select a table first!");
        return;
    }

    if (name === "") {
        alert("Please enter your name!");
        document.getElementById("name").focus();
        return;
    }

    if (contact === "") {
        alert("Please enter your contact number!");
        document.getElementById("contact").focus();
        return;
    }

    let confirmed = JSON.parse(
        localStorage.getItem("confirmedReservations2") || "[]"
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
        "confirmedReservations2",
        JSON.stringify(confirmed)
    );

    sessionStorage.removeItem("selectedTables");

    alert("Your reservation has been confirmed!");

    window.location.href = "reserve2.html";
});

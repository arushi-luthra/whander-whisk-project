document.addEventListener("DOMContentLoaded", () => {
    // Table Reservation Form
    const reservationForm = document.getElementById("reservationForm");
    reservationForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("name").value;
        const date = document.getElementById("reservationDate").value;
        const time = document.getElementById("reservationTime").value;
        const guests = document.getElementById("guests").value;

        alert(`Reservation confirmed for ${name} on ${date} at ${time} for ${guests} guests.`);
        reservationForm.reset();
    });

    // Catering Services Form
    const cateringForm = document.getElementById("cateringForm");
    cateringForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const eventType = document.getElementById("eventType").value;
        const eventDate = document.getElementById("eventDate").value;
        const eventGuests = document.getElementById("eventGuests").value;

        alert(`Catering request received for a ${eventType} on ${eventDate} for ${eventGuests} guests.`);
        cateringForm.reset();
    });
});

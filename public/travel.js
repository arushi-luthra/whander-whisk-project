document.addEventListener("DOMContentLoaded", () => {
    // Airport Transfers Form
    const airportForm = document.getElementById("airportForm");
    airportForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const pickup = document.getElementById("pickup").value;
        const destination = document.getElementById("destination").value;
        const transferDate = document.getElementById("transferDate").value;

        alert(`Airport Transfer booked!\nPickup: ${pickup}\nDestination: ${destination}\nDate: ${transferDate}`);
        airportForm.reset();
    });

    // Book Guided Tour
    const bookTour = document.getElementById("bookTour");
    bookTour.addEventListener("click", () => {
        alert("Thank you! A guided tour booking consultant will reach out to you shortly.");
    });

    // Concierge Services Form
    const conciergeForm = document.getElementById("conciergeForm");
    conciergeForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const interest = document.getElementById("interest").value;

        alert(`Your interests:\n${interest}\nOur team will provide personalized recommendations shortly.`);
        conciergeForm.reset();
    });
});

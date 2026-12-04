const booking = JSON.parse(
    localStorage.getItem("bookingDetails")
);

if (booking) {

    document.getElementById("customer").textContent =
        booking.name;

    document.getElementById("eventName").textContent =
        booking.event;

    document.getElementById("ticketCount").textContent =
        booking.tickets;

    document.getElementById("ticketPrice").textContent =
        booking.price;

    document.getElementById("totalAmount").textContent =
        booking.total;

} else {

    document.querySelector(".success").textContent =
        "No booking details found. Please book an event first.";

}
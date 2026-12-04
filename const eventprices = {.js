const eventPrices = {
    "Music Concert": 500,
    "Movie Show": 250,
    "Sports Event": 400,
    "Workshop": 300
};

const eventSelect = document.getElementById("event");
const ticketInput = document.getElementById("tickets");

function calculateTotal() {

    const event = eventSelect.value;
    const tickets = Number(ticketInput.value);

    const price = eventPrices[event] || 0;

    const total = price * tickets;

    document.getElementById("price").textContent = price;

    document.getElementById("quantity").textContent =
        tickets || 0;

    document.getElementById("total").textContent = total;
}

eventSelect.addEventListener("change", calculateTotal);

ticketInput.addEventListener("input", calculateTotal);

document.getElementById("bookingForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();

    const event = eventSelect.value;

    const tickets = Number(ticketInput.value);

    if (!name || !event || !Number.isInteger(tickets)
        || tickets < 1 || tickets > 10) {

        alert("Please enter valid booking details.");
        return;
    }

    const price = eventPrices[event];

    const total = price * tickets;

    const booking = {
        name: name,
        event: event,
        tickets: tickets,
        price: price,
        total: total
    };

    localStorage.setItem(
        "bookingDetails",
        JSON.stringify(booking)
    );

    window.location.href = "../confirmation.html/Untitled-1.html";
});s
const eventPrices = {
    "Music Concert": 500,
    "Movie Show": 250,
    "Sports Event": 400,
    "Workshop": 300
};

const eventSelect = document.getElementById("event");
const ticketInput = document.getElementById("tickets");
const priceOutput = document.getElementById("price");
const quantityOutput = document.getElementById("quantity");
const totalOutput = document.getElementById("total");
const bookingForm = document.getElementById("bookingForm");

function updateBookingSummary() {
    const price = eventPrices[eventSelect.value] || 0;
    const quantity = Number(ticketInput.value) || 0;

    priceOutput.textContent = price;
    quantityOutput.textContent = quantity;
    totalOutput.textContent = price * quantity;
}

eventSelect.addEventListener("change", updateBookingSummary);
ticketInput.addEventListener("input", updateBookingSummary);

bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const selectedEvent = eventSelect.value;
    const quantity = Number(ticketInput.value);

    if (!name || !eventPrices[selectedEvent] || !Number.isInteger(quantity)
        || quantity < 1 || quantity > 10) {
        alert("Please enter valid booking details.");
        return;
    }

    const price = eventPrices[selectedEvent];
    const booking = {
        name,
        event: selectedEvent,
        tickets: quantity,
        price,
        total: price * quantity
    };

    localStorage.setItem("bookingDetails", JSON.stringify(booking));
    window.location.href = "confirmation.html";
});

updateBookingSummary();
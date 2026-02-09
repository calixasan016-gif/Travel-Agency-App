let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

const form = document.getElementById("bookingForm");
const bookingList = document.getElementById("bookingList");

function displayBookings() {
  bookingList.innerHTML = "";

  bookings.forEach((booking, index) => {
    const li = document.createElement("li");
    li.className = "border p-2 mt-2 flex justify-between";

    li.innerHTML = `
      ${booking.name} - ${booking.destination} (${booking.date})
      <button onclick="deleteBooking(${index})" class="text-red-600">Delete</button>
    `;

    bookingList.appendChild(li);
  });
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const destination = document.getElementById("destination").value.trim();
  const date = document.getElementById("date").value;

  // Regex (letters only)
  const lettersOnly = /^[A-Za-z\s]+$/;

  // NAME validation
  if (!lettersOnly.test(name)) {
    alert("Name must contain only letters (no numbers allowed).");
    return;
  }

  if (name.length < 3 || name.length > 15) {
    alert("Name must be between 3 and 15 characters.");
    return;
  }

  // DESTINATION validation
  if (!lettersOnly.test(destination)) {
    alert("Destination must contain only letters (no numbers allowed).");
    return;
  }

  // DATE validation
  const selectedYear = new Date(date).getFullYear();

  if (selectedYear !== 2026) {
    alert("Date must be in the year 2026 only.");
    return;
  }

  // Object
  const booking = {
    name: name,
    destination: destination,
    date: date
  };

  bookings.push(booking);

  localStorage.setItem("bookings", JSON.stringify(bookings));

  displayBookings();
  form.reset();
});

function deleteBooking(index) {
  bookings.splice(index, 1);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  displayBookings();
}

displayBookings();
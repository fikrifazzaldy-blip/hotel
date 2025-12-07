document.getElementById('bookingForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const booking = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    checkin: document.getElementById('checkin').value,
    checkout: document.getElementById('checkout').value,
    roomType: document.getElementById('roomType').value
  };

  let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  bookings.push(booking);
  localStorage.setItem('bookings', JSON.stringify(bookings));

  alert('Booking berhasil! 😍');
  this.reset();
  loadBookings();
});

function loadBookings() {
  const bookingList = document.getElementById('bookingList');
  bookingList.innerHTML = '';

  const bookings = JSON.parse(localStorage.getItem('bookings')) || [];

  bookings.forEach((b, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${b.name}</strong> (${b.email})<br/>
      ${b.checkin} ➜ ${b.checkout}<br/>
      Kamar: <em>${b.roomType}</em>
    `;
    bookingList.appendChild(li);
  });
}

// Load data waktu pertama dibuka
loadBookings();

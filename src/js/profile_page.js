import { initAuthStateObserver, logout } from './auth.js';
import QRCode from 'qrcode';

document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', logout);

    initAuthStateObserver((user) => {
        if (user) {
            const nameEl = document.getElementById('profileName');
            const emailEl = document.getElementById('profileEmail');
            const picEl = document.getElementById('profilePic');
            const memberSinceEl = document.getElementById('memberSince');

            if (nameEl) nameEl.textContent = user.displayName || "User";
            if (emailEl) emailEl.textContent = user.email;
            if (picEl && user.photoURL) {
                picEl.src = user.photoURL;
            }

            loadBookings(user.uid);
        } else {
            window.location.href = 'login.html';
        }
    });
});

async function loadBookings(uid) {
    const bookingsList = document.getElementById('bookingsList');
    if (!bookingsList) return;

    bookingsList.innerHTML = '<div class="alert alert-info">Loading bookings...</div>';

    try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/bookings', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to fetch bookings");
        const bookings = await res.json();

        if (bookings.length === 0) {
            bookingsList.innerHTML = '<div class="alert alert-warning">No bookings found. <a href="booking.html">Book now!</a></div>';
            return;
        }

        bookingsList.innerHTML = '';

        for (const [index, booking] of bookings.entries()) {
            const date = new Date(booking.date).toLocaleDateString();
            const isCancelled = booking.status === 'cancelled';
            const statusBadge = isCancelled
                ? '<span class="badge bg-danger">Cancelled</span>'
                : '<span class="badge bg-success">Confirmed</span>';

            let qrCodeUrl = '';
            try {
                qrCodeUrl = await QRCode.toDataURL(JSON.stringify({
                    bid: booking._id,
                    uid: uid,
                    date: booking.date
                }));
            } catch (err) {
                console.error(err);
            }

            const bookingHtml = `
                <div class="card card-custom mb-3 shadow-sm ${isCancelled ? 'opacity-75' : ''}">
                    <div class="card-header bg-transparent d-flex justify-content-between align-items-center">
                        <span class="fw-bold">Booking #${bookings.length - index}</span>
                        ${statusBadge}
                    </div>
                    <div class="card-body">
                        <div class="row">
                            <div class="col-md-9">
                                <h5 class="card-title">Visit Date: ${date}</h5>
                                <div class="row mt-3">
                                    <div class="col-sm-6">
                                        <p class="mb-1"><i class="bi bi-people me-2"></i>Adults: ${booking.adults}</p>
                                        <p class="mb-1"><i class="bi bi-emoji-smile me-2"></i>Children: ${booking.children}</p>
                                    </div>
                                    <div class="col-sm-6">
                                        <p class="mb-1"><i class="bi bi-lightning-charge me-2"></i>Express Pass: ${booking.expressPass ? 'Yes' : 'No'}</p>
                                        <p class="mb-1"><i class="bi bi-cup-straw me-2"></i>Food Added: ${booking.food ? 'Yes' : 'No'}</p>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-3 text-center d-flex align-items-center justify-content-center flex-column">
                                <img src="${qrCodeUrl}" alt="Booking QR Code" class="img-fluid border p-1 rounded" style="max-height: 100px;">
                                <small class="text-muted mt-1" style="font-size: 0.75rem;">Scan at entrance</small>
                            </div>
                        </div>
                        <hr>
                        <div class="d-flex justify-content-between align-items-center">
                            <div>
                                <span class="text-muted small d-block">Booked on: ${new Date(booking.timestamp).toLocaleString()}</span>
                                ${!isCancelled ? `<button class="btn btn-sm btn-outline-danger mt-2" onclick="cancelBooking('${booking._id}')">Cancel Booking</button>` : ''}
                            </div>
                            <h4 class="text-primary mb-0">₹${booking.totalCost}</h4>
                        </div>
                    </div>
                </div>
            `;
            bookingsList.insertAdjacentHTML('beforeend', bookingHtml);
        }
    } catch (error) {
        console.error("Error loading bookings:", error);
        bookingsList.innerHTML = '<div class="alert alert-danger">Error loading bookings. Please try again later.</div>';
    }
}

window.cancelBooking = async function (bookingId) {
    if (!confirm("Are you sure you want to cancel this booking?")) return;

    try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}/cancel`, {
            method: 'PUT',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to cancel booking");

        alert("Booking cancelled successfully.");
        location.reload(); 
    } catch (error) {
        console.error("Error cancelling booking:", error);
        alert("Failed to cancel booking: " + error.message);
    }
};

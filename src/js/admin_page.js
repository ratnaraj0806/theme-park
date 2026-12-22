import { initAuthStateObserver, logout } from './auth.js';

document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            await logout();
            window.location.href = 'admin_login.html';
        });
    }

    initAuthStateObserver((user) => {
        if (user) {
            if (user.role !== 'admin' && user.email !== 'admin@themepark.com') {
                alert("Access Denied: You are not authorized to view this page.");
                window.location.href = 'profile.html';
                return;
            }
            fetchDashboardData();
        } else {
            window.location.href = 'admin_login.html';
        }
    });
});

async function fetchDashboardData() {
    const tableBody = document.getElementById('bookingsTableBody');
    const totalBookingsEl = document.getElementById('totalBookings');
    const cancelledBookingsEl = document.getElementById('cancelledBookings');
    const totalRevenueEl = document.getElementById('totalRevenue');

    try {
        const token = localStorage.getItem('token');
        const res = await fetch('http://localhost:5000/api/bookings', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to fetch bookings");
        const bookings = await res.json();

        // Calculate Stats
        const totalCount = bookings.length;
        const cancelledCount = bookings.filter(b => b.status === 'cancelled').length;
        const revenue = bookings
            .filter(b => b.status !== 'cancelled')
            .reduce((sum, b) => sum + (Number(b.totalCost) || 0), 0);

        // Update UI Stats
        if(totalBookingsEl) totalBookingsEl.textContent = totalCount;
        if(cancelledBookingsEl) cancelledBookingsEl.textContent = cancelledCount;
        if(totalRevenueEl) totalRevenueEl.textContent = `₹${revenue.toLocaleString()}`;

        // Update Table
        if (bookings.length === 0) {
            if(tableBody) tableBody.innerHTML = '<tr><td colspan="6" class="text-center py-4">No bookings found.</td></tr>';
            return;
        }

        if(tableBody) tableBody.innerHTML = '';
        bookings.forEach(booking => {
            const date = new Date(booking.timestamp).toLocaleString();
            const visitDate = new Date(booking.date).toLocaleDateString();
            const isCancelled = booking.status === 'cancelled';
            const statusBadge = isCancelled
                ? '<span class="badge bg-danger">Cancelled</span>'
                : '<span class="badge bg-success">Confirmed</span>';

            const row = `
                <tr class="${isCancelled ? 'table-secondary opacity-75' : ''}">
                    <td><small>${date}</small></td>
                    <td>
                        <div class="fw-bold">${booking.name || 'N/A'}</div>
                        <small class="text-muted">${booking.email || 'N/A'}</small>
                    </td>
                    <td>${visitDate}</td>
                    <td>${booking.adults} Ad, ${booking.children} Ch</td>
                    <td class="fw-bold">₹${booking.totalCost}</td>
                    <td>${statusBadge}</td>
                    <td>
                        ${!isCancelled ? `<button class="btn btn-sm btn-danger cancel-btn" data-id="${booking._id}">Cancel</button>` : '-'}
                    </td>
                </tr>
            `;
            if(tableBody) tableBody.insertAdjacentHTML('beforeend', row);
        });

        document.querySelectorAll('.cancel-btn').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const bookingId = e.target.getAttribute('data-id');
                if (confirm('Are you sure you want to cancel this booking?')) {
                    await cancelBooking(bookingId);
                }
            });
        });

    } catch (error) {
        console.error("Error fetching dashboard data:", error);
        if(tableBody) tableBody.innerHTML = `<tr><td colspan="6" class="text-center text-danger py-4">Error loading data: ${error.message}</td></tr>`;
    }
}

async function cancelBooking(bookingId) {
    try {
        const token = localStorage.getItem('token');
        const res = await fetch(`http://localhost:5000/api/bookings/${bookingId}/cancel`, {
            method: 'PUT',
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Failed to cancel booking");
        
        alert("Booking Cancelled Successfully");
        fetchDashboardData();
    } catch (error) {
        console.error("Error cancelling booking:", error);
        alert("Failed to cancel booking: " + error.message);
    }
}

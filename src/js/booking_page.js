import { initAuthStateObserver } from './auth.js';

let currentUser = null;

initAuthStateObserver((user) => {
    if (user) {
        currentUser = user;
        const inputs = document.querySelectorAll('input');
        if (inputs.length > 0) {
            if (!inputs[0].value) inputs[0].value = user.displayName || '';
            if (!inputs[1].value) inputs[1].value = user.email || '';
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            if (!currentUser) {
                alert("Please login to book tickets!");
                window.location.href = "login.html";
                return;
            }

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const date = document.getElementById('date').value;
            const phone = document.getElementById('phone').value;

            const adults = parseInt(document.getElementById('adults').value) || 0;
            const children = parseInt(document.getElementById('children').value) || 0;
            const expressPass = document.getElementById('expressPass').checked;
            const food = document.getElementById('preBookFood').checked;

            if (!date) {
                alert("Please select a date.");
                return;
            }

            let total = (adults * 800) + (children * 500);
            const peopleCount = adults + children;
            if (expressPass) total += (peopleCount * 400);
            if (food) total += (peopleCount * 250);

            const booking = {
                name,
                email,
                date,
                phone,
                adults,
                children,
                expressPass,
                food,
                totalCost: total
            };

            try {
                alert(`Processing Booking...\nSeding confirmation email to ${currentUser.email}...`);
                const token = localStorage.getItem('token');
                if (!token) throw new Error("Not authenticated");

                const res = await fetch('http://localhost:5000/api/bookings', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(booking)
                });
                
                if (!res.ok) {
                    const data = await res.json();
                    throw new Error(data.error || "Failed to create booking");
                }

                alert(`Booking Confirmed! Total: ₹${total}\n\nE-Ticket with QR Code has been sent to your email.`);
                window.location.href = "profile.html";
            } catch (e) {
                console.error("Error adding document: ", e);
                alert("Error processing booking: " + e.message);
            }
        });
    }
});

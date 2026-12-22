import { initAuthStateObserver, logout } from './auth.js';

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('adminLoginForm');
    const setupMessage = document.getElementById('setupMessage');
    const createAdminBtn = document.getElementById('createAdminBtn');

    initAuthStateObserver((user) => {
        if (user && (user.role === 'admin' || user.email === 'admin@themepark.com')) {
            window.location.href = 'admin.html';
        } else if (user && user.email !== 'admin@themepark.com') {
            logout();
        }
    });

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const email = document.getElementById('adminEmail').value.trim();
            const password = document.getElementById('adminPassword').value;

            if (email !== 'admin@themepark.com') {
                alert("Access Denied: Use the official Admin email.");
                return;
            }

            try {
                const res = await fetch('http://localhost:5000/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });
                const data = await res.json();
                
                if (!res.ok) {
                    throw new Error(data.error || 'Unauthorized');
                }

                if (data.user.email === 'admin@themepark.com') {
                    localStorage.setItem('token', data.token);
                    window.location.href = "admin.html";
                } else {
                    throw new Error("Unauthorized");
                }
            } catch (error) {
                console.error("Admin Login Error:", error);
                
                if (error.message.includes('Invalid credentials') || error.message.includes('User not found')) {
                    if (email === 'admin@themepark.com') {
                        setupMessage.classList.remove('d-none');
                        alert("Admin account not found.\n\nPlease click the 'Create Admin Account' button that just appeared below.");
                        return;
                    }
                }
                alert("Login Failed: " + error.message);
            }
        });
    }

    if (createAdminBtn) {
        createAdminBtn.addEventListener('click', async () => {
            try {
                const res = await fetch('http://localhost:5000/api/auth/register', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: 'admin@themepark.com', password: 'admin123', name: 'Admin User' })
                });
                const data = await res.json();

                if (!res.ok) {
                    // Check if already exists
                    if (data.error === 'User already exists') {
                        alert("Admin account already exists. Please login.");
                        return;
                    }
                    throw new Error(data.error || 'Failed to create admin');
                }
                
                localStorage.setItem('token', data.token);
                alert("Admin Account Created! Logging in...");
                window.location.href = "admin.html";
            } catch (error) {
                console.error("Creation Error:", error);
                alert("Failed to create admin: " + error.message);
            }
        });
    }
});

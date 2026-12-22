import '../css/styles.css';
import './theme.js';
import { logout, initAuthStateObserver } from './auth.js';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

console.log('Main bundle loaded');

const authNavItem = document.getElementById('auth-nav-item');

if (authNavItem) {
    initAuthStateObserver((user) => {
        if (user) {
            const avatarUrl = user.photoURL
                ? user.photoURL
                : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || 'User')}&background=random`;

            authNavItem.innerHTML = `
                <div class="dropdown">
                    <a href="#" class="d-flex align-items-center text-decoration-none dropdown-toggle" id="dropdownUser1" data-bs-toggle="dropdown" aria-expanded="false">
                        <img src="${avatarUrl}" alt="Profile" class="rounded-circle border border-2 border-primary" style="width: 40px; height: 40px; object-fit: cover;">
                    </a>
                    <ul class="dropdown-menu dropdown-menu-end text-small shadow" aria-labelledby="dropdownUser1">
                        <li><a class="dropdown-item" href="profile.html">My Profile</a></li>
                        <li><hr class="dropdown-divider"></li>
                        <li><a class="dropdown-item" href="#" id="logoutBtn">Logout</a></li>
                    </ul>
                </div>
            `;

            const logoutBtn = document.getElementById('logoutBtn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    logout();
                });
            }

        } else {
            authNavItem.innerHTML = `
                <a class="btn btn-outline-primary me-2" href="login.html">Login</a>
                <a class="btn btn-primary-custom" href="signup.html">Sign Up</a>
            `;
        }
    });
}

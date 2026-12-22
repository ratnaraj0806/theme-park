const API_URL = 'http://localhost:5000/api/auth';

export async function signUpWithEmail(email, password, name) {
    try {
        const res = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, name })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to sign up');
        localStorage.setItem('token', data.token);
        alert('Account created successfully!');
        window.location.href = 'profile.html';
        return data.user;
    } catch (error) {
        console.error("Error signing up:", error);
        alert(error.message);
        throw error;
    }
}

export async function loginWithEmail(email, password) {
    try {
        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to login');
        localStorage.setItem('token', data.token);
        alert('Logged in successfully!');
        window.location.href = 'profile.html';
        return data.user;
    } catch (error) {
        console.error("Error logging in:", error);
        alert(error.message);
        throw error;
    }
}

export async function signInWithGoogle() {
    alert('Google Sign-In is not currently supported with the custom MongoDB backend. Please use email/password.');
}

export async function logout() {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
}

export function initAuthStateObserver(updateUI) {
    const token = localStorage.getItem('token');
    if (!token) {
        console.log("User is signed out");
        if (updateUI) updateUI(null);
        return;
    }

    fetch(`${API_URL}/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => {
        if (data.user) {
            console.log("User is signed in:", data.user.email);
            if (updateUI) updateUI(data.user);
        } else {
            localStorage.removeItem('token');
            if (updateUI) updateUI(null);
        }
    })
    .catch(err => {
        console.error("Auth state error:", err);
        if (updateUI) updateUI(null);
    });
}

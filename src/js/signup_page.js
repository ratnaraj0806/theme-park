import { signUpWithEmail, signInWithGoogle } from './auth.js';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('signupName').value;
            const email = document.getElementById('signupEmail').value;
            const phone = document.getElementById('signupPhone').value;
            const password = document.getElementById('signupPassword').value;

            await signUpWithEmail(email, password, name);
        });
    }

    const googleBtn = document.getElementById('googleSignUpBtn');
    if (googleBtn) {
        googleBtn.addEventListener('click', async () => {
            await signInWithGoogle();
        });
    }
});

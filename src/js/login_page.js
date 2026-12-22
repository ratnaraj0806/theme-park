import { loginWithEmail } from './auth.js';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const inputs = e.target.querySelectorAll('input');
            const email = inputs[0].value;
            const password = inputs[1].value;

            await loginWithEmail(email, password);
        });
    }

});

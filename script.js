// Sign-up Form JavaScript

// Get form elements
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const confirmError = document.getElementById('confirmError');
const form = document.getElementById('signupForm');

// Check if passwords match
function validatePassword() {
    if (password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity('Passwords do not match');
        confirmError.textContent = '* Passwords do not match';
    } else {
        confirmPassword.setCustomValidity('');
        confirmError.textContent = '';
    }
}

// Check password match on input
password.addEventListener('input', validatePassword);
confirmPassword.addEventListener('input', validatePassword);

// Prevent form submission if invalid
form.addEventListener('submit', (e) => {
    if (!form.checkValidity()) {
        e.preventDefault();

        // Show validation messages
        const inputs = form.querySelectorAll('input');
        inputs.forEach(input => {
            if (!input.validity.valid) {
                input.reportValidity();
            }
        });
    }
});

console.log('Sign-up form loaded!');

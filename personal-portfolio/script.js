const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');

// Form Validation Logic
form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    
    let isValid = true;

    // Name Validation
    if (nameInput.value.trim() === '') {
        showError(nameInput, 'Name is required');
        isValid = false;
    } else {
        showSuccess(nameInput);
    }

    // Email Validation (using your Regex)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
        showError(emailInput, 'Enter a valid email address');
        isValid = false;
    } else {
        showSuccess(emailInput);
    }

    if (isValid) {
        alert('Hello! You successfully added interactivity to your page.');
        alert('Form submitted successfully!');
        form.reset();
        // Reset border colors
        nameInput.style.borderColor = '#ddd';
        emailInput.style.borderColor = '#ddd';
    }
});

function showError(input, message) {
    const formGroup = input.parentElement;
    const errorDisplay = formGroup.querySelector('.error-msg');
    errorDisplay.innerText = message;
    errorDisplay.style.display = 'block';
    input.style.borderColor = '#dc3545';
}

function showSuccess(input) {
    const formGroup = input.parentElement;
    const errorDisplay = formGroup.querySelector('.error-msg');
    errorDisplay.style.display = 'none';
    input.style.borderColor = '#28a745';
}
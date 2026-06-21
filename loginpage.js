document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    // Simple validation (for demo purposes)
    if (password === "") {
        errorMessage.textContent = "Password cannot be empty.";
        errorMessage.style.display = 'block';
        return;
    }

    // Simulate login logic
    if (email === 'user@example.com') {
        // Redirect to user portal
        window.location.href = 'user-portal.html';
    } else if (email === 'admin@example.com') {
        // Redirect to admin portal
        window.location.href = 'admin-portal.html';
    } else {
        errorMessage.textContent = "Invalid email or password.";
        errorMessage.style.display = 'block';
    }
});
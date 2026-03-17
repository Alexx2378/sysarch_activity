// script.js
document.addEventListener("DOMContentLoaded", function() {

    // ------------------------------
    // LOGIN FORM SUBMISSION (login.html)
    // ------------------------------
    const loginForm = document.getElementById("loginForm");

    if (loginForm) { // Only runs on login.html
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault(); // Prevent page reload

            // Get the input values
            const idNumber = loginForm.querySelector('input[type="text"]').value.trim();
            const password = loginForm.querySelector('input[type="password"]').value.trim();

            // Simple static validation (replace with real backend later)
            if (idNumber === "2026-001" && password === "password123") {
                alert("Login successful! Redirecting to dashboard...");
                window.location.href = "dashboard.html"; // Redirect
            } else {
                alert("Invalid ID Number or Password!");
            }
        });
    }

    // ------------------------------
    // REGISTER FORM SUBMISSION (register.html)
    // ------------------------------
    const registerForm = document.getElementById("registerForm");

    if (registerForm) { // Only runs on register.html
        registerForm.addEventListener("submit", function(e) {
            // Get password values
            const password = registerForm.querySelector('input[name="password"]').value.trim();
            const confirmPassword = registerForm.querySelector('input[name="confirmPassword"]').value.trim();

            // Check if passwords match
            if (password !== confirmPassword) {
                e.preventDefault();
                alert("Passwords do not match!");
                return false;
            }

            // Optionally: success message or redirect to login
            e.preventDefault(); // Prevent default for demonstration
            alert("Registration successful! Redirecting to login page...");
            window.location.href = "login.html";
        });
    }

});
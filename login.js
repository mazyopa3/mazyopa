document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // --- Basic Validation (Frontend only) ---
        if (!email || !password) {
            alert('Please enter both email and password.');
            return;
        }

        // --- Mock Login Logic ---
        console.log('Attempting login with:', { email, password });

        if (email === 'buyer@example.com' && password === 'password123') {
            alert('Login successful! Redirecting to dashboard...');
            // In a real application, you'd redirect to the user's dashboard
            window.location.href = 'index.html'; // Redirect to home for this demo
        } else if (email === 'farmer@example.com' && password === 'password123') {
             alert('Farmer login successful! Redirecting to farmer dashboard...');
            // In a real application, you'd redirect to the farmer's dashboard
            window.location.href = 'index.html'; // Redirect to home for this demo
        }
        else {
            alert('Login failed. Please check your credentials.');
        }

        // In a real application, you would send this data to your backend API:
        //*
        fetch('/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert('Login successful!');
                // Store token (e.g., localStorage) and redirect
                localStorage.setItem('authToken', data.token);
                window.location.href = 'dashboard.html';
            } else {
                alert(data.message || 'Login failed.');
            }
        })
        .catch(error => {
            console.error('Error during login:', error);
            alert('An error occurred. Please try again.');
        });
        
    });
});



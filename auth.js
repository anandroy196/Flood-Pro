// ===== AUTHENTICATION MANAGEMENT =====

// Check if user is logged in
function checkAuthentication() {
    const user = JSON.parse(localStorage.getItem('loginUser'));
    if (!user && !window.location.pathname.includes('login.html')) {
        window.location.href = 'login.html';
    }
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Validation
    if (!email || !password) {
        showToast('Please fill all fields', 'error');
        return;
    }

    if (email.length < 5) {
        showToast('Invalid email address', 'error');
        return;
    }

    // Simulate API call - In real app, this would verify against database
    const storedUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
    const user = storedUsers.find(u => u.email === email && u.password === password);

    if (user) {
        // Store login info
        const loginData = {
            id: user.id,
            name: user.name,
            email: user.email,
            loginTime: new Date().getTime(),
            rememberMe: rememberMe
        };

        localStorage.setItem('loginUser', JSON.stringify(loginData));
        showToast(`Welcome back, ${user.name}!`, 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } else {
        showToast('Invalid email or password', 'error');
    }
}

// Handle Signup
function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirm').value;

    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showToast('Please fill all fields', 'error');
        return;
    }

    if (name.length < 2) {
        showToast('Name must be at least 2 characters', 'error');
        return;
    }

    if (!email.includes('@')) {
        showToast('Invalid email address', 'error');
        return;
    }

    if (password.length < 8) {
        showToast('Password must be at least 8 characters', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }

    // Check if user already exists
    const existingUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
    if (existingUsers.find(u => u.email === email)) {
        showToast('Email already registered', 'error');
        return;
    }

    // Create new user
    const newUser = {
        id: 'user_' + Date.now(),
        name: name,
        email: email,
        password: password, // In real app, NEVER store plain passwords!
        createdAt: new Date().getTime(),
        profile: {
            phone: '',
            location: '',
            bio: ''
        },
        settings: {
            notifications: {
                criticalAlerts: true,
                nearbyAlerts: true,
                weatherAlerts: true,
                communityAlerts: true
            },
            theme: 'light',
            alertRadius: 5
        }
    };

    existingUsers.push(newUser);
    localStorage.setItem('floodAppUsers', JSON.stringify(existingUsers));

    // Auto-login
    const loginData = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        loginTime: new Date().getTime(),
        rememberMe: false
    };

    localStorage.setItem('loginUser', JSON.stringify(loginData));
    showToast(`Account created successfully, ${name}!`, 'success');

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Handle Forgot Password
function handleForgotPassword(event) {
    event.preventDefault();
    const email = document.getElementById('resetEmail').value;

    if (!email) {
        showToast('Please enter your email', 'error');
        return;
    }

    const users = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
    const user = users.find(u => u.email === email);

    if (!user) {
        showToast('Email not found', 'error');
        return;
    }

    // Simulate sending reset email
    showToast('Password reset link sent to your email!', 'success');
    setTimeout(() => {
        switchToLogin(new Event('click'));
    }, 2000);
}

// Toggle password visibility
function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
    } else {
        input.type = 'password';
    }
}

// Switch to signup form
function switchToSignup(event) {
    event.preventDefault();
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.remove('hidden');
    document.getElementById('forgotPasswordForm').classList.add('hidden');
}

// Switch to login form
function switchToLogin(event) {
    event.preventDefault();
    document.getElementById('loginForm').classList.remove('hidden');
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('forgotPasswordForm').classList.add('hidden');
}

// Show forgot password form
function showForgotPassword(event) {
    event.preventDefault();
    document.getElementById('loginForm').classList.add('hidden');
    document.getElementById('signupForm').classList.add('hidden');
    document.getElementById('forgotPasswordForm').classList.remove('hidden');
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('loginUser');
        window.location.href = 'login.html';
    }
}

// Social login functions
function loginWithGoogle() {
    showToast('Google login redirecting...', 'info');
    // In real app, integrate Google auth API
    setTimeout(() => {
        const mockUser = {
            id: 'user_' + Date.now(),
            name: 'Google User',
            email: 'user@gmail.com',
            loginTime: new Date().getTime()
        };
        localStorage.setItem('loginUser', JSON.stringify(mockUser));
        window.location.href = 'index.html';
    }, 1500);
}

function loginWithGithub() {
    showToast('GitHub login redirecting...', 'info');
    // In real app, integrate GitHub OAuth
    setTimeout(() => {
        const mockUser = {
            id: 'user_' + Date.now(),
            name: 'GitHub User',
            email: 'user@github.com',
            loginTime: new Date().getTime()
        };
        localStorage.setItem('loginUser', JSON.stringify(mockUser));
        window.location.href = 'index.html';
    }, 1500);
}

// Load user data on page load
function loadUserData() {
    const user = JSON.parse(localStorage.getItem('loginUser'));
    if (user) {
        // Get full user data
        const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
        const fullUser = allUsers.find(u => u.id === user.id);

        if (fullUser) {
            // Update UI with user data
            const initial = fullUser.name.charAt(0).toUpperCase();
            const userAvatars = document.querySelectorAll('[id*="Avatar"], [id*="avatar"]');
            userAvatars.forEach(avatar => {
                avatar.textContent = initial;
            });

            const userNameElements = document.querySelectorAll('[id*="Name"], [id*="userName"]');
            userNameElements.forEach(el => {
                if (el.id === 'userName' || el.id === 'profileName') {
                    el.textContent = fullUser.name;
                    if (el.id === 'profileName' && el.value === '') {
                        el.value = fullUser.name;
                    }
                }
            });

            const userEmailElements = document.querySelectorAll('[id*="Email"], [id*="userEmail"]');
            userEmailElements.forEach(el => {
                if (el.id === 'userEmail' || el.id === 'profileEmail') {
                    el.textContent = fullUser.email;
                    if (el.id === 'profileEmail' && el.value === '') {
                        el.value = fullUser.email;
                    }
                }
            });

            // Load profile data
            if (fullUser.profile) {
                const phoneInput = document.getElementById('profilePhone');
                const locationInput = document.getElementById('profileLocation');
                const bioInput = document.getElementById('profileBio');

                if (phoneInput) phoneInput.value = fullUser.profile.phone || '';
                if (locationInput) locationInput.value = fullUser.profile.location || '';
                if (bioInput) bioInput.value = fullUser.profile.bio || '';
            }
        }
    }
}

// Show toast notification
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast active ${type}`;

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Initialize auth system
document.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();
    loadUserData();
});

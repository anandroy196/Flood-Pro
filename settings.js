// ===== SETTINGS PAGE FUNCTIONALITY =====

// Switch between settings sections
function switchSettings(section) {
    // Hide all sections
    const sections = document.querySelectorAll('.settings-section');
    sections.forEach(s => s.classList.remove('active'));

    // Remove active class from menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => item.classList.remove('active'));

    // Show selected section
    const selectedSection = document.getElementById(section);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Add active class to menu item
    event.target.closest('.menu-item').classList.add('active');
}

// ===== PROFILE SETTINGS =====
function updateProfile(event) {
    event.preventDefault();

    const name = document.getElementById('profileName').value;
    const email = document.getElementById('profileEmail').value;
    const phone = document.getElementById('profilePhone').value;
    const location = document.getElementById('profileLocation').value;
    const bio = document.getElementById('profileBio').value;

    if (!name || !email) {
        showToast('Name and email are required', 'error');
        return;
    }

    // Get current user
    const user = JSON.parse(localStorage.getItem('loginUser'));
    const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
    const userIndex = allUsers.findIndex(u => u.id === user.id);

    if (userIndex !== -1) {
        allUsers[userIndex].name = name;
        allUsers[userIndex].email = email;
        allUsers[userIndex].profile = {
            phone: phone,
            location: location,
            bio: bio
        };

        localStorage.setItem('floodAppUsers', JSON.stringify(allUsers));
        
        // Update login user
        user.name = name;
        user.email = email;
        localStorage.setItem('loginUser', JSON.stringify(user));

        showToast('Profile updated successfully!', 'success');
    }
}

function uploadAvatar() {
    // Create input element
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const avatar = document.getElementById('profileAvatar');
                if (avatar) {
                    avatar.style.backgroundImage = `url(${event.target.result})`;
                    avatar.style.backgroundSize = 'cover';
                    avatar.style.backgroundPosition = 'center';
                    avatar.textContent = '';
                    
                    showToast('Avatar updated successfully!', 'success');
                }
            };
            reader.readAsDataURL(file);
        }
    };
    input.click();
}

// ===== SECURITY SETTINGS =====
function changePassword(event) {
    event.preventDefault();

    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (!currentPassword || !newPassword || !confirmPassword) {
        showToast('Please fill all fields', 'error');
        return;
    }

    if (newPassword.length < 8) {
        showToast('New password must be at least 8 characters', 'error');
        return;
    }

    if (newPassword !== confirmPassword) {
        showToast('Passwords do not match', 'error');
        return;
    }

    // Get current user
    const user = JSON.parse(localStorage.getItem('loginUser'));
    const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
    const userIndex = allUsers.findIndex(u => u.id === user.id);

    if (userIndex !== -1) {
        const userData = allUsers[userIndex];
        
        // Verify current password (in real app, this should be done on server)
        if (userData.password !== currentPassword) {
            showToast('Current password is incorrect', 'error');
            return;
        }

        // Update password
        userData.password = newPassword;
        localStorage.setItem('floodAppUsers', JSON.stringify(allUsers));

        // Clear form
        document.getElementById('currentPassword').value = '';
        document.getElementById('newPassword').value = '';
        document.getElementById('confirmPassword').value = '';

        showToast('Password changed successfully!', 'success');
    }
}

function toggle2FA() {
    const enabled = document.getElementById('twoFactorToggle').checked;
    if (enabled) {
        showToast('Two-Factor Authentication enabled', 'success');
    } else {
        showToast('Two-Factor Authentication disabled', 'info');
    }
}

function logoutDevice() {
    if (confirm('Sign out this device?')) {
        showToast('Device signed out', 'info');
    }
}

// ===== NOTIFICATION SETTINGS =====
function saveNotifications() {
    const settings = {
        criticalAlerts: document.getElementById('criticalAlerts').checked,
        nearbyAlerts: document.getElementById('nearbyAlerts').checked,
        weatherAlerts: document.getElementById('weatherAlerts').checked,
        communityAlerts: document.getElementById('communityAlerts').checked,
        pushNotif: document.getElementById('pushNotif').checked,
        emailNotif: document.getElementById('emailNotif').checked,
        smsNotif: document.getElementById('smsNotif').checked
    };

    // Get current user
    const user = JSON.parse(localStorage.getItem('loginUser'));
    const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
    const userIndex = allUsers.findIndex(u => u.id === user.id);

    if (userIndex !== -1) {
        allUsers[userIndex].settings.notifications = settings;
        localStorage.setItem('floodAppUsers', JSON.stringify(allUsers));
        showToast('Notification settings saved', 'success');
    }
}

// ===== APPEARANCE SETTINGS =====
function setTheme(theme) {
    // Update UI
    document.getElementById('themeLight').classList.remove('active');
    document.getElementById('themeDark').classList.remove('active');
    document.getElementById('themeAuto').classList.remove('active');

    document.getElementById('theme' + theme.charAt(0).toUpperCase() + theme.slice(1)).classList.add('active');

    // Apply theme
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else if (theme === 'light') {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else if (theme === 'auto') {
        // Check system preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        localStorage.setItem('theme', 'auto');
    }

    showToast(`Theme changed to ${theme}`, 'success');
}

function changeMapStyle() {
    const style = document.getElementById('mapStyle').value;
    // In real app, this would change the map style
    showToast(`Map style changed to ${style}`, 'info');
}

function changeFontSize() {
    const size = document.getElementById('fontSize').value;
    document.documentElement.style.fontSize = size + 'px';
    document.getElementById('fontSizeDisplay').textContent = size + 'px';
    showToast(`Font size changed to ${size}px`, 'success');
}

// ===== LOCATION SETTINGS =====
function toggleTracking() {
    const enabled = document.getElementById('allowTracking').checked;
    if (enabled) {
        showToast('Location tracking enabled', 'success');
    } else {
        showToast('Location tracking disabled', 'info');
    }
}

function togglePrecision() {
    const enabled = document.getElementById('highPrecision').checked;
    if (enabled) {
        showToast('High precision enabled', 'success');
    } else {
        showToast('High precision disabled', 'info');
    }
}

function updateRadius() {
    const radius = document.getElementById('alertRadius').value;
    document.getElementById('radiusDisplay').textContent = radius;
    showToast(`Alert radius set to ${radius} km`, 'success');

    // Save to user settings
    const user = JSON.parse(localStorage.getItem('loginUser'));
    const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
    const userIndex = allUsers.findIndex(u => u.id === user.id);

    if (userIndex !== -1) {
        allUsers[userIndex].settings.alertRadius = parseInt(radius);
        localStorage.setItem('floodAppUsers', JSON.stringify(allUsers));
    }
}

function addSafeLocation() {
    const locationName = prompt('Enter safe location name:');
    if (locationName) {
        const user = JSON.parse(localStorage.getItem('loginUser'));
        const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
        const userIndex = allUsers.findIndex(u => u.id === user.id);

        if (userIndex !== -1) {
            if (!allUsers[userIndex].safeLocations) {
                allUsers[userIndex].safeLocations = [];
            }

            allUsers[userIndex].safeLocations.push({
                id: Date.now(),
                name: locationName,
                createdAt: new Date().toLocaleString()
            });

            localStorage.setItem('floodAppUsers', JSON.stringify(allUsers));
            displaySafeLocations();
            showToast('Safe location added', 'success');
        }
    }
}

function displaySafeLocations() {
    const user = JSON.parse(localStorage.getItem('loginUser'));
    const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
    const userData = allUsers.find(u => u.id === user.id);
    const safeLocationsList = document.getElementById('safeLocationsList');

    if (!safeLocationsList) return;

    const locations = userData?.safeLocations || [];
    
    if (locations.length === 0) {
        safeLocationsList.innerHTML = '<p style="color: var(--text-secondary); font-size: 13px;">No safe locations added</p>';
        return;
    }

    safeLocationsList.innerHTML = locations.map(location => `
        <div class="safe-location-item">
            <div>
                <h4>${location.name}</h4>
                <p>Added: ${location.createdAt}</p>
            </div>
            <button class="remove-location-btn" onclick="removeSafeLocation(${location.id})">Remove</button>
        </div>
    `).join('');
}

function removeSafeLocation(id) {
    const user = JSON.parse(localStorage.getItem('loginUser'));
    const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
    const userIndex = allUsers.findIndex(u => u.id === user.id);

    if (userIndex !== -1 && allUsers[userIndex].safeLocations) {
        allUsers[userIndex].safeLocations = allUsers[userIndex].safeLocations.filter(loc => loc.id !== id);
        localStorage.setItem('floodAppUsers', JSON.stringify(allUsers));
        displaySafeLocations();
        showToast('Safe location removed', 'success');
    }
}

// ===== PRIVACY SETTINGS =====
function savePrivacy() {
    const isPublic = document.getElementById('publicProfile').checked;
    const user = JSON.parse(localStorage.getItem('loginUser'));
    const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
    const userIndex = allUsers.findIndex(u => u.id === user.id);

    if (userIndex !== -1) {
        allUsers[userIndex].publicProfile = isPublic;
        localStorage.setItem('floodAppUsers', JSON.stringify(allUsers));
        showToast(isPublic ? 'Profile made public' : 'Profile made private', 'success');
    }
}

function downloadData() {
    const user = JSON.parse(localStorage.getItem('loginUser'));
    const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
    const userData = allUsers.find(u => u.id === user.id);

    if (userData) {
        // Remove password from export
        const exportData = { ...userData };
        delete exportData.password;

        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `flood-detection-user-data-${new Date().getTime()}.json`;
        link.click();

        showToast('Your data has been downloaded', 'success');
    }
}

function deleteAccount() {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
        if (confirm('This will permanently delete all your data. Are you 100% sure?')) {
            const user = JSON.parse(localStorage.getItem('loginUser'));
            const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
            
            // Remove user from database
            const filteredUsers = allUsers.filter(u => u.id !== user.id);
            localStorage.setItem('floodAppUsers', JSON.stringify(filteredUsers));
            
            // Logout
            localStorage.removeItem('loginUser');
            
            showToast('Account deleted successfully', 'success');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        }
    }
}

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast active ${type}`;

    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// ===== PAGE INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Load user data
    const user = JSON.parse(localStorage.getItem('loginUser'));
    if (user) {
        const initial = user.name.charAt(0).toUpperCase();
        const avatar = document.getElementById('profileAvatar');
        const profileName = document.getElementById('profileName');
        const profileEmail = document.getElementById('profileEmail');

        if (avatar) {
            const avatarLarge = avatar.querySelector('.avatar-large');
            if (avatarLarge) avatarLarge.textContent = initial;
        }

        if (profileName) profileName.value = user.name;
        if (profileEmail) profileEmail.value = user.email;

        // Load full user data
        const allUsers = JSON.parse(localStorage.getItem('floodAppUsers') || '[]');
        const fullUser = allUsers.find(u => u.id === user.id);

        if (fullUser) {
            if (fullUser.profile) {
                const phoneInput = document.getElementById('profilePhone');
                const locationInput = document.getElementById('profileLocation');
                const bioInput = document.getElementById('profileBio');

                if (phoneInput) phoneInput.value = fullUser.profile.phone || '';
                if (locationInput) locationInput.value = fullUser.profile.location || '';
                if (bioInput) bioInput.value = fullUser.profile.bio || '';
            }

            // Load settings
            if (fullUser.settings) {
                const settings = fullUser.settings;
                
                // Load notifications
                if (settings.notifications) {
                    document.getElementById('criticalAlerts').checked = settings.notifications.criticalAlerts ?? true;
                    document.getElementById('nearbyAlerts').checked = settings.notifications.nearbyAlerts ?? true;
                    document.getElementById('weatherAlerts').checked = settings.notifications.weatherAlerts ?? true;
                    document.getElementById('communityAlerts').checked = settings.notifications.communityAlerts ?? true;
                    document.getElementById('pushNotif').checked = settings.notifications.pushNotif ?? true;
                    document.getElementById('emailNotif').checked = settings.notifications.emailNotif ?? true;
                    document.getElementById('smsNotif').checked = settings.notifications.smsNotif ?? false;
                }

                // Load other settings
                const alertRadius = settings.alertRadius || 5;
                document.getElementById('alertRadius').value = alertRadius;
                document.getElementById('radiusDisplay').textContent = alertRadius;
            }

            // Display safe locations
            displaySafeLocations();
        }
    }

    // Load theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.getElementById('theme' + savedTheme.charAt(0).toUpperCase() + savedTheme.slice(1)).classList.add('active');
});

// Back button functionality
function goBack() {
    window.history.back();
}

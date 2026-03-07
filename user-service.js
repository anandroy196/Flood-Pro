// user-service.js - Centralized user management

const UserService = {
    // Storage keys
    KEYS: {
        CURRENT_USER: 'currentUser',
        ALL_USERS: 'floodUsers',
        USER_PREFS: 'userPreferences',
        THEME: 'theme'
    },

    // Get current user
    getCurrentUser() {
        try {
            return JSON.parse(localStorage.getItem(this.KEYS.CURRENT_USER)) || null;
        } catch (e) {
            console.error('Error getting current user:', e);
            return null;
        }
    },

    // Set current user
    setCurrentUser(user) {
        try {
            localStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(user));
            return true;
        } catch (e) {
            console.error('Error setting current user:', e);
            return false;
        }
    },

    // Get all users
    getAllUsers() {
        try {
            return JSON.parse(localStorage.getItem(this.KEYS.ALL_USERS)) || [];
        } catch (e) {
            console.error('Error getting all users:', e);
            return [];
        }
    },

    // Update user profile
    updateUserProfile(userId, profileData) {
        const users = this.getAllUsers();
        const index = users.findIndex(u => u.id === userId);
        
        if (index !== -1) {
            users[index] = { ...users[index], ...profileData };
            localStorage.setItem(this.KEYS.ALL_USERS, JSON.stringify(users));
            
            // Update current user if it's the same user
            const currentUser = this.getCurrentUser();
            if (currentUser && currentUser.id === userId) {
                this.setCurrentUser({ ...currentUser, ...profileData });
            }
            return true;
        }
        return false;
    },

    // Get user preferences
    getUserPreferences(userId) {
        const prefsKey = `${this.KEYS.USER_PREFS}_${userId}`;
        try {
            return JSON.parse(localStorage.getItem(prefsKey)) || {
                emailNotifs: true,
                pushNotifs: true,
                locationServices: true,
                lowAlerts: true,
                mediumAlerts: true,
                highAlerts: true
            };
        } catch (e) {
            return this.getDefaultPreferences();
        }
    },

    // Save user preferences
    saveUserPreferences(userId, preferences) {
        const prefsKey = `${this.KEYS.USER_PREFS}_${userId}`;
        try {
            localStorage.setItem(prefsKey, JSON.stringify(preferences));
            return true;
        } catch (e) {
            console.error('Error saving preferences:', e);
            return false;
        }
    },

    // Default preferences
    getDefaultPreferences() {
        return {
            emailNotifs: true,
            pushNotifs: true,
            locationServices: true,
            lowAlerts: true,
            mediumAlerts: true,
            highAlerts: true
        };
    },

    // Clear user session
    logout() {
        localStorage.removeItem(this.KEYS.CURRENT_USER);
        window.location.href = 'login.html';
    }
};

// Make it globally available
window.UserService = UserService;
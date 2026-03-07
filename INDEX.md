# 📚 Flood Detection Pro - Project File Directory

Welcome to Flood Detection Pro! This document explains every file in the project and what it does.

---

## 🎯 START HERE

### 1. **QUICK_SETUP.md** ⭐ READ THIS FIRST!
- **What it is**: Quick 5-minute setup guide
- **Why use it**: Get the app running immediately
- **Contains**: 
  - Essential setup steps
  - Google Maps API setup
  - How to start the application
  - Quick troubleshooting

### 2. **GETTING_STARTED.html** (Optional)
- **What it is**: Visual getting started guide
- **How to open**: Double-click the file
- **Contains**:
  - Beautiful visual guide
  - Feature overview
  - Login instructions
  - Button to access the app

---

## 🌐 APPLICATION FILES

### 3. **login.html** - Authentication Page
- **Purpose**: User login and registration
- **Features**:
  - Login form for existing users
  - Sign-up form for new users
  - Password reset functionality
  - Social login options (mock)
  - Beautiful gradient design
- **How to access**: Open this file to start
- **Required files**: auth.js, style.css

### 4. **index.html** - Main Application
- **Purpose**: Main flood detection dashboard with map
- **Features**:
  - Interactive Google Maps
  - Real-time flood tracking
  - Weather widget
  - Time and date display
  - Alert system
  - Search functionality
  - Flood reporting
  - Navigation buttons
- **How to access**: Opens after successful login
- **Required files**: script.js, auth.js, style.css
- **Important**: Must add Google Maps API key here!

### 5. **settings.html** - Settings Page
- **Purpose**: User preferences and account management
- **Features**:
  - Profile customization
  - Security settings
  - Notification preferences
  - Appearance (theme, fonts)
  - Location settings
  - Privacy controls
  - Account deletion
- **How to access**: Click gear icon in main app
- **Required files**: settings.js, auth.js, style.css

---

## 🎨 STYLING FILES

### 6. **style.css** - Main Stylesheet
- **Purpose**: All visual styling for the entire application
- **Contains**:
  - Color variables (--primary-color, --secondary-color, etc.)
  - Layout and positioning
  - Responsive design (mobile, tablet, desktop)
  - Animations and transitions
  - Theme support (light/dark mode)
  - All component styles
- **Size**: ~1200 lines
- **Used by**: All HTML files
- **Customizable**: Colors, fonts, sizes

---

## 💻 JAVASCRIPT FILES

### 7. **auth.js** - Authentication Logic
- **Purpose**: Handle user login, signup, and session management
- **Functions**:
  - `checkAuthentication()` - Verify if user is logged in
  - `handleLogin()` - Process login form
  - `handleSignup()` - Create new user account
  - `handleForgotPassword()` - Password reset
  - `logout()` - Sign out user
  - `loadUserData()` - Load user info from storage
  - `showToast()` - Display notifications
- **Size**: ~300 lines
- **Data stored in**: Browser LocalStorage
- **Security**: Demo-level (enhance for production)

### 8. **script.js** - Main Application Logic
- **Purpose**: Map functionality, flood tracking, and core features
- **Functions**:
  - `initMap()` - Initialize Google Maps
  - `addUserMarker()` - Show user location
  - `displayFloodMarkers()` - Show flood locations
  - `showFlooder()` - Display flood details
  - `getDirections()` - Calculate routes
  - `getWeather()` - Fetch weather data
  - `updateTime()` - Update clock display
  - `reportFlood()` - Submit flood reports
  - `toggleAlert()` - Show/hide alerts
  - `handleSearch()` - Search locations
- **Size**: ~700 lines
- **Uses**: Google Maps API, LocalStorage
- **Mock data**: Array of sample floods and shelters

### 9. **settings.js** - Settings Page Logic
- **Purpose**: Handle all settings and preferences changes
- **Functions**:
  - `switchSettings()` - Switch between setting sections
  - `updateProfile()` - Save profile changes
  - `changePassword()` - Update password
  - `setTheme()` - Change application theme
  - `changeMapStyle()` - Switch map styles
  - `saveNotifications()` - Save alert preferences
  - `toggleTracking()` - Enable/disable location
  - `addSafeLocation()` - Add safe zone
  - `downloadData()` - Export user data
  - `deleteAccount()` - Remove user account
- **Size**: ~500 lines
- **Data saved to**: Browser LocalStorage

---

## 📖 DOCUMENTATION FILES

### 10. **README.md** - Complete Documentation
- **Purpose**: Full project documentation
- **Contains**:
  - Project overview
  - Features explanation
  - Installation instructions
  - How to use guide
  - Configuration details
  - API references
  - Troubleshooting section
  - Browser compatibility
  - Future improvements
  - Security notes
- **Length**: ~600 lines
- **When to read**: When you need detailed information

### 11. **SETUP_GUIDE.md** - Advanced Setup Guide
- **Purpose**: Detailed setup and feature explanation
- **Contains**:
  - System requirements
  - Step-by-step installation
  - Feature detailed explanations
  - Google Maps API configuration
  - OpenWeather API integration
  - User guide with examples
  - Advanced customization
  - Production deployment checklist
- **Length**: ~800 lines
- **Target audience**: Developers

### 12. **QUICK_SETUP.md** - Quick Start Guide ⭐
- **Purpose**: Fastest way to get started
- **Contains**:
  - 5-minute essential steps
  - Google API key setup
  - Application startup
  - Login instructions
  - Quick troubleshooting
  - Feature checklist
- **Length**: ~150 lines
- **Time to complete**: 5-10 minutes

---

## 🗂️ COMPLETE PROJECT STRUCTURE

```
flood pro/
│
├─ STARTUP FILES (Open these first)
│  ├─ QUICK_SETUP.md              ← Read this first! (5 min)
│  ├─ GETTING_STARTED.html        ← Visual guide (optional)
│  └─ login.html                  ← Start the app here
│
├─ APPLICATION PAGES
│  ├─ index.html                  ← Main application (after login)
│  └─ settings.html               ← Settings page
│
├─ STYLING
│  └─ style.css                   ← All visual styling
│
├─ FUNCTIONALITY (JavaScript)
│  ├─ auth.js                     ← Login/logout logic
│  ├─ script.js                   ← Maps & main features
│  └─ settings.js                 ← Settings page logic
│
└─ DOCUMENTATION
   ├─ README.md                   ← Full documentation
   ├─ SETUP_GUIDE.md              ← Advanced setup
   ├─ QUICK_SETUP.md              ← Quick start (this file!)
   └─ INDEX.md                    ← File directory (this file!)
```

---

## 📋 FILE USAGE GUIDE

### To Use the Application:

1. **First time?** 
   - Read: QUICK_SETUP.md
   - Open: GETTING_STARTED.html
   - Start: login.html

2. **Need detailed info?**
   - Read: README.md
   - Read: SETUP_GUIDE.md

3. **Want to customize?**
   - Edit: style.css (for colors/fonts)
   - Edit: script.js (for features)
   - Edit: settings.js (for settings)

4. **Need troubleshooting?**
   - Check: QUICK_SETUP.md → Troubleshooting
   - Check: README.md → Troubleshooting
   - Check: Browser console (F12)

---

## 🔧 FILE DEPENDENCIES

```
login.html
    ↓ requires
├─ style.css
└─ auth.js

index.html (Main App)
    ↓ requires
├─ style.css
├─ auth.js
└─ script.js
    ↓ uses
    ├─ Google Maps API
    └─ LocalStorage

settings.html
    ↓ requires
├─ style.css
├─ auth.js
└─ settings.js
    ↓ uses
    └─ LocalStorage
```

---

## 💾 DATA STORAGE

All files use **Browser LocalStorage** for data:

```javascript
// User login session
localStorage.getItem('loginUser')

// All user accounts
localStorage.getItem('floodAppUsers')

// Flood alerts history
localStorage.getItem('floodAlerts')
```

---

## 🔄 How Files Work Together

1. **User opens login.html**
   - auth.js loads and checks if already logged in
   - style.css applies styling
   - User enters credentials

2. **User logs in successfully**
   - auth.js verifies credentials from LocalStorage
   - Session saved to LocalStorage
   - Redirects to index.html

3. **index.html loads**
   - auth.js checks session validity
   - script.js initializes Google Maps
   - Loads user data from LocalStorage
   - weather and time start updating
   - UI renders with style.css

4. **User clicks Settings gear icon**
   - settings.html loads
   - auth.js verifies session
   - settings.js loads user preferences
   - style.css applies styling
   - All settings changes save to LocalStorage

5. **User logs out**
   - auth.js clears session from LocalStorage
   - Redirects back to login.html

---

## 📝 File Modification Guide

### To Change Colors:
- Edit: style.css
- Lines: 16-22 (in :root section)
- Variables: --primary-color, --secondary-color, etc.

### To Add More Floods:
- Edit: script.js
- Lines: 30-42 (mockFloodData array)
- Add new entries with lat, lng, name, etc.

### To Change Default Location:
- Edit: script.js
- Lines: 95-97 (defaultLocation)
- Update lat and lng values

### To Add Shelters:
- Edit: script.js
- Lines: 44-50 (shelterLocations array)
- Add new shelter entries

### To Customize Settings Options:
- Edit: settings.html (add new fields)
- Edit: settings.js (add save functionality)
- Edit: style.css (style the new elements)

---

## 🚀 Quick Reference

| Need | File | Line | Action |
|------|------|------|--------|
| Add API Key | index.html | ~13 | Replace YOUR_KEY |
| Change Colors | style.css | 16-22 | Edit --variables |
| Add Floods | script.js | 30-42 | Add to array |
| Add Settings | settings.html | Any | Add HTML form |
| Fix Login | auth.js | Check | Review functions |
| Update Map Style | script.js | 400+ | Edit getMapStyle() |

---

## ✅ Checklist Before Using

- [ ] Read QUICK_SETUP.md
- [ ] Got Google Maps API key
- [ ] Added API key to index.html
- [ ] Downloaded all files
- [ ] Files are in same folder
- [ ] Can double-click login.html
- [ ] Browser allows location access
- [ ] Can see the map with login

---

## 📞 File-Specific Help

**For problems with:**
- **Login issues** → Check auth.js and README.md troubleshooting
- **Map not showing** → Check index.html API key and script.js
- **Alerts not working** → Check script.js and settings.js
- **Settings not saving** → Check settings.js and browser LocalStorage
- **Styling looks wrong** → Check style.css and browser zoom level

---

## 🎓 Learning Resources

1. **Understand the app**: Read README.md
2. **Set it up**: Read QUICK_SETUP.md
3. **Learn details**: Read SETUP_GUIDE.md
4. **Customize code**: Look at script.js comments
5. **Modify styles**: Edit style.css variables

---

## 📊 Files Summary

| File | Type | Size (approx) | Purpose |
|------|------|---------------|---------|
| login.html | HTML | 3 KB | Authentication |
| index.html | HTML | 4 KB | Main app |
| settings.html | HTML | 5 KB | Settings |
| style.css | CSS | 20 KB | Styling |
| script.js | JS | 15 KB | Maps & features |
| auth.js | JS | 8 KB | Authentication |
| settings.js | JS | 10 KB | Settings logic |
| README.md | Docs | 15 KB | Full docs |
| SETUP_GUIDE.md | Docs | 20 KB | Advanced docs |
| QUICK_SETUP.md | Docs | 3 KB | Quick start |

---

**Total Project**: ~100 KB of code and documentation
**Ready to use**: Yes! Follow QUICK_SETUP.md

---

## 🎯 Suggested Reading Order

1. ⭐ **QUICK_SETUP.md** (5 min) - Get running
2. **GETTING_STARTED.html** (3 min) - Visual guide  
3. **README.md** (20 min) - Full overview
4. **SETUP_GUIDE.md** (15 min) - Advanced details
5. **Source code** (30 min) - Read the comments

---

**Happy exploring! 🌊**

Need clarification on any file? 
All files include comments explaining what they do!

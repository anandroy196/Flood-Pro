# Flood Detection Pro - Complete Feature Guide & Setup

## 📋 Table of Contents
1. [System Requirements](#system-requirements)
2. [Installation Guide](#installation-guide)
3. [Feature Overview](#feature-overview)
4. [Detailed Feature Explanations](#detailed-feature-explanations)
5. [API Configuration](#api-configuration)
6. [User Guide](#user-guide)
7. [Advanced Features](#advanced-features)
8. [Troubleshooting](#troubleshooting)

---

## System Requirements

### Minimum Requirements
- Operating System: Windows 7+, macOS 10.12+, Linux (any modern distro)
- Browser: Chrome 60+, Firefox 55+, Safari 11+, Edge 79+
- RAM: 2GB minimum
- Internet Connection: Required for maps and real-time features

### Recommended Requirements
- OS: Windows 10/11, macOS 12+
- Browser: Latest Chrome or Firefox
- RAM: 4GB+
- Bandwidth: 5+ Mbps for smooth experience

---

## Installation Guide

### Step 1: Google Maps API Setup (CRITICAL)

1. **Go to Google Cloud Console**
   - Visit: https://console.cloud.google.com/
   - Sign in with Google account

2. **Create a New Project**
   - Click "Create Project"
   - Enter project name: "Flood Detection"
   - Click Create

3. **Enable Required APIs**
   - Search for "Maps JavaScript API"
   - Click → Enable
   - Search for "Geolocation API"
   - Click → Enable
   - Search for "Directions API"
   - Click → Enable

4. **Generate API Key**
   - Go to "Credentials" in left sidebar
   - Click "Create Credentials" → "API Key"
   - Copy the generated key

5. **Update Your Code**
   - Open `index.html`
   - Find line: `<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&libraries=places,geometry"></script>`
   - Replace `YOUR_GOOGLE_MAPS_API_KEY` with your actual key

### Step 2: Download & Setup Files

1. **Extract Project Files**
   - Unzip the project folder
   - Place in your desired location: `C:\Users\[YourName]\OneDrive\Desktop\flood pro`

2. **File Structure**
   ```
   flood pro/
   ├── index.html          (IMPORTANT: Main app file)
   ├── login.html          (Login page)
   ├── settings.html       (Settings page)
   ├── style.css           (Styling)
   ├── script.js           (Main functionality)
   ├── auth.js             (Authentication)
   ├── settings.js         (Settings logic)
   ├── README.md           (Documentation)
   └── SETUP_GUIDE.md      (This file)
   ```

### Step 3: Start the Application

**Option A: Direct File Opening (Simplest)**
- Double-click `login.html`
- Application opens in default browser

**Option B: Using Local Server (Recommended)**

For Windows (PowerShell):
```powershell
# Python 3
python -m http.server 8000

# Or if you have Node.js
npx http-server

# Then open: http://localhost:8000/login.html
```

For Mac/Linux (Terminal):
```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Then open: http://localhost:8000/login.html
```

---

## Feature Overview

### 🗺️ 1. Interactive Map (Google Maps)
**Purpose**: Display real-time flood locations with user location

**What it Does**:
- Shows your current location (blue dot)
- Displays active flood zones (red dots)
- Shows shelter locations (green dots)
- Provides zoom and pan controls
- Allows map style switching

**How to Use**:
```
1. Allow location permission when prompted
2. Map automatically centers on you
3. Click any marker for more information
4. Use scroll wheel to zoom
5. Drag to pan around
```

### 🔔 2. Flood Alert System
**Purpose**: Notify users of nearby flood situations

**Severity Levels**:
- 🔴 Critical: Evacuation recommended
- 🟠 High: Dangerous conditions
- 🟡 Medium: Moderate flooding
- 🟢 Low: Minor water logging

**How Alerts Work**:
```
1. System checks distance to your location
2. If flood within alert radius → notification
3. Badge shows number of important alerts
4. Click bell icon to see all alerts
```

### 👤 3. User Authentication
**Purpose**: Secure user accounts and data

**Login Process**:
```
1. Go to login.html
2. Enter credentials or create account
3. Password minimum: 8 characters
4. Email required for account recovery
5. "Remember me" keeps you logged in
```

**Account Security**:
- Passwords stored (use hashing in production)
- Sessions checked on every page load
- Logout clears all session data
- Auto-timeout after inactivity (for production)

### 🌡️ 4. Weather Widget
**Purpose**: Display current weather conditions

**Information Displayed**:
- Current temperature (°C)
- Weather condition (Rainy, Cloudy, etc.)
- Humidity percentage
- Wind speed (km/h)

**Update Frequency**: Every 30 minutes (configurable)

**Real Implementation**:
- Integrate with OpenWeather API
- Or WeatherAPI.com
- Update frequency: 15-30 minutes

### ⏰ 5. Time & Date Display
**Purpose**: Show accurate time and date

**Features**:
- Live 24-hour clock
- Updates every second
- Current date display
- Synchronized with system time

### 🚗 6. Directions & Navigation
**Purpose**: Guide users to safety or information

**How to Get Directions**:
```
1. Click on a flood marker or shelter
2. Click "Get Directions" button
3. Route appears on map
4. Distance and time displayed
5. Follow directions on map
```

**Route Types**:
- To flood areas (to inform yourself)
- To shelters (for evacuation routes)

### 🏠 7. Shelter Locator
**Purpose**: Find relief centers and safe zones

**Available Information**:
- Shelter name and address
- Exact coordinates
- Distance from your location
- Directions available

**Adding Shelters** (Settings):
1. Go to Settings → Location
2. Add shelter with name and coordinates
3. Saved for future reference

### 📱 8. Responsive Design
**Purpose**: Work seamlessly on all devices

**Breakpoints**:
- Desktop: 1280px and above
- Tablet: 768px - 1024px
- Mobile: 320px - 767px

**Automatic Adjustments**:
- Sidebar hides on mobile (tap menu icon)
- Buttons enlarge for touch
- Maps optimize for smaller screens
- Text scales appropriately

### ⚙️ 9. Settings & Preferences
**Purpose**: Customize application behavior

**Setting Categories**:

**Profile Settings**:
- Name, email, phone
- Location city
- Bio/About section
- Avatar upload

**Security**:
- Change password
- Two-factor authentication
- Session management
- Account deletion

**Notifications**:
- Enable/disable alert types
- Choose notification methods:
  - Push notifications
  - Email alerts
  - SMS (requires integration)

**Appearance**:
- Theme: Light, Dark, Auto
- Map style: Roadmap, Satellite, Terrain, Hybrid
- Font size: 12px to 18px

**Location Preferences**:
- Location tracking toggle
- High precision mode
- Alert radius (1-50 km)
- Safe locations management

**Privacy**:
- Profile visibility
- Download personal data
- Third-party sharing preferences
- Data deletion option

### 🚨 10. Emergency Features
**Purpose**: Quick access to emergency services

**Emergency Button**:
- Located in main sidebar
- Prompts before connecting
- Would contact emergency services
- In production: integrates with emergency APIs

**Flood Reporting**:
```
1. Click "Report Flood" button
2. Enter location details
3. Select severity level
4. Optionally use your location
5. Add description
6. Submit report
```

**Community Reports**:
- See flood reports from other users
- Real-time updates
- Severity indicators
- Timestamps

---

## Detailed Feature Explanations

### 🔐 Authentication System

**How It Works**:
```
1. New User Registration
   ├─ Enter: Name, Email, Password
   ├─ Validation: Email format, Password length (8+ chars)
   ├─ Storage: User data saved to browser LocalStorage
   └─ Auto-login after successful registration

2. Existing User Login
   ├─ Enter: Email, Password
   ├─ Verification: Check against stored credentials
   ├─ Session: Create login session
   └─ Redirect: To main application

3. Password Reset
   ├─ Email verification (mock in demo)
   ├─ Reset link generation
   └─ New password confirmation
```

**Security Features** (Enhanced for Production):
- HTTPS/SSL encryption
- Password hashing (bcrypt)
- Session tokens (JWT)
- Rate limiting on login attempts
- Account lockout after failed attempts
- Two-factor authentication option

### 🗺️ Google Maps Integration

**What It Does**:
- Centers map on user location
- Displays all flood markers
- Shows shelter locations
- Provides routing
- Searches for addresses

**How Coordinates Work**:
```javascript
// Format: { latitude, longitude }
Delhi: { lat: 28.6139, lng: 77.2090 }
Mumbai: { lat: 19.0760, lng: 72.8777 }
Bangalore: { lat: 12.9716, lng: 77.5946 }
```

**Marker Types**:
- Blue circle: Your location
- Red pin: Flood alert
- Green house: Shelter
- Custom icons for each type

### 📊 Data Storage (LocalStorage)

**What's Stored**:
```javascript
{
  // Current login session
  loginUser: {
    id: "user_timestamp",
    name: "User Name",
    email: "user@email.com",
    loginTime: timestamp,
    rememberMe: boolean
  },
  
  // All user accounts
  floodAppUsers: [
    {
      id: "user_id",
      name: "John Doe",
      email: "john@example.com",
      password: "hashed_pass",
      profile: { phone, location, bio },
      settings: { notifications, theme, alertRadius },
      safeLocations: [...]
    }
  ],
  
  // Active alerts
  floodAlerts: [
    {
      title: "Alert Title",
      description: "Details",
      severity: "critical|high|medium|low",
      timestamp: "time"
    }
  ]
}
```

**Data Clearing**:
- Browser: Clear all site data → Clears everything
- Settings → Delete Account → Removes user

---

## API Configuration

### Google Maps API

**Required Libraries**:
```html
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_KEY&libraries=places,geometry"></script>
```

**Main Functions Used**:
```javascript
// Initialize map
new google.maps.Map(element, options)

// Add markers
new google.maps.Marker({ position, map, title })

// Get directions
directionsService.route(request, callback)

// Geocoding (search)
geocoder.geocode({ address }, callback)

// Calculate distance
google.maps.geometry.spherical.computeDistance()
```

### OpenWeather API (Recommended for Real Data)

To integrate real weather:
```javascript
// Get API key from: openweathermap.org
const API_KEY = "your_openweather_key";
const lat = userLocation.lat;
const lng = userLocation.lng;

const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${API_KEY}`;

fetch(url)
  .then(response => response.json())
  .then(data => {
    console.log(data.main.temp);      // Temperature
    console.log(data.weather[0].main); // Description
    console.log(data.main.humidity);   // Humidity
    console.log(data.wind.speed);      // Wind speed
  });
```

---

## User Guide

### Getting Started - Step by Step

**1. First Time Setup**
```
Step 1: Open login.html
Step 2: Click "Sign Up"
Step 3: Enter your details
Step 4: Create password (8+ characters)
Step 5: Agree to terms
Step 6: Click "Create Account"
Step 7: Auto-login → Main app loads
```

**2. Main Dashboard**
```
You'll see:
- Map with your location (blue dot)
- Sidebar on left with weather and floods
- Search bar at top
- Navigation buttons
```

**3. Understanding the Map**
```
Colors mean:
- Blue dot = You are here
- Red dots = Active floods
- Green house = Shelter/Relief center
- Click dots for more info
```

**4. Reporting a Flood**
```
Step 1: Click "Report Flood" button
Step 2: Enter location description
Step 3: Select severity (Critical/High/Medium/Low)
Step 4: Add details (optional)
Step 5: Check "Use my location" if applicable
Step 6: Click "Submit Report"
```

**5. Getting to Safety**
```
Step 1: Find shelter on map (green markers)
Step 2: Click the shelter marker
Step 3: Click "Get Directions"
Step 4: Follow route on map
Step 5: Distance and time shown
```

**6. Customizing Settings**
```
Step 1: Click gear icon (top right)
Step 2: Choose section in left menu
Step 3: Modify settings
Step 4: Changes save automatically
Step 5: Back button to return to map
```

### Common Tasks

**I want to check flood situation**
→ Open app → Look at red dots on map → Click for details

**I need to reach a safe location**
→ Find green shelter marker → Click → Get Directions → Follow route

**I found a new flood situation**
→ Click "Report Flood" → Fill details → Submit → Others notified

**I don't want alerts for medium floods**
→ Settings → Notifications → Untick "Nearby Alerts" → Save

**I want dark mode**
→ Settings → Appearance → Click "Dark" → Applied immediately

---

## Advanced Features

### 1. Custom Alert Radius

Set how far away floods should alert you:
```
Settings → Location → Alert Radius
- Default: 5 km
- Range: 1-50 km
- Affects: All flood notifications
```

### 2. Safe Locations

Save important locations:
```
Settings → Location → Add Safe Location
- Enter name: "My Office", "Mom's House", etc.
- Saved for quick access
- View list anytime
- Remove when no longer needed
```

### 3. Multi-Theme Support

**Light Mode**: Easy on eyes during day
**Dark Mode**: Easy on eyes during night
**Auto Mode**: Switches based on system

### 4. Font Size Adjustment

For accessibility:
```
Settings → Appearance → Font Size
- Tiny: 12px
- Small: 13px
- Normal: 14px (default)
- Large: 16px
- Extra Large: 18px
```

### 5. Map Style Options

**Roadmap**: Standard map with roads and labels
**Satellite**: Actual satellite imagery
**Terrain**: Shows elevation and terrain
**Hybrid**: Satellite + road labels

### 6. Two-Factor Authentication

Extra security layer:
```
Settings → Security → Enable 2FA
- Requires password + code
- Code sent via email or app
- Enhanced account protection
```

---

## Troubleshooting

### "Map not showing"

**Causes & Fixes**:
1. Invalid Google Maps API key
   - ✓ Generate new key from Google Cloud Console
   - ✓ Enable Maps JavaScript API

2. API not enabled
   - ✓ Go to Google Cloud Console
   - ✓ Search for "Maps JavaScript API"
   - ✓ Click Enable

3. Browser blocking geolocation
   - ✓ Allow location access when prompted
   - ✓ Check browser settings
   - ✓ Reload page

### "Can't login/Forgot password"

**Solutions**:
1. Check email spelling
2. Verify password (case-sensitive)
3. Clear browser cookies
4. Try incognito/private window
5. Reset password via email

### "Alerts not working"

**Fixes**:
1. Enable notifications in settings
2. Allow browser notifications
3. Check alert radius setting
4. Ensure location tracking enabled

### "Directions not calculating"

**Troubleshooting**:
1. Check internet connection
2. Verify start and end points
3. Try different route
4. Clear browser cache
5. Check if route exists

### "Location not accurate"

**Improvements**:
1. Enable high precision in settings
2. Move to open area
3. Disable WiFi-only mode
4. Enable GPS on device
5. Restart browser

### "Slow performance"

**Optimization**:
1. Close other tabs
2. Clear browser cache
3. Disable browser extensions
4. Update browser
5. Reduce map zoom out

---

## Advanced Customization

### Change Default City

Edit `script.js`:
```javascript
// Around line 95
const defaultLocation = { 
    lat: 28.6139,  // Your city latitude
    lng: 77.2090   // Your city longitude
};
```

### Add More Mock Flood Data

Edit `script.js`:
```javascript
const mockFloodData = [
    { 
        id: 1, 
        lat: 28.6139, 
        lng: 77.2090, 
        name: "Location Name",
        severity: "high",
        description: "Flood details",
        time: "2 hours ago" 
    },
    // Add more...
];
```

### Modify Colors

Edit `style.css`:
```css
:root {
    --primary-color: #0066cc;      /* Main blue */
    --secondary-color: #00cc99;    /* Teal */
    --danger-color: #ff3333;       /* Red for danger */
    --warning-color: #ff9900;      /* Orange for warnings */
    --success-color: #00cc66;      /* Green for success */
}
```

### Change API Endpoints (For Production)

Replace mock data in `script.js` with real API calls:
```javascript
// Instead of mockFloodData, fetch from API
async function getFloodData() {
    const response = await fetch('your-flood-api-endpoint');
    const data = await response.json();
    return data;
}
```

---

## Production Deployment Checklist

- [ ] Replace mock data with real API
- [ ] Set up proper authentication (OAuth, JWT)
- [ ] Enable HTTPS/SSL
- [ ] Set up database (MongoDB, PostgreSQL, etc.)
- [ ] Configure email service (SendGrid, etc.)
- [ ] Set up push notifications
- [ ] Configure SMS service (Twilio, etc.)
- [ ] Add error logging (Sentry, LogRocket)
- [ ] Set up CDN for assets
- [ ] Configure backup systems
- [ ] Implement rate limiting
- [ ] Add CORS security headers
- [ ] Set up monitoring and alerts
- [ ] Create admin dashboard
- [ ] Add data backup procedures

---

## Contact & Support

Need help?
1. Check this guide first
2. Review browser console for errors
3. Test with demo credentials
4. Check internet connection
5. Try clearing browser cache

---

**Last Updated**: March 3, 2026
**Version**: 1.0.0

*Stay Safe, Stay Informed! 🛡️*

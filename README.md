# Flood Detection Pro - Real-time Flood Alert System

A modern, responsive web application for real-time flood detection, tracking, and emergency alerts with Google Maps integration.

## 🌊 Features

### Core Features
- **Real-time Flood Detection**: Track active flood situations on an interactive map
- **Google Maps Integration**: 
  - Interactive map with zoom and pan controls
  - User location tracking
  - Flood marker visualization with severity levels
  - Shelter and relief center locations
  - Turn-by-turn directions to safe locations
  
- **Live Weather Display**: 
  - Current temperature
  - Weather conditions
  - Humidity levels
  - Wind speed data
  - Real-time updates

- **Time & Date Widget**: Live clock and date display

### User Account Features
- **Secure Authentication**:
  - Login/Signup system
  - Password encryption
  - Remember me functionality
  - Forgot password recovery
  - Social login integration (Google, GitHub)

- **User Profile Management**:
  - Profile customization
  - Avatar upload
  - Phone number and location info
  - Bio section

- **Security Settings**:
  - Change password
  - Two-factor authentication
  - Active sessions management
  - Account deletion

### Alert & Notification System
- **Flood Alerts**:
  - Critical, High, Medium, Low severity levels
  - Real-time notifications
  - Alert count badge
  - Alert history

- **Notification Preferences**:
  - Push notifications
  - Email alerts
  - SMS notifications
  - Customizable alert types

### Location Features
- **Automatic Location Detection**: GPS-based user location
- **Search Functionality**: Search and navigate to any location
- **Alert Radius**: Customizable distance for flood alerts (1-50 km)
- **Safe Locations**: Save and manage safe zones
- **Directions**: Get routes to flood-affected areas or shelters

### Appearance & Customization
- **Themes**: Light, Dark, and Auto (system preference)
- **Map Styles**: Roadmap, Satellite, Terrain, Hybrid
- **Font Size Adjustment**: Customize text size (12-18px)
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### Emergency Features
- **Emergency Contacts**: Quick access to emergency services
- **Shelter Locator**: Find nearest relief centers and shelters
- **Flood Reporting**: Report new flood situations
- **Community Reports**: View reports from other users

### Privacy & Data
- **Data Download**: Export your personal data as JSON
- **Privacy Controls**: Profile visibility settings
- **Data Protection**: No third-party data sharing
- **GDPR Compliant**: Respects user privacy

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Google Maps API Key
- Internet connection for real-time features

### Installation Steps

1. **Clone or Download the Project**
   ```bash
   # Navigate to project directory
   cd flood-pro
   ```

2. **Set Up Google Maps API**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project
   - Enable Maps JavaScript API
   - Create an API Key
   - Replace `YOUR_GOOGLE_MAPS_API_KEY` in `index.html` with your API key

3. **Open the Application**
   - Open `login.html` in your web browser
   - Or use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js
     npx http-server
     ```
   - Visit `http://localhost:8000/login.html`

### Demo Credentials
- **Email**: demo@example.com
- **Password**: demo1234

## 📁 Project Structure

```
flood-pro/
├── index.html          # Main application page (Map & Dashboard)
├── login.html          # Authentication page
├── settings.html       # Settings & preferences page
├── style.css           # Global styles and responsive design
├── auth.js             # Authentication logic
├── script.js           # Map and main functionality
├── settings.js         # Settings page logic
└── README.md           # This file
```

## 🗺️ How to Use

### 1. Login/Create Account
- Visit the login page
- Create a new account or use demo credentials
- Password must be at least 8 characters

### 2. View the Map
- Your location is marked with a blue dot
- Red markers show active flood situations
- Green markers indicate shelter locations
- Click any marker for details

### 3. Search Locations
- Use the search bar to find any location
- Press Enter to search
- Map will zoom to that location

### 4. Report a Flood
- Click "Report Flood" button in the sidebar
- Fill in location details and severity
- Submit the report
- Real-time notifications will alert nearby users

### 5. Get Directions
- Click on any flood marker
- Click "Get Directions" in the info panel
- Directions will appear on the map
- Distance and time estimates provided

### 6. Manage Settings
- Click the gear icon in the navbar
- Customize notifications, appearance, and preferences
- Configure location tracking
- Control privacy settings

### 7. Check Alerts
- Click the bell icon for active alerts
- View all flood warnings
- Set notification preferences

## 🎨 Features Explanation

### Google Maps Integration
The application uses Google Maps API to:
- Display real-time flood locations with custom icons
- Show user's current location with high precision
- Calculate routes and directions
- Search for addresses and locations
- Display multiple map styles (Roadmap, Satellite, etc.)

### Flood Severity Levels
- **Critical** (Red): Immediate danger, evacuation recommended
- **High** (Orange-Red): Dangerous conditions, stay alert
- **Medium** (Orange): Moderate flooding, exercise caution
- **Low** (Yellow): Minor issues, monitor situation

### Data Storage
- User profiles stored in browser's LocalStorage
- Alert history maintained locally
- Settings saved per user
- No server-side data storage required for demo

## 🔒 Security Features

1. **Password Protection**: Passwords stored (in demo only - use hashing in production)
2. **Session Management**: Unique user sessions
3. **Data Validation**: Input validation on all forms
4. **Profile Privacy**: User can control profile visibility
5. **No Third-party Sharing**: Personal data remains private

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1920px and above)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

Features automatically adapt:
- Sidebar collapses on mobile
- Touch-friendly buttons
- Optimized map controls
- Readable text at all sizes

## 🌍 Real-World Implementation

### To deploy in production, you would need:

1. **Backend Server**
   - Node.js, Python, or similar
   - Database (MongoDB, PostgreSQL, etc.)
   - API endpoints for flood data

2. **Authentication Service**
   - Firebase Authentication, or
   - OAuth2 providers (Google, GitHub, etc.)
   - JWT token management

3. **Real Data Sources**
   - Government flood warning systems
   - Weather APIs (OpenWeatherMap, WeatherAPI)
   - Community report database
   - Real-time flood sensor data

4. **Push Notifications**
   - Service Workers for browser notifications
   - Email service (SendGrid, AWS SES)
   - SMS service (Twilio, AWS SNS)

5. **Hosting**
   - Web server (Apache, Nginx)
   - SSL/TLS certificates
   - CDN for assets
   - Cloud storage for user data

## 🔧 Customization

### Change Default Location
Edit `script.js`, function `initMap()`:
```javascript
const defaultLocation = { lat: 28.6139, lng: 77.2090 }; // Change to your city
```

### Add More Shelters
Edit `script.js`, variable `shelterLocations`:
```javascript
const shelterLocations = [
    { lat: 28.5355, lng: 77.1910, name: 'Shelter Name', address: 'Address' },
    // Add more...
];
```

### Customize Colors
Edit `style.css`, `:root` section:
```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #00cc99;
    --danger-color: #ff3333;
    /* ... more colors ... */
}
```

## 🐛 Troubleshooting

### Map not displaying
- Check Google Maps API key is valid
- Ensure API is enabled in Google Cloud Console
- Check browser console for errors

### Location not found
- Allow browser location permission
- Check GPS is enabled on device
- Ensure internet connection is active

### Alerts not working
- Check notification permissions
- Verify Push Notification is enabled in settings
- Clear browser cache and refresh

## 📊 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome  | ✅ Full |
| Firefox | ✅ Full |
| Safari  | ✅ Full |
| Edge    | ✅ Full |
| IE 11   | ❌ Not supported |

## 🤝 Contributing

To contribute improvements:
1. Test features thoroughly
2. Maintain code organization
3. Add comments for complex logic
4. Follow existing code style
5. Test on mobile devices

## 📄 License

This project is open-source and available for educational and commercial use.

## 📞 Support & Contact

For issues, suggestions, or questions:
- Check troubleshooting section above
- Review error messages in browser console
- Verify all API keys are configured correctly
- Test with demo credentials first

## 🔄 Updates & Improvements

Potential future enhancements:
- [ ] Offline map support
- [ ] Multi-language support
- [ ] Advanced flood prediction AI
- [ ] Community social features
- [ ] Mobile app (Flutter, React Native)
- [ ] Integration with government systems
- [ ] Real-time satellite imagery
- [ ] Advanced weather forecasting
- [ ] Blockchain for data verification
- [ ] IoT sensor integration

## 📚 Documentation References

- [Google Maps API Documentation](https://developers.google.com/maps)
- [Web Geolocation API](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)
- [LocalStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [Service Workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

---

**Version**: 1.0.0  
**Last Updated**: March 3, 2026  
**Created with ❤️ for flood prevention and community safety**

## Important Notes

⚠️ **Security Note**: This demo version uses LocalStorage for data. In production:
- Always use secure backend authentication
- Hash passwords using bcrypt or similar
- Implement HTTPS/SSL
- Use secure session tokens (JWT, OAuth2)
- Never store sensitive data in browser storage
- Implement proper access controls and validation

🌍 **Deployment Note**: Before deploying to production:
- Replace all mock data with real flood data sources
- Implement proper database
- Set up real authentication system
- Configure real email/SMS services
- Add rate limiting and DDoS protection
- Implement logging and monitoring

---

**Happy and Safe! 🛡️ With Flood Detection Pro, stay informed and protected.**

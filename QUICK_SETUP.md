# QUICK SETUP - READ THIS FIRST! 🚀

## Essential Steps (Do These First!)

### Step 1: Get Your Google Maps API Key (3 minutes)

1. Go to: https://console.cloud.google.com/
2. Sign in with your Google account
3. Create a new project (name: "Flood Detection")
4. Search for "Maps JavaScript API" → Click Enable
5. Go to Credentials → Create API Key
6. **Copy your API Key**

### Step 2: Add Your API Key to the Code (1 minute)

1. Open file: **index.html**
2. Find this line: 
   ```html
   <script src="https://maps.googleapis.com/maps/api/js?key=YOUR_GOOGLE_MAPS_API_KEY&libraries=places,geometry"></script>
   ```
3. Replace `YOUR_GOOGLE_MAPS_API_KEY` with your copied key
4. **Save the file**

### Step 3: Start the Application (1 minute)

**Option A - Simple (Recommended for beginners):**
- Double-click: **login.html**
- Application opens in your browser

**Option B - Using Command (Recommended for developers):**

Windows (PowerShell):
```powershell
cd "C:\Users\[YourName]\OneDrive\Desktop\flood pro"
python -m http.server 8000
```

Then open: http://localhost:8000/login.html

### Step 4: Login (1 minute)

**Demo Account:**
- Email: `demo@example.com`
- Password: `demo1234`

OR create your own account by clicking "Sign Up"

### Step 5: Allow Location Access

- When browser asks for location → Click "Allow"
- This shows your location on the map

Done! ✅ The application is ready to use!

---

## 📱 What You Can Do Now

### View the Map
- See your location (blue dot)
- See flood areas (red dots)
- See shelters (green markers)

### Report a Flood
1. Click "Report Flood" button
2. Enter location details
3. Select severity level
4. Click Submit

### Get Directions
1. Click any location on map
2. Click "Get Directions"
3. Follow the route

### Check Alerts
1. Click bell icon (top right)
2. View all active alerts
3. See severity levels

### Change Settings
1. Click gear icon (top right)
2. Customize notifications
3. Change theme (Light/Dark)
4. Update your profile

---

## 🆘 Quick Troubleshooting

### "Map not showing"
✓ Make sure you added the API key correctly
✓ Check spelling of the key
✓ Refresh the page

### "Can't login"
✓ Email: demo@example.com
✓ Password: demo1234
✓ Check caps lock is off

### "Location not working"
✓ Allow location permission
✓ Enable GPS if on mobile
✓ Try a different location

### "Alerts not showing"
✓ Check if notifications are enabled in settings
✓ Check alert radius (set to at least 5km)
✓ Refresh the page

---

## 📁 Files in Your Project

```
flood pro/
├── LOGIN PAGE
│   └── login.html          ← Start here to login
│
├── MAIN APPLICATION  
│   └── index.html          ← The main flood detection app
│
├── SETTINGS PAGE
│   └── settings.html       ← User preferences and settings
│
├── STYLING
│   └── style.css           ← All colors, fonts, layouts
│
├── FUNCTIONALITY
│   ├── script.js           ← Maps and flood features
│   ├── auth.js             ← Login and user management
│   └── settings.js         ← Settings page features
│
├── DOCUMENTATION
│   ├── README.md           ← Full documentation
│   ├── SETUP_GUIDE.md      ← Detailed setup guide
│   ├── GETTING_STARTED.html ← Visual getting started
│   └── QUICK_SETUP.md      ← This file!
```

---

## 🎯 Feature Checklist

After starting the app, try these features:

- [ ] View map with your location
- [ ] See flood markers on map
- [ ] Click a flood marker for details
- [ ] Click "Report Flood" and submit a report
- [ ] Search for a location
- [ ] Get directions to a shelter
- [ ] Check alerts (bell icon)
- [ ] Change theme (Settings → Appearance)
- [ ] Update profile (Settings → Profile)
- [ ] Configure notifications (Settings → Notifications)
- [ ] Adjust alert radius (Settings → Location)
- [ ] Logout and login again

---

## 📖 Need More Help?

1. **For Installation Issues**: See README.md
2. **For Feature Details**: See SETUP_GUIDE.md
3. **For Step-by-Step Guide**: Open GETTING_STARTED.html
4. **For Troubleshooting**: See troubleshooting section in README.md

---

## 🔐 Security Notes (Important!)

⚠️ **This is a DEMO application:**
- Don't use real passwords
- Data stored in browser only
- Not suitable for production yet
- For real use, requires backend server

⚠️ **In Production, You MUST:**
- Use secure password hashing
- Add HTTPS/SSL encryption
- Use proper database
- Implement secure authentication
- Never store passwords in browser

---

## 🚀 Next Steps

1. ✅ Complete setup above
2. ✅ Explore all features
3. ✅ Read documentation
4. ✅ Try reporting a flood
5. ✅ Test different settings

---

## 💡 Pro Tips

1. **Zoom the map easily**: Use mouse wheel
2. **Pan the map**: Click and drag
3. **Find info fast**: Use search bar
4. **Dark mode**: Settings → Appearance → Dark
5. **Location privacy**: You control what's shared
6. **Add safe locations**: Settings → Location → Add Safe Location

---

## 📞 Support

If something doesn't work:
1. Check if API key is correct
2. Check browser console for errors (F12)
3. Try refreshing the page
4. Clear browser cookies/cache
5. Try a different browser

---

## Version Info

- **Version**: 1.0.0
- **Last Updated**: March 3, 2026
- **Status**: Demo/Testing Phase
- **Browser Support**: Chrome, Firefox, Safari, Edge

---

**You're all set! Open login.html and start using Flood Detection Pro! 🌊**

Questions? Check the full documentation files included in this folder.

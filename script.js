// ===== GLOBAL VARIABLES =====
let map;
let userMarker;
let infoWindow;
let userLocation = { lat: 0, lng: 0 };
let floodMarkers = [];
let shelterMarkers = [];
let currentMarkerInfo = null;
let weatherUpdateInterval;
let timeUpdateInterval;
let directionsService;
let directionsRenderer;

// Flood data (Mock data - in real app, this would come from an API)
const mockFloodData = [
    { id: 1, lat: 28.6139, lng: 77.2090, name: 'Yamuna River Overflow', severity: 'high', description: 'Heavy flooding near ITO', time: '2 hours ago' },
    { id: 2, lat: 28.5355, lng: 77.3910, name: 'Noida Canal Breach', severity: 'critical', description: 'Critical situation at Sector 62', time: '30 minutes ago' },
    { id: 3, lat: 28.4089, lng: 77.0784, name: 'Gurugram Drainage Issue', severity: 'medium', description: 'Water logging on MG Road', time: '1 hour ago' },
    { id: 4, lat: 28.7587, lng: 77.2215, name: 'East Delhi Flooding', severity: 'high', description: 'Ghazipur area affected', time: '45 minutes ago' }
];

const shelterLocations = [
    { lat: 28.5355, lng: 77.1910, name: 'Delhi Relief Center', address: 'Central Delhi' },
    { lat: 28.6139, lng: 77.2590, name: 'IIT Delhi Sports Center', address: 'IIT Delhi' },
    { lat: 28.7587, lng: 77.3215, name: 'East Delhi Shelter', address: 'East Delhi' },
    { lat: 28.4589, lng: 77.0584, name: 'Gurugram Emergency Center', address: 'Gurugram' }
];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    loadUserData();
    initMap();
    updateTime();
    getWeather();
    
    // Update time every second
    timeUpdateInterval = setInterval(updateTime, 1000);
    
    // Update weather every 30 minutes
    weatherUpdateInterval = setInterval(getWeather, 30 * 60 * 1000);

    // Load flooded areas on map
    displayFloodMarkers();
    displayShelterMarkers();
});

// ===== MAP INITIALIZATION =====
function initMap() {
    // Default location (Delhi)
    const defaultLocation = { lat: 28.6139, lng: 77.2090 };
    
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 13,
        center: defaultLocation,
        mapTypeId: 'roadmap',
        fullscreenControl: true,
        zoomControl: true,
        mapTypeControl: true,
        streetViewControl: false,
        styles: getMapStyle()
    });

    directionsService = new google.maps.DirectionsService();
    directionsRenderer = new google.maps.DirectionsRenderer();
    directionsRenderer.setMap(map);

    infoWindow = new google.maps.InfoWindow();

    // Get user's actual location
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                
                map.setCenter(userLocation);
                addUserMarker(userLocation);
            },
            () => {
                // If geolocation fails, use default
                userLocation = defaultLocation;
                addUserMarker(userLocation);
            }
        );
    } else {
        userLocation = defaultLocation;
        addUserMarker(userLocation);
    }
}

// Add user location marker
function addUserMarker(location) {
    if (userMarker) {
        userMarker.setMap(null);
    }

    userMarker = new google.maps.Marker({
        position: location,
        map: map,
        title: 'Your Location',
        icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: '#0066cc',
            fillOpacity: 1,
            strokeColor: '#ffffff',
            strokeWeight: 2
        },
        animation: google.maps.Animation.DROP
    });

    userMarker.addListener('click', () => {
        showInfoPanel('Your Location', `Latitude: ${location.lat.toFixed(4)}<br>Longitude: ${location.lng.toFixed(4)}`);
    });
}

// Display flood markers on map
function displayFloodMarkers() {
    // Clear existing markers
    floodMarkers.forEach(marker => marker.setMap(null));
    floodMarkers = [];

    mockFloodData.forEach(flood => {
        const marker = new google.maps.Marker({
            position: { lat: flood.lat, lng: flood.lng },
            map: map,
            title: flood.name,
            icon: createFloodIcon(flood.severity)
        });

        marker.addListener('click', () => {
            showFlooder(flood);
        });

        floodMarkers.push(marker);
    });

    // Update flood list in sidebar
    updateFloodList();
}

// Create custom icon for flood severity
function createFloodIcon(severity) {
    const colors = {
        critical: '#ff3333',
        high: '#ff6b6b',
        medium: '#ff9900',
        low: '#ffcc00'
    };

    return {
        path: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z',
        scale: 2,
        fillColor: colors[severity] || '#ff3333',
        fillOpacity: 1,
        strokeColor: '#ffffff',
        strokeWeight: 2
    };
}

// Display shelter markers
function displayShelterMarkers() {
    shelterMarkers.forEach(marker => marker.setMap(null));
    shelterMarkers = [];

    shelterLocations.forEach(shelter => {
        const marker = new google.maps.Marker({
            position: { lat: shelter.lat, lng: shelter.lng },
            map: map,
            title: shelter.name,
            icon: {
                path: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
                scale: 1.5,
                fillColor: '#00cc99',
                fillOpacity: 1,
                strokeColor: '#ffffff',
                strokeWeight: 2
            }
        });

        marker.addListener('click', () => {
            showShelterInfo(shelter);
        });

        shelterMarkers.push(marker);
    });
}

// Get custom map style
function getMapStyle() {
    return [
        {
            featureType: 'water',
            elementType: 'geometry',
            stylers: [{ color: '#e9e9e9' }, { lightness: 17 }]
        },
        {
            featureType: 'landscape',
            elementType: 'geometry',
            stylers: [{ color: '#f3f3f3' }, { lightness: 20 }]
        },
        {
            featureType: 'road.highway',
            elementType: 'geometry.fill',
            stylers: [{ color: '#ffffff' }, { lightness: 17 }]
        },
        {
            featureType: 'road.arterial',
            elementType: 'geometry.fill',
            stylers: [{ color: '#ffffff' }, { lightness: 16 }]
        },
        {
            featureType: 'road.local',
            elementType: 'geometry.fill',
            stylers: [{ color: '#ffffff' }, { lightness: 16 }]
        }
    ];
}

// ===== FLOOD INFORMATION =====
function showFlooder(flood) {
    currentMarkerInfo = flood;
    const infoContent = `
        <div style="padding: 10px; min-width: 250px;">
            <h3 style="margin: 0 0 10px 0; color: #0066cc;">${flood.name}</h3>
            <p style="margin: 5px 0;"><strong>Severity:</strong> <span style="color: ${getSeverityColor(flood.severity)}; font-weight: bold; text-transform: uppercase;">${flood.severity}</span></p>
            <p style="margin: 5px 0;"><strong>Description:</strong> ${flood.description}</p>
            <p style="margin: 5px 0;"><strong>Reported:</strong> ${flood.time}</p>
            <p style="margin: 10px 0 0 0;"><strong>Location:</strong> Lat: ${flood.lat.toFixed(4)}, Lng: ${flood.lng.toFixed(4)}</p>
        </div>
    `;

    infoWindow.setContent(infoContent);
    infoWindow.open(map, floodMarkers.find(m => m.getPosition().lat() === flood.lat));

    showInfoPanel(flood.name, `
        <p><strong>Severity:</strong> <span style="color: ${getSeverityColor(flood.severity)}; font-weight: bold;">${flood.severity.toUpperCase()}</span></p>
        <p><strong>Description:</strong> ${flood.description}</p>
        <p><strong>Reported:</strong> ${flood.time}</p>
        <p><strong>Location:</strong> ${flood.lat.toFixed(4)}, ${flood.lng.toFixed(4)}</p>
    `, [
        { label: 'Get Directions', action: () => getDirectionsToFlood(flood) }
    ]);
}

function getSeverityColor(severity) {
    const colors = {
        critical: '#ff3333',
        high: '#ff6b6b',
        medium: '#ff9900',
        low: '#ffcc00'
    };
    return colors[severity] || '#ff3333';
}

function showShelterInfo(shelter) {
    const infoContent = `
        <div style="padding: 10px; min-width: 250px;">
            <h3 style="margin: 0 0 10px 0; color: #00cc99;">${shelter.name}</h3>
            <p style="margin: 5px 0;"><strong>Address:</strong> ${shelter.address}</p>
            <p style="margin: 10px 0 0 0;"><strong>Location:</strong> Lat: ${shelter.lat.toFixed(4)}, Lng: ${shelter.lng.toFixed(4)}</p>
        </div>
    `;

    infoWindow.setContent(infoContent);
    infoWindow.open(map, shelterMarkers.find(m => m.getPosition().lat() === shelter.lat));

    showInfoPanel(shelter.name, `
        <p><strong>Address:</strong> ${shelter.address}</p>
        <p><strong>Location:</strong> ${shelter.lat.toFixed(4)}, ${shelter.lng.toFixed(4)}</p>
    `, [
        { label: 'Get Directions', action: () => getDirectionsToShelter(shelter) }
    ]);
}

// ===== DIRECTIONS =====
function getDirectionsToFlood(flood) {
    if (!userLocation.lat) {
        showToast('Please enable location services first', 'error');
        return;
    }

    const start = userLocation;
    const end = { lat: flood.lat, lng: flood.lng };

    directionsService.route(
        {
            origin: start,
            destination: end,
            travelMode: 'DRIVING'
        },
        (result, status) => {
            if (status === 'OK') {
                directionsRenderer.setDirections(result);
                const route = result.routes[0];
                const leg = route.legs[0];
                showToast(`Distance: ${leg.distance.text}, Duration: ${leg.duration.text}`, 'info');
            } else {
                showToast('Could not calculate directions', 'error');
            }
        }
    );
}

function getDirectionsToShelter(shelter) {
    if (!userLocation.lat) {
        showToast('Please enable location services first', 'error');
        return;
    }

    const start = userLocation;
    const end = { lat: shelter.lat, lng: shelter.lng };

    directionsService.route(
        {
            origin: start,
            destination: end,
            travelMode: 'DRIVING'
        },
        (result, status) => {
            if (status === 'OK') {
                directionsRenderer.setDirections(result);
                const route = result.routes[0];
                const leg = route.legs[0];
                showToast(`To ${shelter.name}: ${leg.distance.text}, Duration: ${leg.duration.text}`, 'info');
            } else {
                showToast('Could not calculate directions', 'error');
            }
        }
    );
}

function getDirections() {
    if (currentMarkerInfo) {
        if (currentMarkerInfo.shelter) {
            getDirectionsToShelter(currentMarkerInfo);
        } else {
            getDirectionsToFlood(currentMarkerInfo);
        }
    } else {
        showToast('Please select a location first', 'error');
    }
}

// ===== FLOOD LIST MANAGEMENT =====
function updateFloodList() {
    const floodList = document.getElementById('floodList');
    if (!floodList) return;

    if (mockFloodData.length === 0) {
        floodList.innerHTML = '<p class="no-floods">No floods reported nearby</p>';
        return;
    }

    floodList.innerHTML = mockFloodData.map(flood => `
        <div class="flood-item" onclick="showFlooder(${JSON.stringify(flood).replace(/"/g, '&quot;')})">
            <div class="flood-item-name">${flood.name}</div>
            <div class="flood-item-info">
                <span style="color: ${getSeverityColor(flood.severity)};">●</span> ${flood.severity}
                <br>
                <small>${flood.time}</small>
            </div>
        </div>
    `).join('');
}

// ===== WEATHER UPDATES =====
function getWeather() {
    // Mock weather data - In real app, use OpenWeather API
    const weatherData = {
        temp: Math.floor(Math.random() * 20 + 15),
        description: ['Rainy', 'Cloudy', 'Partly Cloudy'][Math.floor(Math.random() * 3)],
        humidity: Math.floor(Math.random() * 40 + 40),
        windSpeed: Math.floor(Math.random() * 20 + 5)
    };

    const tempElement = document.getElementById('weatherTemp');
    const descElement = document.getElementById('weatherDesc');
    const humidityElement = document.getElementById('humidity');
    const windElement = document.getElementById('windSpeed');

    if (tempElement) tempElement.textContent = weatherData.temp + '°C';
    if (descElement) descElement.textContent = weatherData.description;
    if (humidityElement) humidityElement.textContent = weatherData.humidity + '%';
    if (windElement) windElement.textContent = weatherData.windSpeed + ' km/h';
}

// ===== TIME AND DATE =====
function updateTime() {
    const now = new Date();
    
    // Update time display
    const timeDisplay = document.getElementById('currentTime');
    if (timeDisplay) {
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        timeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
    }

    // Update date display
    const dateDisplay = document.getElementById('currentDate');
    if (dateDisplay) {
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        dateDisplay.textContent = now.toLocaleDateString('en-US', options);
    }
}

// ===== USER INTERACTIONS =====
function centerUserLocation() {
    if (userLocation.lat && userLocation.lng) {
        map.setCenter(userLocation);
        map.setZoom(15);
        showToast('Centered on your location', 'success');
    } else {
        showToast('Location not available', 'error');
    }
}

function reportFlood() {
    document.getElementById('floodReportModal').classList.add('active');
}

function submitFloodReport(event) {
    event.preventDefault();

    const location = document.getElementById('floodLocation').value;
    const severity = document.getElementById('floodSeverity').value;
    const description = document.getElementById('floodDescription').value;
    const useCurrentLocation = document.getElementById('allowLocation').checked;

    if (!location || !severity) {
        showToast('Please fill required fields', 'error');
        return;
    }

    // Create new flood report
    const newFlood = {
        id: mockFloodData.length + 1,
        lat: useCurrentLocation ? userLocation.lat : 28.6139,
        lng: useCurrentLocation ? userLocation.lng : 77.2090,
        name: location,
        severity: severity,
        description: description || 'No description',
        time: 'Just now'
    };

    mockFloodData.push(newFlood);
    displayFloodMarkers();

    showToast('Flood report submitted successfully!', 'success');
    closeFloodReport();
    
    // Add to alerts
    addAlert({
        title: 'New Flood Report',
        description: `${location} - ${severity.toUpperCase()}`,
        severity: severity
    });
}

function closeFloodReport() {
    document.getElementById('floodReportModal').classList.remove('active');
    document.getElementById('floodLocation').value = '';
    document.getElementById('floodDescription').value = '';
    document.getElementById('floodSeverity').value = '';
    document.getElementById('allowLocation').checked = false;
}

// ===== HANDLE SEARCH =====
function handleSearch(event) {
    if (event.key === 'Enter') {
        const searchQuery = document.getElementById('searchInput').value;
        if (searchQuery) {
            const geocoder = new google.maps.Geocoder();
            geocoder.geocode({ address: searchQuery }, (results, status) => {
                if (status === 'OK' && results.length > 0) {
                    const location = results[0].geometry.location;
                    map.setCenter(location);
                    map.setZoom(15);
                    showToast(`Found: ${results[0].formatted_address}`, 'success');
                } else {
                    showToast('Location not found', 'error');
                }
            });
        }
    }
}

// ===== ALERTS MANAGEMENT =====
let alerts = JSON.parse(localStorage.getItem('floodAlerts') || '[]');

function addAlert(alert) {
    alerts.unshift({
        ...alert,
        timestamp: new Date().toLocaleTimeString()
    });
    
    // Keep only last 20 alerts
    if (alerts.length > 20) {
        alerts = alerts.slice(0, 20);
    }

    localStorage.setItem('floodAlerts', JSON.stringify(alerts));
    updateAlertCount();
}

function updateAlertCount() {
    const alertCount = document.getElementById('alertCount');
    if (alertCount) {
        // Only show critical and high severity alerts
        const importantAlerts = alerts.filter(a => a.severity === 'critical' || a.severity === 'high');
        alertCount.textContent = Math.max(0, Math.min(importantAlerts.length, 9));
    }
}

function toggleAlert() {
    document.getElementById('alertsModal').classList.add('active');
    updateAlertsList();
}

function closeAlerts() {
    document.getElementById('alertsModal').classList.remove('active');
}

function updateAlertsList() {
    const alertsList = document.getElementById('alertsList');
    if (!alertsList) return;

    if (alerts.length === 0) {
        alertsList.innerHTML = '<p>No active alerts</p>';
        return;
    }

    alertsList.innerHTML = alerts.map((alert, index) => `
        <div class="alert-item ${alert.severity}">
            <span class="alert-severity ${alert.severity}">${alert.severity.toUpperCase()}</span>
            <h4>${alert.title}</h4>
            <p>${alert.description}</p>
            <div class="alert-time">${alert.timestamp}</div>
        </div>
    `).join('');
}

function toggleWeather() {
    showToast('Weather Info: Check the sidebar for current weather', 'info');
}

// ===== NAVIGATION =====
function goToSettings() {
    window.location.href = 'settings.html';
}

function goBack() {
    window.history.back();
}

// ===== INFO PANEL =====
function showInfoPanel(title, description, actions = []) {
    const panel = document.getElementById('infoPanel');
    if (!panel) return;

    document.getElementById('infoTitle').textContent = title;
    document.getElementById('infoDescription').textContent = description;

    let infoDetails = document.getElementById('infoDetails');
    infoDetails.innerHTML = '';

    actions.forEach(action => {
        const btn = document.createElement('button');
        btn.textContent = action.label;
        btn.style.marginRight = '10px';
        btn.style.padding = '8px 12px';
        btn.style.background = '#0066cc';
        btn.style.color = 'white';
        btn.style.border = 'none';
        btn.style.borderRadius = '4px';
        btn.style.cursor = 'pointer';
        btn.onclick = action.action;
        infoDetails.appendChild(btn);
    });

    panel.classList.add('active');
}

function closeInfoPanel() {
    const panel = document.getElementById('infoPanel');
    if (panel) {
        panel.classList.remove('active');
    }
}

// ===== EMERGENCY FUNCTIONS =====
function emergencyCall() {
    if (confirm('Do you want to call emergency services? You will be connected to the nearest emergency center.')) {
        showToast('Calling emergency services...', 'warning');
        // In real app, integrate with emergency API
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

// ===== LOAD USER DATA =====
function loadUserData() {
    const user = JSON.parse(localStorage.getItem('loginUser'));
    if (user) {
        const initial = user.name.charAt(0).toUpperCase();
        const avatar = document.getElementById('userAvatar');
        const userName = document.getElementById('userName');
        const userEmail = document.getElementById('userEmail');

        if (avatar) avatar.textContent = initial;
        if (userName) userName.textContent = user.name;
        if (userEmail) userEmail.textContent = user.email;
    }
}

// Initialize alerts on page load
document.addEventListener('DOMContentLoaded', () => {
    updateAlertCount();
    // Add some mock alerts
    addAlert({ title: 'High Flood Risk', description: 'Heavy rainfall expected in your area', severity: 'high' });
});

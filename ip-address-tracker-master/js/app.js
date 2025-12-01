// Global variables
let map;
let marker;

// Configuration
// In a real production app, use environment variables or a secure backend proxy.
const API_KEY = 'YOUR_API_KEY_HERE'; // User needs to replace this
const API_URL = 'https://geo.ipify.org/api/v2/country,city';

// DOM Elements
const ipInput = document.getElementById('ip-input');
const searchForm = document.getElementById('search-form');
const ipVal = document.getElementById('ip-val');
const locationVal = document.getElementById('location-val');
const timezoneVal = document.getElementById('timezone-val');
const ispVal = document.getElementById('isp-val');

// Initialize Map
function initMap(lat = 51.505, lng = -0.09) {
    if (map) {
        // If map exists, just update view
        map.setView([lat, lng], 13);
        updateMarker(lat, lng);
        return;
    }

    map = L.map('map', {
        zoomControl: false
    }).setView([lat, lng], 13);

    L.control.zoom({
        position: 'topleft'
    }).addTo(map);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    updateMarker(lat, lng);
}

// Update Marker
function updateMarker(lat, lng) {
    var iconLocation = L.icon({
        iconUrl: './images/icon-location.svg',
        iconSize:     [46, 56],
        iconAnchor:   [23, 56],
    });

    if (marker) {
        map.removeLayer(marker);
    }

    marker = L.marker([lat, lng], {icon: iconLocation}).addTo(map);
}

// Fetch IP Data
async function getIPDetails(searchQuery = '') {
    let url = `${API_URL}?apiKey=${API_KEY}`;

    if (searchQuery) {
        // Check if input is IP or Domain
        if (isIP(searchQuery)) {
            url += `&ipAddress=${searchQuery}`;
        } else {
            url += `&domain=${searchQuery}`;
        }
    }

    try {
        // Mocking logic for demonstration if API_KEY is placeholder
        if (API_KEY === 'YOUR_API_KEY_HERE') {
            console.warn("Using Mock Data. Please provide a valid API Key.");
            const mockData = getMockData(searchQuery);
            updateUI(mockData);
            return;
        }

        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch IP data');

        const data = await response.json();
        updateUI(data);

    } catch (error) {
        console.error('Error:', error);
        alert('Error fetching data. Check console for details.');
    }
}

// Simple IP regex check (basic)
function isIP(str) {
    return /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(str);
}

// Update UI with Data
function updateUI(data) {
    ipVal.textContent = data.ip;
    locationVal.textContent = `${data.location.city}, ${data.location.region} ${data.location.postalCode}`;
    timezoneVal.textContent = `UTC ${data.location.timezone}`;
    ispVal.textContent = data.isp;

    initMap(data.location.lat, data.location.lng);
}

// Mock Data Generator
function getMockData(query) {
    // Return dummy data based on query or random
    return {
        ip: query || '192.212.174.101',
        location: {
            country: 'US',
            region: 'NY',
            city: 'Brooklyn',
            lat: 43.7315,
            lng: -79.7624, // Using the coordinates from the mock logic for demonstration
            postalCode: '10001',
            timezone: '-05:00',
        },
        isp: 'SpaceX Starlink',
    };
}

// Event Listeners
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = ipInput.value.trim();
    if (query) {
        getIPDetails(query);
    }
});

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    // Try to fetch user's IP on load (empty query)
    getIPDetails();
});

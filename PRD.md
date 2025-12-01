# Product Requirements Document (PRD): IP Address Tracker

## 1. Introduction
The IP Address Tracker is a web application that allows users to find the geographical location of any IP address or domain. It displays key information such as the IP address, location, timezone, and ISP, along with an interactive map pinpointing the location.

## 2. Goals & Objectives
- Provide a simple and intuitive interface for tracking IP addresses.
- Visualize location data on a map.
- Demonstrate responsive web design principles.
- Integrate with third-party APIs (IPify for data, LeafletJS for maps).

## 3. User Stories
- **US-1:** As a user, I want to see my own IP address and location on the map when the page first loads.
- **US-2:** As a user, I want to be able to search for any valid IPv4 or IPv6 address or domain name.
- **US-3:** As a user, I want to see the following details for the searched IP/domain:
    - IP Address
    - Location (City, Region, Postal Code)
    - Timezone (UTC offset)
    - ISP (Internet Service Provider)
- **US-4:** As a user, I want to see the location pin on an interactive map.
- **US-5:** As a user, I want the interface to be responsive and usable on both mobile (375px) and desktop (1440px) devices.
- **US-6:** As a user, I want to see hover states on interactive elements to know they are clickable.

## 4. Functional Requirements

### 4.1 Search Functionality
- Input field to accept IP addresses or domain names.
- Button to submit the search.
- Validation to ensure the input is not empty (and potentially validate format).
- Support for hitting "Enter" to submit.

### 4.2 Data Retrieval (IPify API)
- Fetch data using the IP Geolocation API by IPify (`https://geo.ipify.org/api/v2/country,city`).
- Parameters: `apiKey`, `ipAddress` (for IPs), or `domain` (for domains).
- Handle API errors (e.g., invalid input, network error) gracefully.

### 4.3 Map Visualization (LeafletJS)
- Initialize a map centered on the retrieved location.
- Display a custom marker at the location coordinates.
- Update the map center and marker position when new data is fetched.
- Map tiles provider: OpenStreetMap (standard for Leaflet).

### 4.4 Information Display
- **IP Address:** Display the returned IP.
- **Location:** Format as "City, Region PostalCode".
- **Timezone:** Format as "UTC {offset}".
- **ISP:** Display the ISP name.

## 5. Non-Functional Requirements
- **Performance:** The app should load quickly. API requests should be asynchronous.
- **Usability:** The UI should be clean, with high contrast and readable text.
- **Reliability:** The app should handle API failures without crashing.
- **Browser Compatibility:** Support modern browsers (Chrome, Firefox, Safari, Edge).

## 6. Design Requirements
### 6.1 Color Palette
- **Very Dark Gray:** `hsl(0, 0%, 17%)` (Text, Backgrounds)
- **Dark Gray:** `hsl(0, 0%, 59%)` (Labels)
- **White:** `#FFFFFF` (Card Backgrounds)

### 6.2 Typography
- **Font Family:** 'Rubik', sans-serif
- **Weights:** 400 (Regular), 500 (Medium), 700 (Bold)
- **Input Font Size:** 18px

### 6.3 Layout
- **Mobile:** Single column layout. Search bar at top. Info card stacked below. Map takes up remaining height.
- **Desktop:** Background image at top. Search bar centered. Info card floats over the map boundary. Map takes up bottom section.

## 7. Tech Stack
- **HTML5:** structure
- **CSS3:** custom styling, flexbox/grid
- **JavaScript (ES6+):** logic and API interaction
- **LeafletJS:** Mapping library
- **IPify API:** Geolocation data

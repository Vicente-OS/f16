# Implementation Plan: IP Address Tracker

## Phase 1: Environment Setup & Project Structure
1.  **Project Initialization:**
    -   [x] Verify Git repository.
    -   [ ] Create standard folder structure:
        -   `css/`
        -   `js/`
    -   [ ] Move assets if necessary or keep `images/` as is.

2.  **HTML Skeleton:**
    -   [ ] Modify `index.html` to include:
        -   Meta tags for viewport and SEO.
        -   Link to Google Fonts (Rubik).
        -   Link to Leaflet CSS.
        -   Main container structure (Header, Search Area, Info Display, Map Container).
        -   Scripts: Leaflet JS and custom `js/app.js`.

## Phase 2: Static UI Development (HTML/CSS)
3.  **Basic Styling:**
    -   [ ] Create `css/style.css`.
    -   [ ] Implement CSS Reset.
    -   [ ] Define CSS variables for colors (Gray 950, Gray 400, etc.).
    -   [ ] Set global font styles.

4.  **Header & Search Component:**
    -   [ ] Style the header background (using the pattern-bg image).
    -   [ ] Style the input field and search button (arrow icon).
    -   [ ] Ensure hover states for the button.

5.  **Info Card Component:**
    -   [ ] Create the layout for the 4 data points (IP, Location, Timezone, ISP).
    -   [ ] Style for Desktop: Horizontal layout with dividers, floating over the map.
    -   [ ] Style for Mobile: Stacked vertical layout, centered, below header.

6.  **Map Container:**
    -   [ ] Define the height for the map container (`#map`).
    -   [ ] ensure it sits behind the info card (z-index).

## Phase 3: JavaScript & Logic
7.  **Configuration:**
    -   [ ] Create `js/config.js` or similar to handle API keys (or use a placeholder/env var approach). *Note: Will need user input for the real key.*

8.  **Map Integration:**
    -   [ ] Initialize Leaflet map in `js/app.js`.
    -   [ ] Set a default view (e.g., center of the world or dummy location).
    -   [ ] Add OpenStreetMap tile layer.
    -   [ ] Create a custom marker icon using `images/icon-location.svg`.

9.  **API Integration (IPify):**
    -   [ ] Write a function `getIPDetails(ipOrDomain)` to fetch data.
    -   [ ] Handle the initial load (fetch user's IP).
    -   [ ] Handle API errors (try-catch, alert or UI message).

10. **UI Updates:**
    -   [ ] Write a function `updateUI(data)` to populate the info card.
    -   [ ] Write a function `updateMap(lat, lng)` to pan map and move marker.

11. **Event Listeners:**
    -   [ ] Add 'submit' event listener to the form.
    -   [ ] Validate input before sending to API.

## Phase 4: Refinement & Testing
12. **Responsiveness Check:**
    -   [ ] Verify layout on 375px (Mobile).
    -   [ ] Verify layout on 1440px (Desktop).
    -   [ ] Adjust media queries if text overflows or spacing is off.

13. **Cross-Browser Testing:**
    -   [ ] Check in available browsers.

14. **Final Polish:**
    -   [ ] Check hover states.
    -   [ ] Check loading states (optional but good).
    -   [ ] Clean up code.

## Phase 5: Pre-commit & Submission
15. **Pre-commit Steps:**
    -   [ ] Run internal checks.
    -   [ ] Verify against Style Guide.
16. **Submit:**
    -   [ ] Commit and push changes.

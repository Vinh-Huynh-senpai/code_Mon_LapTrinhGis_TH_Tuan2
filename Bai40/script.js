/* eslint-disable no-undef */
/**
 * Marker move with animation
 */

// config map
const config = {
    minZoom: 7,
    maxZoom: 18,
};

// magnification with which the map will start
const zoom = 18;
// co-ordinates
const lat = 52.22977;
const lng = 21.01178;

// calling map
const map = L.map("map", config).setView([lat, lng], zoom);

// Used to load and display tile layers on the map
// Most tile servers require attribution, which you can set under `Layer`
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

// marker
const marker = L.marker([52.22983, 21.011728]).addTo(map);

// move marker on click map
map.on("click", (e) => {
    const { lat, lng } = e.latlng;

    // move marker with animation
    moveMarker(lat, lng);
});

// move marker
function moveMarker(lat, lng) {
    const markerCoordinates = marker.getLatLng();
    let markerLat = markerCoordinates.lat;
    let markerLng = markerCoordinates.lng;

    const latStep = (lat - markerLat) / 100;
    const lngStep = (lng - markerLng) / 100;

    let i = 0;

    function move() {
        if (i < 100) {
            markerLat += latStep;
            markerLng += lngStep;
            marker.setLatLng([markerLat, markerLng]);
            i++;
            requestAnimationFrame(move);
        }
    }

    move();
}
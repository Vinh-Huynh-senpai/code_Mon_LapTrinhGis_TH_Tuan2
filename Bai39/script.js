/* eslint-disable no-undef */
/**
 * Marker group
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

// markers
const marker1 = L.marker([52.22983, 21.011728]);
const marker2 = L.marker([52.22992, 21.012111]);
const marker3 = L.marker([52.23001, 21.012333]);

// create feature group
const featureGroup = L.featureGroup([marker1, marker2, marker3]).addTo(map);

// sets a map view that contains the given geographical bounds
// with the maximum zoom level possible
map.fitBounds(featureGroup.getBounds(), {
    padding: [50, 50],
});
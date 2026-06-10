// Map configuration
const config = {
    minZoom: 1,
    maxZoom: 18,
};

const zoom = 15;
const lat = 50.0595;
const lng = 19.9379;

const map = L.map("map", config).setView([lat, lng], zoom);

// Tile Layer (OpenStreetMap)
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

// Custom Marker Icon
const funny = L.icon({
    iconUrl: "http://grzegortomicki.pl/serwisy/pin.png",
    iconSize: [50, 58],
    iconAnchor: [25, 58],
    popupAnchor: [0, -60],
});

// Popup Content
const customPopup = `
    <div class="customPopup">
        <figure>
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/A-10_Sukiennice_w_Krakowie_Krak%C3%B3w%2C_Rynek_G%C5%82%C3%B3wny_MM.jpg/1440px-A-10_Sukiennice_w_Krakowie_Krak%C3%B3w%2C_Rynek_G%C5%82%C3%B3wny_MM.jpg">
            <figcaption>Source: wikipedia.org</figcaption>
        </figure>
        <div>Kraków is the second-largest and one of the oldest cities in Poland... <a href="https://en.wikipedia.org/wiki/Krak%C3%B3w" target="_blank">show more</a></div>
    </div>`;

const customOptions = {
    minWidth: "220",
    keepInView: true,
};

// Create Marker and add to Map
L.marker([50.0616, 19.9373], { icon: funny })
    .bindPopup(customPopup, customOptions)
    .on("click", clickZoom)
    .addTo(map);

// Center map on click
function clickZoom(e) {
    map.setView(e.target.getLatLng(), zoom);
}

// Image Overlay
const imageUrl = "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Krakow_Center_-_basic_map.svg/1440px-Krakow_Center_-_basic_map.svg.png";
const imageBounds = [
    [50.0665, 19.93],
    [50.0522, 19.9455],
];

L.imageOverlay(imageUrl, imageBounds, { opacity: 1 }).addTo(map);
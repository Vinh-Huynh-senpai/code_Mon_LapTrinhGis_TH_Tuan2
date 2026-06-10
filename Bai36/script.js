/* eslint-disable no-undef */
/**
 * Marker list outside the map
 */

// config map
const config = {
    minZoom: 7,
    maxZoom: 18,
};
const zoom = 18;
const lat = 52.22977;
const lng = 21.01178;

const points = [
    [52.230020586193795, 21.01083755493164, "point 1"],
    [52.22924516170657, 21.011320352554325, "point 2"],
    [52.229511304688444, 21.01270973682404, "point 3"],
    [52.23040500771883, 21.012146472930908, "point 4"],
];

const map = L.map("map", config).setView([lat, lng], zoom);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

const markerList = document.querySelector(".marker-list");

// loop that adds many markers to the map
for (let i = 0; i < points.length; i++) {
    const [lat, lng, title] = points[i];

    const marker = new L.marker([lat, lng])
        .bindPopup(title)
        .on("click", clickZoom)
        .addTo(map);

    // --- Phần nội dung bổ sung từ hình ảnh mới ---
    const li = document.createElement("li");
    li.innerText = title;
    li.addEventListener("click", () => {
        marker.openPopup();
        map.setView(marker.getLatLng(), zoom);
    });
    markerList.appendChild(li);
    // --------------------------------------------
}

function clickZoom(e) {
    map.setView(e.target.getLatLng(), zoom);
}
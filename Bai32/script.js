/* eslint-disable no-undef */
/**
 * Image icons prev/next
 */

const config = {
    minZoom: 7,
    maxZoom: 18,
};

const zoom = 17;
const lat = 52.2294;
const lng = 21.01;

const points = [
    {
        lat: 52.228785157729114,
        lng: 21.006867885589603,
        title: "Lviv",
        image: "https://grzegorztomicki.pl/images/lwow/576/IMG_0202.jpg",
    },
    {
        lat: 52.22923201880194,
        lng: 21.00897073745728,
        title: "China",
        image: "https://grzegorztomicki.pl/images/chiny/576/IMG_8413.jpg",
    },
    {
        lat: 52.22963944703663,
        lng: 21.01091265678406,
        title: "Morocco",
        image: "https://grzegorztomicki.pl/images/maroko/576/IMG_0738.jpg",
    },
    {
        lat: 52.229928587386496,
        lng: 21.01218938827515,
        title: "Israel",
        image: "https://grzegorztomicki.pl/images/izrael/576/IMG_2071.jpg",
    },
];

const map = L.map("map", config).setView([lat, lng], zoom);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

for (let i = 0; i < points.length; i++) {
    const { lat, lng, title, image } = points[i];

    const myIcon = L.icon({
        iconUrl: image,
        className: "image-icon",
        iconSize: [100, 60],
        iconAnchor: [50, 50],
        popupAnchor: [0, -40],
    });

    const marker = L.marker([lat, lng], { icon: myIcon }).addTo(map);
    const idMarker = marker._leaflet_id;

    marker.bindPopup(`
        <div style="text-align: center;">
            <div style="text-transform: uppercase; font-weight: bold;">${title} id: ${idMarker}</div>
        </div>
    `);

    marker.on("click", centerOnMarker);
    generateMenu(idMarker, title);
}

function generateMenu(id, title) {
    const city = document.querySelector(".city");
    const hrefElement = `<a id="${id}" title="${title}" class="marker-click" href="#">${title}</a>`;
    city.insertAdjacentHTML("beforeend", hrefElement);
}

function markerOpen(id) {
    map.eachLayer((layer) => {
        if (layer.options && layer._leaflet_id === id) {
            centerMarker(layer);
        }
    });
}

function centerMarker(layer) {
    layer.openPopup();
    map.panTo(L.latLng(layer.getLatLng()));
}

function centerOnMarker(e) {
    const elId = e.target._leaflet_id;
    const element = document.getElementById(elId);
    removeActiveMenu(element);

    const indexActive = points.findIndex((x, index) => index === elId);
    activeControls(indexActive);

    map.setView(e.target.getLatLng(), zoom);
}

function activeControls(index) {
    next.classList.add("disabled");
    prev.classList.remove("disabled");

    if (index > 0 && index < countMarker) {
        next.classList.remove("disabled");
        prev.classList.remove("disabled");
    } else if (index === 0) {
        prev.classList.add("disabled");
        next.classList.remove("disabled");
    }
}

function removeActiveMenu(el) {
    const active = document.querySelector(".active");
    if (active) active.classList.remove("active");
    if (el) el.classList.add("active");
}

const markersDiv = document.querySelectorAll(".marker-click");
const buttonControls = document.querySelectorAll(".button-controls");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const countMarker = markersDiv.length - 1;

markersDiv.forEach((marker, index) => {
    marker.addEventListener("click", (e) => {
        e.preventDefault();
        removeActiveMenu(e.target);
        activeControls(index);
        markerOpen(Number(e.target.id));
    });
});

buttonControls.forEach((button) => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        const btnType = e.target.classList.contains("prev") ? "prev" : "next";
        let index = Array.from(markersDiv).findIndex((x) => x.classList.contains("active"));

        index = btnType === "prev" ? index - 1 : index + 1;

        if (index >= 0 && index <= countMarker) {
            const element = markersDiv[index];
            removeActiveMenu(element);
            markerOpen(Number(element.id));
            activeControls(index);
        }
    });
});
let bins = [];
let trucks = [];
let map;
let markers = [];
let focusIndex = 0;


// ===========================
// COLOR LOGIC
// ===========================

function getColor(level) {
    if (level < 50) return "green";
    if (level >= 50 && level <= 85) return "orange";
    return "red";
}


// ===========================
// LOAD BINS FROM BACKEND
// ===========================

function loadBins() {
    fetch("http://127.0.0.1:5000")
        .then(res => res.json())
        .then(data => {
            bins = data;
            initBinMap();
        })
        .catch(err => console.error("Error loading bins:", err));
}


// ===========================
// BIN PAGE MAP
// ===========================

function initBinMap() {

    if (!document.getElementById("map") || bins.length === 0) return;

    map = new google.maps.Map(document.getElementById("map"), {
        zoom: 14,
        center: { lat: bins[0].latitude, lng: bins[0].longitude }
    });

    loadBinCards();
    loadBinMarkers(bins);
    startAutoFocus(bins);
}

function loadBinCards() {

    const container = document.getElementById("binCards");
    if (!container) return;

    container.innerHTML = "";

    bins.forEach(bin => {

        const color = getColor(bin.level);

        const card = document.createElement("div");
        card.className = `card ${color}`;
        card.innerHTML = `
            <h3>${bin.area}</h3>
            <p>${bin.level}%</p>
        `;

        container.appendChild(card);
    });
}

function loadBinMarkers(data) {

    markers.forEach(m => m.setMap(null));
    markers = [];

    data.forEach(bin => {

        const marker = new google.maps.Marker({
            position: { lat: bin.latitude, lng: bin.longitude },
            map: map,
            title: bin.area,
            icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 10,
                fillColor: getColor(bin.level),
                fillOpacity: 1,
                strokeWeight: 1
            }
        });

        markers.push(marker);
    });
}


// ===========================
// AUTO FOCUS
// ===========================

function startAutoFocus(data) {

    setInterval(() => {

        if (data.length === 0) return;

        const bin = data[focusIndex];

        map.panTo({ lat: bin.latitude, lng: bin.longitude });

        focusIndex++;
        if (focusIndex >= data.length) focusIndex = 0;

    }, 5000);
}


// ===========================
// LOAD TRUCKS FROM BACKEND
// ===========================

function loadTrucks() {
    fetch("http://127.0.0.1:5000")
        .then(res => res.json())
        .then(data => {
            trucks = data;
            initTruckMap();
        })
        .catch(err => console.error("Error loading trucks:", err));
}


// ===========================
// TRUCK MAP
// ===========================

function initTruckMap() {

    if (!document.getElementById("truckMap") || trucks.length === 0) return;

    map = new google.maps.Map(document.getElementById("truckMap"), {
        zoom: 14,
        center: { lat: trucks[0].latitude, lng: trucks[0].longitude }
    });

    loadTruckMarkers();
}

function loadTruckMarkers() {

    trucks.forEach(truck => {

        new google.maps.Marker({
            position: { lat: truck.latitude, lng: truck.longitude },
            map: map,
            title: truck.name
        });
    });
}


// ===========================
// AUTO LOAD BASED ON PAGE
// ===========================

document.addEventListener("DOMContentLoaded", () => {

    if (document.getElementById("binCards")) {
        loadBins();
    }

    if (document.getElementById("truckMap")) {
        loadTrucks();
    }

});
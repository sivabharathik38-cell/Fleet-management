// Initialize Map
let map = L.map("map").setView([10.227, 78.022], 10);

// Default Map Tile
let defaultLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
}).addTo(map);

// Satellite Map Tile
let satelliteLayer = L.tileLayer("https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}", {
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
});

// Toggle Satellite View
let satelliteView = false;
function toggleSatellite() {
    if (satelliteView) {
        map.removeLayer(satelliteLayer);
        map.addLayer(defaultLayer);
    } else {
        map.removeLayer(defaultLayer);
        map.addLayer(satelliteLayer);
    }
    satelliteView = !satelliteView;
}

// NPR College Location
const nprCollege = { lat: 10.2566, lng: 78.1556 };

// Bus Locations
const buses = {
    1: { lat: 9.9191, lng: 78.1198, name: "Madurai Periyar Nilaiyum" },
    2: { lat: 10.365, lng: 77.9706, name: "Dindigul Bus Stand" },
    3: { lat: 10.526, lng: 77.954, name: "Vedasandur" },
    4: { lat: 10.031, lng: 78.349, name: "Melur" },
    5: { lat: 10.166, lng: 77.793, name: "Batlagundu" },
    6: { lat: 10.345, lng: 77.876, name: "Gopalpatti" }
};

// Mark NPR College
L.marker([nprCollege.lat, nprCollege.lng]).addTo(map)
    .bindPopup("<b>NPR College, Natham</b>").openPopup();

// Select Bus & Display Route
function selectBus(busNo) {
    let bus = buses[busNo];

    // Clear previous routes & markers
    map.eachLayer(layer => {
        if (layer instanceof L.Marker || layer instanceof L.Polyline) {
            map.removeLayer(layer);
        }
    });

    // Show Bus Marker
    L.marker([bus.lat, bus.lng]).addTo(map)
        .bindPopup(`<b>${bus.name}</b>`).openPopup();

    // Fetch Shortest Path
    fetch(`https://router.project-osrm.org/route/v1/driving/${nprCollege.lng},${nprCollege.lat};${bus.lng},${bus.lat}?overview=full&geometries=geojson`)
        .then(response => response.json())
        .then(data => {
            let routeCoords = data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);

            // Highlight Path
            L.polyline(routeCoords, { color: "blue", weight: 6 }).addTo(map);

            // Show Details
            let distance = (data.routes[0].distance / 1000).toFixed(2);
            let duration = Math.ceil(data.routes[0].duration / 60);

            document.getElementById("to").innerHTML = `<strong>To:</strong> ${bus.name}`;
            document.getElementById("latlng").innerHTML = `<strong>Lat, Lon:</strong> ${bus.lat}, ${bus.lng}`;
            document.getElementById("distance").innerHTML = `<strong>Distance:</strong> ${distance} km`;
            document.getElementById("eta").innerHTML = `<strong>ETA:</strong> ${duration} min`;

            // Adjust Map View
            map.fitBounds([[nprCollege.lat, nprCollege.lng], [bus.lat, bus.lng]]);
        })
        .catch(error => console.log("Error fetching route:", error));
    }
    
    

// Store NPR College marker separately so it isn't removed
const nprMarker = L.marker([nprCollege.lat, nprCollege.lng]).addTo(map)
    .bindPopup("<b>NPR College, Natham</b>").openPopup();

// Select Bus & Display Route
function selectBus(busNo) {
    let bus = buses[busNo];

    // Remove only bus markers and routes, but keep NPR College marker
    map.eachLayer(layer => {
        if ((layer instanceof L.Marker || layer instanceof L.Polyline) && layer !== nprMarker) {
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

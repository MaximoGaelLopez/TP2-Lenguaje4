document.addEventListener("DOMContentLoaded", () => {
  let map = L.map("map").setView([0, 0], 2);
  let markers = [];
  let polyline = null;
  let positions = [];


  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap contributors"
  }).addTo(map);

  const clearBtn = document.getElementById("clear");
  const historyList = document.getElementById("history");


  function addHistory(lat, lng) {
    const li = document.createElement("li");
    li.textContent = `Lat: ${lat.toFixed(5)}, Lng: ${lng.toFixed(5)}`;
    historyList.appendChild(li);
  }


  map.on("click", (e) => {
    const { lat, lng } = e.latlng;


    positions.push([lat, lng]);
    addHistory(lat, lng);


    const marker = L.marker([lat, lng]).addTo(map);
    markers.push(marker);


    if (!polyline) {
      polyline = L.polyline(positions, { color: "blue" }).addTo(map);
    } else {
      polyline.setLatLngs(positions);
    }
  });


  clearBtn.addEventListener("click", () => {
    positions = [];
    historyList.innerHTML = "";

    markers.forEach(m => map.removeLayer(m));
    markers = [];

    if (polyline) {
      map.removeLayer(polyline);
      polyline = null;
    }
  });
});
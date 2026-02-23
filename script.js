// Inicializar el mapa en Burgos
var map = L.map('map').setView([40.415711,-3.714964], 6);
var marker = L.marker([42.3408, -3.704557]).addTo(map)
    .bindPopup('<b>Catedral de Burgos</b><br>')
    .openPopup();
 //Añadir la capa de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Base de datos local de monumentos
var monumentos = {
    "Catedral de Burgos": {
        lat: 42.3408, lon: -3.70447,
        descripcion: "La Catedral de Burgos es una obra maestra del gótico español y Patrimonio de la Humanidad por la UNESCO."
    },
    
    "Acueducto de Segovia": {
        lat: 40.9481, lon: -4.1184,
        descripcion: "El Acueducto de Segovia es una obra maestra de la ingeniería romana con más de 2.000 años de historia."
    },
    
    "La Muralla de Ávila": {
        lat: 40.6562, lon: -4.6967,
        descripcion: "Símbolo histórico de la ciudad, es una de las murallas medievales mejor conservadas del mundo y se puede recorrer a pie."
    },
    
    "Las Médulas": {
        lat: 42.4583, lon: -6.7750,
        descripcion: "Antiguas minas de oro romanas declaradas Patrimonio de la Humanidad, con un paisaje espectacular en El Bierzo."
    },
    
    "Catedral de Palencia": {
        lat: 42.0096, lon: -4.5280,
        descripcion: "Conocida como la Bella Desconocida, es una de las catedrales góticas más grandes de España."
    },
    
    "Plaza Mayor de Salamanca": {
        lat: 40.9650, lon: -5.6641,
        descripcion: "Una de las plazas más bonitas de España, corazón de la vida social y universitaria de Salamanca."
    },
    
    "Monasterio de San Juan de Duero": {
        lat: 41.7706, lon: -2.4596,
        descripcion: "Monasterio románico junto al río Duero, famoso por su claustro de arcos únicos."
    },
    
    "Peñafiel (Castillo)": {
        lat: 41.5956, lon: -4.1189,
        descripcion: "Castillo medieval que alberga el Museo Provincial del Vino, icono de la Ribera del Duero."
    },
    
    "Lago de Sanabria": {
        lat: 42.1147, lon: -6.7276,
        descripcion: "El lago glaciar más grande de la Península Ibérica, situado en un entorno natural privilegiado."
    },
}
    
function searchLocation() {
    var address = document.getElementById('address').value.trim();

    if (address === "") {
        alert("Por favor, introduce una dirección.");
        return;
    }

    // Si la ubicación está en la base de datos, usamos sus coordenadas y descripción
    if (monumentos[address]) {
        var monumento = monumentos[address];

        map.setView([monumento.lat, monumento.lon], 15);

        L.marker([monumento.lat, monumento.lon]).addTo(map)
            .bindPopup(`<b>${address}</b><br>${monumento.descripcion}`)
            .openPopup();

        document.getElementById('info').innerHTML = `<h3>${address}</h3><p>${monumento.descripcion}</p>`;

    } else {
        // Si no está en la base de datos, buscamos en OpenStreetMap
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${address}`)
            .then(response => response.json())
            .then(data => {
                if (data.length > 0) {
                    var lat = parseFloat(data[0].lat);
                    var lon = parseFloat(data[0].lon);

                    map.setView([lat, lon], 15);

                    L.marker([lat, lon]).addTo(map)
                        .bindPopup(`<b>${address}</b><br>Ubicación encontrada, pero no tenemos información detallada.`)
                        .openPopup();

                    document.getElementById('info').innerHTML = `<h3>${address}</h3><p>No hay información disponible sobre este lugar.</p>`;
                } else {
                    alert('Ubicación no encontrada.');
                }
            })
            .catch(error => {
                console.error("Error en la búsqueda:", error);
                alert("Hubo un problema con la búsqueda.");
            });
    }
    
}

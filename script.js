let map;
let rutasPolylines = {}; // Guardará las líneas dibujadas

// =========================
// HORARIOS SIMULADOS
// =========================
const horarios = {
  1: [
    { salida: "07:00", llegada: "07:45" },
    { salida: "09:00", llegada: "09:45" },
    { salida: "11:00", llegada: "11:45" }
  ],
  2: [
    { salida: "08:15", llegada: "09:00" },
    { salida: "10:30", llegada: "11:15" },
    { salida: "13:00", llegada: "13:45" }
  ],
  3: [
    { salida: "06:30", llegada: "07:20" },
    { salida: "12:00", llegada: "12:50" },
    { salida: "17:00", llegada: "17:50" }
  ],
  4: [
    { salida: "07:45", llegada: "08:30" },
    { salida: "14:00", llegada: "14:45" }
  ],
  5: [
    { salida: "09:00", llegada: "09:40" },
    { salida: "15:00", llegada: "15:40" }
  ],
  6: [
    { salida: "08:00", llegada: "08:50" },
    { salida: "16:00", llegada: "16:50" }
  ],
  7: [
    { salida: "07:30", llegada: "08:10" },
    { salida: "13:30", llegada: "14:10" }
  ],
  8: [
    { salida: "06:45", llegada: "07:30" },
    { salida: "18:00", llegada: "18:45" }
  ],
  9: [
    { salida: "07:00", llegada: "07:35" },
    { salida: "12:00", llegada: "12:35" }
  ],
  10: [
    { salida: "08:20", llegada: "09:00" },
    { salida: "17:00", llegada: "17:40" }
  ],
  11: [
    { salida: "06:50", llegada: "07:40" },
    { salida: "15:30", llegada: "16:20" }
  ],
  12: [
    { salida: "09:10", llegada: "09:50" },
    { salida: "18:10", llegada: "18:50" }
  ],
  13: [
    { salida: "07:40", llegada: "08:20" },
    { salida: "14:40", llegada: "15:20" }
  ],
  14: [
    { salida: "08:00", llegada: "08:30" },
    { salida: "16:00", llegada: "16:30" }
  ],
  15: [
    { salida: "06:30", llegada: "07:15" },
    { salida: "13:00", llegada: "13:45" }
  ],
  16: [
    { salida: "07:20", llegada: "08:00" },
    { salida: "17:20", llegada: "18:00" }
  ],
  17: [
    { salida: "08:10", llegada: "08:50" },
    { salida: "14:10", llegada: "14:50" }
  ],
  18: [
    { salida: "09:00", llegada: "09:40" },
    { salida: "15:00", llegada: "15:40" }
  ],
  19: [
    { salida: "07:30", llegada: "08:10" },
    { salida: "13:30", llegada: "14:10" }
  ],
  20: [
    { salida: "08:15", llegada: "08:55" },
    { salida: "16:15", llegada: "16:55" }
  ],
  21: [
    { salida: "07:45", llegada: "08:25" },
    { salida: "17:45", llegada: "18:25" }
  ],
  22: [
    { salida: "06:50", llegada: "07:30" },
    { salida: "12:50", llegada: "13:30" }
  ],
  23: [
    { salida: "08:00", llegada: "08:40" },
    { salida: "18:00", llegada: "18:40" }
  ],
  24: [
    { salida: "07:10", llegada: "07:50" },
    { salida: "15:10", llegada: "15:50" }
  ],
  25: [
    { salida: "09:00", llegada: "09:30" },
    { salida: "17:00", llegada: "17:30" }
  ],
  26: [
    { salida: "06:40", llegada: "07:20" },
    { salida: "14:40", llegada: "15:20" }
  ],
  27: [
    { salida: "08:30", llegada: "09:10" },
    { salida: "16:30", llegada: "17:10" }
  ],
  28: [
    { salida: "07:00", llegada: "07:40" },
    { salida: "13:00", llegada: "13:40" }
  ],
  29: [
    { salida: "06:20", llegada: "07:00" },
    { salida: "12:20", llegada: "13:00" }
  ],
  30: [
    { salida: "08:00", llegada: "08:50" },
    { salida: "18:00", llegada: "18:50" }
  ]
};

// =========================
// COORDENADAS SIMULADAS
// =========================
const rutasCoords = {};
for (let i = 1; i <= 30; i++) {
  rutasCoords[i] = [
    { lat: 21.99 + i * 0.01, lng: -99.01 },
    { lat: 21.99 + i * 0.01, lng: -99.02 },
    { lat: 21.98 + i * 0.01, lng: -99.03 }
  ];
}

// =========================
// MAPA
// =========================
function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: { lat: 21.99, lng: -99.01 }, // Ciudad Valles aprox
    zoom: 12,
  });
}

// =========================
// MOSTRAR HORARIOS
// =========================
function mostrarHorarios(id) {
  const tabla = document.getElementById("tabla-horarios");
  tabla.innerHTML = "<tr><th>Ruta</th><th>Salida</th><th>Llegada</th></tr>";
  
  if (horarios[id]) {
    horarios[id].forEach(h => {
      tabla.innerHTML += `<tr><td>Ruta ${id}</td><td>${h.salida}</td><td>${h.llegada}</td></tr>`;
    });
  } else {
    tabla.innerHTML += `<tr><td colspan="3">No hay horarios simulados</td></tr>`;
  }
}

// =========================
// MOSTRAR RUTA EN MAPA
// =========================
function mostrarRuta(id) {
  // Ocultar todas las rutas previas
  for (let r in rutasPolylines) {
    rutasPolylines[r].setMap(null);
  }

  if (rutasCoords[id]) {
    const polyline = new google.maps.Polyline({
      path: rutasCoords[id],
      geodesic: true,
      strokeColor: "#2d89ef",
      strokeOpacity: 1.0,
      strokeWeight: 4,
    });
    polyline.setMap(map);
    rutasPolylines[id] = polyline;
  }
}

// =========================
// EVENTOS EN TARJETAS
// =========================
document.addEventListener("DOMContentLoaded", () => {
  const rutas = document.querySelectorAll(".ruta-card");
  rutas.forEach(ruta => {
    ruta.addEventListener("click", () => {
      const id = ruta.dataset.ruta;
      mostrarHorarios(id);
      mostrarRuta(id);
    });
  });
});

  // Navegación inferior
  const botones = document.querySelectorAll("nav a");
  botones.forEach(boton => {
    boton.addEventListener("click", e => {
      e.preventDefault();
      const pantallaId = boton.dataset.pantalla;
      
      // Ocultar todas las pantallas
      document.querySelectorAll("#pantalla-mapa, #pantalla-horarios, #pantalla-favoritos")
        .forEach(p => p.style.display = "none");
      
      // Mostrar la seleccionada
      document.getElementById(pantallaId).style.display = "block";
    });
  });
// Generar horarios cada hora entre dos rangos
function generarHorarios(rutaId, inicio = 6, fin = 22) {
  const lista = [];
  for (let h = inicio; h <= fin; h++) {
    const salida = `${h.toString().padStart(2, "0")}:00`;
    const llegada = `${(h+1).toString().padStart(2, "0")}:00`; // llegada una hora después
    lista.push({ salida, llegada });
  }
  return lista;
}

// Crear horarios para todas las rutas

for (let i = 1; i <= 30; i++) {
  horarios[i] = generarHorarios(i, 6, 22); // de 6:00 a 22:00
}
function mostrarHorarios(id) {
  const tabla = document.getElementById("tabla-horarios");
  tabla.innerHTML = "<tr><th>Ruta</th><th>Salida</th><th>Llegada</th></tr>";
  
  if (horarios[id]) {
    horarios[id].forEach(h => {
      tabla.innerHTML += `<tr><td>Ruta ${id}</td><td>${h.salida}</td><td>${h.llegada}</td></tr>`;
    });
  } else {
    tabla.innerHTML += `<tr><td colspan="3">No hay horarios simulados</td></tr>`;
  }
}
let favoritos = [];

document.addEventListener("DOMContentLoaded", () => {
  const rutas = document.querySelectorAll(".ruta-card");
  rutas.forEach(ruta => {
    // evento para mostrar horarios y ruta en el mapa
    ruta.addEventListener("click", (e) => {
      if (e.target.classList.contains("fav-btn")) return; // evitar conflicto con botón
      const id = ruta.dataset.ruta;
      mostrarHorarios(id);
      mostrarRuta(id);
    });

    // evento para marcar como favorito
    const favBtn = ruta.querySelector(".fav-btn");
    const nombreRuta = ruta.querySelector(".ruta-nombre").textContent.trim();

    favBtn.addEventListener("click", () => {
      if (!favoritos.includes(nombreRuta)) {
        favoritos.push(nombreRuta);
        favBtn.classList.add("active"); // se pinta amarillo
      } else {
        favoritos = favoritos.filter(f => f !== nombreRuta);
        favBtn.classList.remove("active"); // vuelve gris
      }
      actualizarFavoritos();
    });
  });
});

function actualizarFavoritos() {
  const contenedor = document.querySelector("#pantalla-favoritos .favoritos");
  contenedor.innerHTML = "<h3>Mis rutas favoritas</h3>";
  if (favoritos.length === 0) {
    contenedor.innerHTML += "<p>No has marcado ninguna ruta aún.</p>";
  } else {
    const ul = document.createElement("ul");
    favoritos.forEach(f => {
      const li = document.createElement("li");
      li.textContent = f;
      ul.appendChild(li);
    });
    contenedor.appendChild(ul);
  }
}
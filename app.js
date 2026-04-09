let url = "https://ghibliapi.vercel.app/films";

let todasLasPeliculas = [];
let favoritas = JSON.parse(localStorage.getItem("favoritas")) || [];

fetch(url)
    .then(response => response.json())
    .then(data => {
        todasLasPeliculas = data;
        mostrarPeliculas(todasLasPeliculas);
        mostrarFavoritas();
    })
    .catch(error => console.log(error));


function mostrarPeliculas(peliculas) {

    let contenedor = document.getElementById("peliculas");
    contenedor.innerHTML = ""; 

    peliculas.forEach(pelicula => {

        contenedor.innerHTML += `
            <div class="card">
                <img src="${pelicula.image}" alt="${pelicula.title}">

                <div class="card-body">
                    <h5 class="card-title">${pelicula.title}</h5>
                    <p><strong>Director:</strong> ${pelicula.director}</p>
                    <p><strong>Año:</strong> ${pelicula.release_date}</p>
                    <p><strong>Puntuación:</strong> ${pelicula.rt_score}</p>

                    <button class="btn btn-primary" onclick="agregarFavorita('${pelicula.id}')">
                        Favorita
                    </button>
                </div>
            </div>
        `;
    });
}


function agregarFavorita(id) {

    let peliculaSeleccionada = todasLasPeliculas.find(pelicula => pelicula.id === id);

    let existe = favoritas.some(pelicula => pelicula.id === id);

    if (!existe) {
        favoritas.push(peliculaSeleccionada);
        localStorage.setItem("favoritas", JSON.stringify(favoritas));
        mostrarFavoritas();
    }
}


function mostrarFavoritas() {

    let contenedorFavoritas = document.getElementById("favoritas");
    contenedorFavoritas.innerHTML = "";

    favoritas.forEach(pelicula => {

        contenedorFavoritas.innerHTML += `
            <div class="card">
                <img src="${pelicula.image}" alt="${pelicula.title}">

                <div class="card-body">
                    <h5 class="card-title">${pelicula.title}</h5>
                    <p><strong>Director:</strong> ${pelicula.director}</p>
                    <p><strong>Año:</strong> ${pelicula.release_date}</p>
                    <p><strong>Puntuación:</strong> ${pelicula.rt_score}</p>

                    <button class="btn btn-danger" onclick="eliminarFavorita('${pelicula.id}')">
                        Eliminar
                    </button>
                </div>
            </div>
        `;
    });
}


function eliminarFavorita(id) {

    favoritas = favoritas.filter(pelicula => pelicula.id !== id);

    localStorage.setItem("favoritas", JSON.stringify(favoritas));

    mostrarFavoritas();
}


let buscador = document.getElementById("buscador");

buscador.addEventListener("input", function () {

    let texto = buscador.value.toLowerCase();

    let peliculasFiltradas = todasLasPeliculas.filter(pelicula =>
        pelicula.title.toLowerCase().includes(texto)
    );

    mostrarPeliculas(peliculasFiltradas);
});
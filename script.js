function inicio(){
    location.reload();
}

/* =========================
   BUSCADOR PELICULAS
========================= */

function buscador() {

  const filtro = document.getElementById("searchMovie").value.toLowerCase();

  const peliculas = document.querySelectorAll(".pelicula");

  peliculas.forEach(pelicula => {

    const nombre = pelicula.querySelector(".nombre").textContent.toLowerCase();

    pelicula.style.display =
    nombre.includes(filtro) ? "" : "none";

  });
}

/* =========================
   BUSCADOR SERIES
========================= */

function buscadorSeries() {

  const filtro = document.getElementById("searchSerie").value.toLowerCase();

  const series = document.querySelectorAll(".serie");

  series.forEach(serie => {

    const nombre = serie.querySelector(".nombre").textContent.toLowerCase();

    serie.style.display =
    nombre.includes(filtro) ? "" : "none";

  });
}

/* =========================
   FILTRO PELICULAS
========================= */

function filtrarPeliculas(genero) {

  const peliculas = document.querySelectorAll(".pelicula");

  peliculas.forEach(pelicula => {

    if (genero === "todos") {

      pelicula.style.display = "";

    } else {

      const generoItem = pelicula.getAttribute("data-genero");

      pelicula.style.display =
      generoItem === genero ? "" : "none";
    }
  });
}

/* =========================
   FILTRO SERIES
========================= */

function filtrarSeries(genero) {

  const series = document.querySelectorAll(".serie");

  series.forEach(serie => {

    if (genero === "todos") {

      serie.style.display = "";

    } else {

      const generoItem = serie.getAttribute("data-genero");

      serie.style.display =
      generoItem === genero ? "" : "none";
    }
  });
}
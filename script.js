// Array 
let peliculas = JSON.parse(localStorage.getItem("peliculas")) || [];

let indiceEditar = null;

const formulario = document.getElementById("formPeliculas");

// Eventos
formulario.addEventListener("submit", guardarPelicula);

document
    .getElementById("buscar")
    .addEventListener("input", mostrarPeliculas);

document
    .getElementById("filtroCategoria")
    .addEventListener("change", mostrarPeliculas);

// Mostrar al cargar
mostrarPeliculas();


// GUARDAR 

function guardarPelicula(evento){

    evento.preventDefault();

    let titulo = document.getElementById("titulo").value.trim();
    let director = document.getElementById("director").value.trim();
    let anio = document.getElementById("anio").value;
    let categoria = document.getElementById("categoria").value;

    // VALIDACIONES

    if(titulo.length < 2){
        alert("El título debe tener mínimo 2 caracteres");
        return;
    }

    if(director.length < 3){
        alert("El director debe tener mínimo 3 caracteres");
        return;
    }

    if(anio < 1900 || anio > 2026){
        alert("Año inválido");
        return;
    }

    if(categoria === ""){
        alert("Seleccione una categoría");
        return;
    }

    const pelicula = {
        titulo,
        director,
        anio,
        categoria
    };

    if(indiceEditar === null){

        peliculas.push(pelicula);

    }else{

        peliculas[indiceEditar] = pelicula;
        indiceEditar = null;

    }

    guardarLocalStorage();

    formulario.reset();

    mostrarPeliculas();
}



function mostrarPeliculas(){

    const tabla =
        document.getElementById("tablaPeliculas");

    tabla.innerHTML = "";

    const textoBusqueda =
        document.getElementById("buscar")
        .value
        .toLowerCase();

    const filtroCategoria =
        document.getElementById("filtroCategoria")
        .value;

    peliculas.forEach((pelicula, indice)=>{

        let coincideBusqueda =
            pelicula.titulo
            .toLowerCase()
            .includes(textoBusqueda);

        let coincideCategoria =
            filtroCategoria === "Todas" ||
            pelicula.categoria === filtroCategoria;

        if(coincideBusqueda && coincideCategoria){

            tabla.innerHTML += `
                <tr>
                    <td>${pelicula.titulo}</td>
                    <td>${pelicula.director}</td>
                    <td>${pelicula.anio}</td>
                    <td>${pelicula.categoria}</td>

                    <td>

                        <button
                        class="editar"
                        onclick="editarPelicula(${indice})">
                        Editar
                        </button>

                        <button
                        class="eliminar"
                        onclick="eliminarPelicula(${indice})">
                        Eliminar
                        </button>

                    </td>
                </tr>
            `;
        }

    });

}



function editarPelicula(indice){

    let pelicula = peliculas[indice];

    document.getElementById("titulo").value =
        pelicula.titulo;

    document.getElementById("director").value =
        pelicula.director;

    document.getElementById("anio").value =
        pelicula.anio;

    document.getElementById("categoria").value =
        pelicula.categoria;

    indiceEditar = indice;
}



function eliminarPelicula(indice){

    if(confirm("¿Desea eliminar la película?")){

        peliculas.splice(indice, 1);

        guardarLocalStorage();

        mostrarPeliculas();
    }
}



function guardarLocalStorage(){

    localStorage.setItem(
        "peliculas",
        JSON.stringify(peliculas)
    );

}
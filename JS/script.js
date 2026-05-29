// ========== VARIABLES GLOBALES ==========
let peliculas = []; // Array principal con todas las películas del catálogo
let peliculasFiltradas = []; // Array con películas filtradas según búsqueda/género
let paginaActual = 1; // Página actual en la paginación
const peliculasPorPagina = 12; // Número máximo de películas por página
let ordenAscendente = false; // Controla la dirección del ordenamiento (ascendente/descendente)

// ========== DATOS DE PELÍCULAS EN FORMATO JSON ==========
// Base de datos local con 40 películas y sus metadatos
const jsonPeliculas = [
  // PELÍCULAS DE ACCIÓN (5)
  {
    "titulo": "Mad Max: Furia en la Carretera",
    "director": "George Miller",
    "genero": "Acción",
    "año": 2015,
    "descripcion": "Persecución post-apocalíptica donde un fugitivo y una guerrera escapan de un tirano a través del desierto."
  },
  {
    "titulo": "John Wick (Capítulo 1)",
    "director": "Chad Stahelski",
    "genero": "Acción",
    "año": 2014,
    "descripcion": "Un ex asesino legendario sale de su retiro para vengarse de los gánsteres que mataron a su perro."
  },
  {
    "titulo": "Top Gun: Maverick",
    "director": "Joseph Kosinski",
    "genero": "Acción",
    "año": 2022,
    "descripcion": "El piloto Pete 'Maverick' Mitchell regresa para entrenar a jóvenes graduados en una misión letal."
  },
  {
    "titulo": "Avengers: Endgame",
    "director": "Anthony y Joe Russo",
    "genero": "Acción",
    "año": 2019,
    "descripcion": "Los Vengadores restantes idean un plan final para revertir el 'Chasquido' de Thanos."
  },
  {
    "titulo": "Misión: Imposible - Sentencia Mortal (Parte 1)",
    "director": "Christopher McQuarrie",
    "genero": "Acción",
    "año": 2023,
    "descripcion": "Ethan Hunt y su equipo deben rastrear una nueva y aterradora arma antes de que caiga en manos equivocadas."
  },
  
  // PELÍCULAS DE ANIMACIÓN (5)
  {
    "titulo": "Spider-Man: Un Nuevo Universo",
    "director": "Bob Persichetti, Peter Ramsey, Rodney Rothman",
    "genero": "Animación",
    "año": 2018,
    "descripcion": "El adolescente Miles Morales se convierte en Spider-Man y se une a héroes de otras dimensiones."
  },
  {
    "titulo": "Coco",
    "director": "Lee Unkrich, Adrián Molina",
    "genero": "Animación",
    "año": 2017,
    "descripcion": "Un niño mexicano viaja a la Tierra de los Muertos para descubrir la verdadera historia de su familia."
  },
  {
    "titulo": "Your Name (Kimi no Na wa)",
    "director": "Makoto Shinkai",
    "genero": "Animación",
    "año": 2016,
    "descripcion": "Dos adolescentes descubren que misteriosamente intercambian cuerpos durante el sueño."
  },
  {
    "titulo": "Soul",
    "director": "Pete Docter, Kemp Powers",
    "genero": "Animación",
    "año": 2020,
    "descripcion": "Un profesor de música viaja al 'Gran Antes', donde ayuda a un alma en formación."
  },
  {
    "titulo": "Inside Out (Intensamente)",
    "director": "Pete Docter",
    "genero": "Animación",
    "año": 2015,
    "descripcion": "Las emociones dentro de la mente de una niña guían su vida mientras se muda a una nueva ciudad."
  },
  {
    "titulo": "Elemental",
    "director": "Peter Sohn",
    "genero": "Animación",
    "año": 2023,
    "descripcion": "En una ciudad donde conviven fuego, agua, tierra y aire, una chica de fuego y un chico de agua descubren cuánto tienen en común."
  },
  
  // PELÍCULAS DE AVENTURAS (5)
  {
    "titulo": "Jurassic World",
    "director": "Colin Trevorrow",
    "genero": "Aventuras",
    "año": 2015,
    "descripcion": "Un nuevo parque temático con dinosaurios se convierte en caos cuando un dinosaurio modificado escapa."
  },
  {
    "titulo": "Jumanji: Bienvenidos a la Jungla",
    "director": "Jake Kasdan",
    "genero": "Aventuras",
    "año": 2017,
    "descripcion": "Cuatro adolescentes son absorbidos por un videojuego y deben completar una misión como sus avatares."
  },
  {
    "titulo": "Paddington 2",
    "director": "Paul King",
    "genero": "Aventuras",
    "año": 2017,
    "descripcion": "Paddington hace trabajos para comprar un libro, pero es robado y él es acusado del crimen."
  },
  {
    "titulo": "Guardianes de la Galaxia",
    "director": "James Gunn",
    "genero": "Aventuras",
    "año": 2014,
    "descripcion": "Un grupo de inadaptados intergalácticos se unen para detener a un fanático que quiere conquistar el universo."
  },
  {
    "titulo": "El Renacido (The Revenant)",
    "director": "Alejandro G. Iñárritu",
    "genero": "Aventuras",
    "año": 2015,
    "descripcion": "Un explorador es atacado por un oso y dejado por muerto. Sobrevive y emprende un viaje épico de supervivencia y venganza."
  },
  
  // PELÍCULAS BÉLICAS (4)
  {
    "titulo": "1917",
    "director": "Sam Mendes",
    "genero": "Bélico",
    "año": 2019,
    "descripcion": "Dos soldados británicos en la Primera Guerra Mundial deben entregar un mensaje que evitará una emboscada mortal."
  },
  {
    "titulo": "Dunkerque",
    "director": "Christopher Nolan",
    "genero": "Bélico",
    "año": 2017,
    "descripcion": "La evacuación dramática de soldados aliados de las playas de Dunkerque durante la Segunda Guerra Mundial."
  },
  {
    "titulo": "La Mujer Rey",
    "director": "Gina Prince-Bythewood",
    "genero": "Bélico",
    "año": 2022,
    "descripcion": "La historia de las Agojie, la unidad de guerreras que protegía el reino africano de Dahomey en el siglo XIX."
  },
  {
    "titulo": "Jojo Rabbit",
    "director": "Taika Waititi",
    "genero": "Bélico",
    "año": 2019,
    "descripcion": "Un niño alemán en la Segunda Guerra Mundial descubre que su madre esconde a una joven judía en su ático."
  },
  
  // PELÍCULAS BIOGRÁFICAS (5)
  {
    "titulo": "Oppenheimer",
    "director": "Christopher Nolan",
    "genero": "Biográfico",
    "año": 2023,
    "descripcion": "La historia del físico J. Robert Oppenheimer y su papel en el desarrollo de la bomba atómica."
  },
  {
    "titulo": "Bohemian Rhapsody",
    "director": "Bryan Singer",
    "genero": "Biográfico",
    "año": 2018,
    "descripcion": "La historia de la legendaria banda de rock Queen y de su carismático vocalista Freddie Mercury."
  },
  {
    "titulo": "El Irlandés",
    "director": "Martin Scorsese",
    "genero": "Biográfico",
    "año": 2019,
    "descripcion": "La vida de Frank Sheeran, un veterano de guerra que se convirtió en un asesino a sueldo para la mafia."
  },
  {
    "titulo": "Ford contra Ferrari",
    "director": "James Mangold",
    "genero": "Biográfico",
    "año": 2019,
    "descripcion": "Carroll Shelby y Ken Miles luchan por construir un coche para Ford que derrote a Ferrari en Le Mans."
  },
  {
    "titulo": "El Hombre que Conocía el Infinito",
    "director": "Matt Brown",
    "genero": "Biográfico",
    "año": 2015,
    "descripcion": "La vida del genio matemático indio Srinivasa Ramanujan y su colaboración en la Universidad de Cambridge."
  },
  
  // PELÍCULAS DE CIENCIA FICCIÓN (5)
  {
    "titulo": "Dune (Parte Uno)",
    "director": "Denis Villeneuve",
    "genero": "Ciencia ficción",
    "año": 2021,
    "descripcion": "Paul Atreides viaja al peligroso planeta Arrakis para asegurar el futuro de su familia y su pueblo."
  },
  {
    "titulo": "Interstellar",
    "director": "Christopher Nolan",
    "genero": "Ciencia ficción",
    "año": 2014,
    "descripcion": "Un grupo de exploradores viaja a través de un agujero de gusano para asegurar la supervivencia de la humanidad."
  },
  {
    "titulo": "Llegada",
    "director": "Denis Villeneuve",
    "genero": "Ciencia ficción",
    "año": 2016,
    "descripcion": "Una lingüista es reclutada para comunicarse con alienígenas mientras el mundo se acerca a una guerra global."
  },
  {
    "titulo": "The Martian (Marte)",
    "director": "Ridley Scott",
    "genero": "Ciencia ficción",
    "año": 2015,
    "descripcion": "Un astronauta abandonado en Marte debe usar su ingenio para sobrevivir y avisar que está vivo."
  },
  {
    "titulo": "El Origen (Inception)",
    "director": "Christopher Nolan",
    "genero": "Ciencia ficción",
    "año": 2010,
    "descripcion": "Un ladrón que roba secretos a través de los sueños es contratado para implantar una idea en la mente de un magnate."
  },
  
  // PELÍCULAS DE COMEDIA (6)
  {
    "titulo": "¡Que Viva México!",
    "director": "Luis Estrada",
    "genero": "Comedia",
    "año": 2023,
    "descripcion": "Sátira política sobre un man que, tras heredar una cantina, se ve involucrado en una trama de narcopolítica."
  },
  {
    "titulo": "Gente que viene y bah",
    "director": "Patricia Font",
    "genero": "Comedia",
    "año": 2019,
    "descripcion": "Una joven descubre que está embarazada el día que su novio la abandona, desatando el caos familiar."
  },
  {
    "titulo": "La Gran Aventura Lego",
    "director": "Phil Lord, Christopher Miller",
    "genero": "Comedia",
    "año": 2014,
    "descripcion": "Una minifigura Lego común es confundida con el 'Especial', clave para salvar su universo."
  },
  {
    "titulo": "Zombieland: Mata y Remata",
    "director": "Ruben Fleischer",
    "genero": "Comedia",
    "año": 2019,
    "descripcion": "Sobrevivientes continúan su viaje en un apocalipsis zombi."
  },
  {
    "titulo": "La La Land",
    "director": "Damien Chazelle",
    "genero": "Comedia",
    "año": 2016,
    "descripcion": "Un pianista de jazz y una actriz aspirante se enamoran mientras luchan por abrirse camino en Los Ángeles."
  },
  {
    "titulo": "¿Y Dónde Están las Rubias?",
    "director": "Keenen Ivory Wayans",
    "genero": "Comedia",
    "año": 2013,
    "descripcion": "Dos agentes del FBI se hacen pasar por hermanas rubias millonarias para investigar secuestros en un resort."
  },
  
  // PELÍCULAS DOCUMENTALES (4)
  {
    "titulo": "Free Solo",
    "director": "Elizabeth Chai Vasarhelyi, Jimmy Chin",
    "genero": "Documental",
    "año": 2018,
    "descripcion": "Sigue al escalador Alex Honnold en su intento de escalar sin cuerdas la cara de El Capitán en Yosemite."
  },
  {
    "titulo": "Mi Maestro el Pulpo",
    "director": "Pippa Ehrlich, James Reed",
    "genero": "Documental",
    "año": 2020,
    "descripcion": "Un cineasta forja una amistad inusual con un pulpo en un bosque de algas marinas sudafricano."
  },
  {
    "titulo": "The Social Dilemma",
    "director": "Jeff Orlowski",
    "genero": "Documental",
    "año": 2020,
    "descripcion": "Ex ejecutivos tecnológicos explican cómo las redes sociales están diseñadas para crear adicción y manipular."
  },
  {
    "titulo": "El Último Baile",
    "director": "Jason Hehir",
    "genero": "Documental",
    "año": 2020,
    "descripcion": "Documental sobre la carrera del jugador de baloncesto Michael Jordan y los Chicago Bulls en 1997-1998."
  }
];

// ========== FUNCIONES PRINCIPALES ==========

// FUNCIÓN PRINCIPAL: Carga el catálogo completo y lo muestra
function cargarCatalogoPeliculas() {
    // 1. Asignar los datos del JSON a las variables globales
    peliculas = jsonPeliculas; // Todas las películas
    peliculasFiltradas = [...peliculas]; // Copia para filtros (operador spread)
    
    // 2. Mostrar la primera página del catálogo
    mostrarPeliculasPagina(1);
    
    // 3. Configurar todos los eventos (búsqueda, filtros, paginación)
    configurarEventos();
}

// FUNCIÓN: Muestra películas según la página actual
function mostrarPeliculasPagina(pagina) {
    const contenedor = document.getElementById('contenedor-peliculas');
    paginaActual = pagina; // Actualizar página actual
    
    // 1. Calcular índices de paginación
    const inicio = (pagina - 1) * peliculasPorPagina; // Índice inicial
    const fin = inicio + peliculasPorPagina; // Índice final
    const peliculasPagina = peliculasFiltradas.slice(inicio, fin); // Obtener películas para esta página
    
    // 2. Limpiar contenedor anterior
    contenedor.innerHTML = '';
    
    // 3. Manejar caso sin resultados
    if (peliculasPagina.length === 0) {
        contenedor.innerHTML = '<p class="no-resultados">No se encontraron películas con los filtros aplicados.</p>';
        return; // Detener ejecución
    }
    
    // 4. Crear tarjeta para cada película en la página actual
    peliculasPagina.forEach(pelicula => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-pelicula'; // Clase CSS para estilos
        
        // 4.1. Generar nombre de archivo para imagen
        const nombreImagen = generarNombreArchivo(pelicula.titulo);
        
        // 4.2. Definir ruta de imagen y fallback
        const rutaImagen = `IMAGENES/${nombreImagen}.jpg`; // Ruta local esperada
        const imagenDefault = 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=300&fit=crop'; // Imagen por defecto de Unsplash
        
        // 4.3. Crear HTML de la tarjeta
        tarjeta.innerHTML = `
            <div class="contenedor-imagen">
                <!-- Imagen con manejo de error: si falla carga, usa imagen por defecto -->
                <img src="${rutaImagen}" 
                     alt="${pelicula.titulo}" 
                     class="imagen-portada"
                     onerror="this.src='${imagenDefault}'; this.onerror=null;">
                <!-- Badge con género de la película -->
                <span class="badge-imagen">${pelicula.genero}</span>
            </div>
            <div class="contenido-pelicula">
                <h3 class="titulo-pelicula">${pelicula.titulo}</h3>
                
                <div class="info-pelicula">
                    <div class="detalle-pelicula">
                        <strong>Director:</strong>
                        <span>${pelicula.director}</span>
                    </div>
                    <div class="detalle-pelicula">
                        <strong>Año:</strong>
                        <span>${pelicula.año}</span>
                    </div>
                </div>
                
                <p class="descripcion">${pelicula.descripcion}</p>
            </div>
        `;
        
        // 4.4. Agregar tarjeta al contenedor
        contenedor.appendChild(tarjeta);
    });
    
    // 5. Actualizar controles de paginación
    actualizarControlesPaginacion();
}

// FUNCIÓN AUXILIAR: Genera nombre de archivo URL-friendly a partir del título
function generarNombreArchivo(titulo) {
    return titulo.toLowerCase() // Minúsculas
        .replace(/[áä]/g, 'a') // Normalizar vocales con acentos
        .replace(/[éë]/g, 'e')
        .replace(/[íï]/g, 'i')
        .replace(/[óö]/g, 'o')
        .replace(/[úü]/g, 'u')
        .replace(/ñ/g, 'n') // Normalizar ñ
        .replace(/[^a-z0-9\s-]/g, '') // Eliminar caracteres especiales excepto espacios y guiones
        .replace(/\s+/g, '-') // Reemplazar espacios con guiones
        .replace(/-+/g, '-') // Evitar múltiples guiones consecutivos
        .replace(/^-|-$/g, ''); // Eliminar guiones al inicio y final
}

// FUNCIÓN: Actualiza controles de paginación (botones y texto)
function actualizarControlesPaginacion() {
    const totalPaginas = Math.ceil(peliculasFiltradas.length / peliculasPorPagina);
    const btnAnterior = document.getElementById('btn-anterior');
    const btnSiguiente = document.getElementById('btn-siguiente');
    const paginaInfo = document.getElementById('pagina-actual');
    
    // 1. Actualizar texto informativo
    paginaInfo.textContent = `Página ${paginaActual} de ${totalPaginas}`;
    
    // 2. Habilitar/deshabilitar botones según posición
    btnAnterior.disabled = paginaActual === 1; // Deshabilitar si estamos en primera página
    btnSiguiente.disabled = paginaActual === totalPaginas || totalPaginas === 0; // Deshabilitar si estamos en última página o no hay páginas
}

// FUNCIÓN: Configura todos los eventos de la interfaz
function configurarEventos() {
    // 1. EVENTO: Búsqueda en tiempo real (input)
    const buscarInput = document.getElementById('buscar');
    if (buscarInput) {
        buscarInput.addEventListener('input', function(e) {
            filtrarPeliculas(); // Ejecutar filtro con cada tecla presionada
        });
    }
    
    // 2. EVENTO: Cambio de filtro por género
    const filtroGenero = document.getElementById('filtro-genero');
    if (filtroGenero) {
        filtroGenero.addEventListener('change', function() {
            filtrarPeliculas(); // Ejecutar filtro al cambiar selección
        });
    }
    
    // 3. EVENTO: Ordenar por año (botón toggle)
    const btnOrdenar = document.getElementById('btn-ordenar');
    if (btnOrdenar) {
        btnOrdenar.addEventListener('click', function() {
            ordenarPorAño(); // Cambiar orden ascendente/descendente
        });
    }
    
    // 4. EVENTO: Página anterior
    const btnAnterior = document.getElementById('btn-anterior');
    if (btnAnterior) {
        btnAnterior.addEventListener('click', function() {
            if (paginaActual > 1) {
                mostrarPeliculasPagina(paginaActual - 1); // Ir a página anterior
            }
        });
    }
    
    // 5. EVENTO: Página siguiente
    const btnSiguiente = document.getElementById('btn-siguiente');
    if (btnSiguiente) {
        btnSiguiente.addEventListener('click', function() {
            const totalPaginas = Math.ceil(peliculasFiltradas.length / peliculasPorPagina);
            if (paginaActual < totalPaginas) {
                mostrarPeliculasPagina(paginaActual + 1); // Ir a página siguiente
            }
        });
    }
}

// FUNCIÓN: Filtra películas según búsqueda y género seleccionado
function filtrarPeliculas() {
    // 1. Obtener valores actuales de búsqueda
    const terminoBusqueda = document.getElementById('buscar').value.toLowerCase();
    const generoSeleccionado = document.getElementById('filtro-genero').value;
    
    // 2. Aplicar filtros al array completo
    peliculasFiltradas = peliculas.filter(pelicula => {
        // 2.1. Verificar coincidencia en búsqueda (título, director o descripción)
        const coincideBusqueda = pelicula.titulo.toLowerCase().includes(terminoBusqueda) ||
                               pelicula.director.toLowerCase().includes(terminoBusqueda) ||
                               pelicula.descripcion.toLowerCase().includes(terminoBusqueda);
        
        // 2.2. Verificar coincidencia en género
        const coincideGenero = generoSeleccionado === 'todos' || pelicula.genero === generoSeleccionado;
        
        // 2.3. Película pasa filtro si cumple ambas condiciones
        return coincideBusqueda && coincideGenero;
    });
    
    // 3. Mostrar resultados desde primera página
    mostrarPeliculasPagina(1);
}

// FUNCIÓN: Ordena películas por año (toggle ascendente/descendente)
function ordenarPorAño() {
    const btnOrdenar = document.getElementById('btn-ordenar');
    
    // 1. Determinar dirección de ordenamiento
    if (ordenAscendente) {
        // Orden ascendente (más antigua primero)
        peliculasFiltradas.sort((a, b) => a.año - b.año);
        btnOrdenar.textContent = 'Ordenar por Año ↓'; // Cambiar texto a descendente
    } else {
        // Orden descendente (más reciente primero)
        peliculasFiltradas.sort((a, b) => b.año - a.año);
        btnOrdenar.textContent = 'Ordenar por Año ↑'; // Cambiar texto a ascendente
    }
    
    // 2. Alternar estado para próxima vez
    ordenAscendente = !ordenAscendente;
    
    // 3. Mostrar resultados ordenados desde primera página
    mostrarPeliculasPagina(1);
}

// ========== INICIALIZACIÓN ==========

// ESTRATEGIA DE CARGA: Asegurar que se ejecute cuando el DOM esté listo
if (document.readyState === 'loading') {
    // Caso 1: DOM aún no está cargado, esperar evento
    document.addEventListener('DOMContentLoaded', cargarCatalogoPeliculas);
} else {
    // Caso 2: DOM ya está cargado, ejecutar inmediatamente
    cargarCatalogoPeliculas();
}
// ========== VARIABLES GLOBALES ==========
let peliculas = []; // Array principal con todas las películas del catálogo
let peliculasFiltradas = []; // Array con películas filtradas según búsqueda/género
let paginaActual = 1; // Página actual en la paginación (1-indexed)
const peliculasPorPagina = 12; // Número máximo de películas por página
let ordenAscendente = false; // Controla la dirección del ordenamiento

// NUEVA VARIABLE: Para manejar el usuario autenticado
let usuarioActual = null; // Almacena datos del usuario logueado

// ========== BASE DE DATOS DE PELÍCULAS CON IDs ÚNICOS ==========
// 40 películas organizadas por géneros, ahora con IDs numéricos
const jsonPeliculas = [
  // ACCIÓN (6 películas)
  { id: 1, titulo: "Mad Max: Furia en la Carretera", director: "George Miller", genero: "Acción", año: 2015, descripcion: "Persecución post-apocalíptica donde un fugitivo y una guerrera escapan de un tirano a través del desierto." },
  { id: 2, titulo: "John Wick (Capítulo 1)", director: "Chad Stahelski", genero: "Acción", año: 2014, descripcion: "Un ex asesino legendario sale de su retiro para vengarse de los gánsteres que mataron a su perro." },
  { id: 3, titulo: "Top Gun: Maverick", director: "Joseph Kosinski", genero: "Acción", año: 2022, descripcion: "El piloto Pete 'Maverick' Mitchell regresa para entrenar a jóvenes graduados en una misión letal." },
  { id: 4, titulo: "Avengers: Endgame", director: "Anthony y Joe Russo", genero: "Acción", año: 2019, descripcion: "Los Vengadores restantes idean un plan final para revertir el 'Chasquido' de Thanos." },
  { id: 36, titulo: "Misión: Imposible - Sentencia Mortal (Parte 1)", director: "Christopher McQuarrie", genero: "Acción", año: 2023, descripcion: "Ethan Hunt y su equipo deben rastrear una nueva y aterradora arma antes de que caiga en manos equivocadas." },
  
  // ANIMACIÓN (6 películas)
  { id: 5, titulo: "Spider-Man: Un Nuevo Universo", director: "Bob Persichetti, Peter Ramsey, Rodney Rothman", genero: "Animación", año: 2018, descripcion: "El adolescente Miles Morales se convierte en Spider-Man y se une a héroes de otras dimensiones." },
  { id: 6, titulo: "Coco", director: "Lee Unkrich, Adrián Molina", genero: "Animación", año: 2017, descripcion: "Un niño mexicano viaja a la Tierra de los Muertos para descubrir la verdadera historia de su familia." },
  { id: 7, titulo: "Your Name (Kimi no Na wa)", director: "Makoto Shinkai", genero: "Animación", año: 2016, descripcion: "Dos adolescentes descubren que misteriosamente intercambian cuerpos durante el sueño." },
  { id: 8, titulo: "Soul", director: "Pete Docter, Kemp Powers", genero: "Animación", año: 2020, descripcion: "Un profesor de música viaja al 'Gran Antes', donde ayuda a un alma en formación." },
  { id: 9, titulo: "Inside Out (Intensamente)", director: "Pete Docter", genero: "Animación", año: 2015, descripcion: "Las emociones dentro de la mente de una niña guían su vida mientras se muda a una nueva ciudad." },
  { id: 37, titulo: "Elemental", director: "Peter Sohn", genero: "Animación", año: 2023, descripcion: "En una ciudad donde conviven fuego, agua, tierra y aire, una chica de fuego y un chico de agua descubren cuánto tienen en común." },
  
  // AVENTURAS (5 películas)
  { id: 10, titulo: "Jurassic World", director: "Colin Trevorrow", genero: "Aventuras", año: 2015, descripcion: "Un nuevo parque temático con dinosaurios se convierte en caos cuando un dinosaurio modificado escapa." },
  { id: 11, titulo: "Jumanji: Bienvenidos a la Jungla", director: "Jake Kasdan", genero: "Aventuras", año: 2017, descripcion: "Cuatro adolescentes son absorbidos por un videojuego y deben completar una misión como sus avatares." },
  { id: 12, titulo: "Paddington 2", director: "Paul King", genero: "Aventuras", año: 2017, descripcion: "Paddington hace trabajos para comprar un libro, pero es robado y él es acusado del crimen." },
  { id: 13, titulo: "Guardianes de la Galaxia", director: "James Gunn", genero: "Aventuras", año: 2014, descripcion: "Un grupo de inadaptados intergalácticos se unen para detener a un fanático que quiere conquistar el universo." },
  { id: 40, titulo: "El Renacido (The Revenant)", director: "Alejandro G. Iñárritu", genero: "Aventuras", año: 2015, descripcion: "Un explorador es atacado por un oso y dejado por muerto. Sobrevive y emprende un viaje épico de supervivencia y venganza." },
  
  // BÉLICO (4 películas)
  { id: 14, titulo: "1917", director: "Sam Mendes", genero: "Bélico", año: 2019, descripcion: "Dos soldados británicos en la Primera Guerra Mundial deben entregar un mensaje que evitará una emboscada mortal." },
  { id: 15, titulo: "Dunkerque", director: "Christopher Nolan", genero: "Bélico", año: 2017, descripcion: "La evacuación dramática de soldados aliados de las playas de Dunkerque durante la Segunda Guerra Mundial." },
  { id: 16, titulo: "La Mujer Rey", director: "Gina Prince-Bythewood", genero: "Bélico", año: 2022, descripcion: "La historia de las Agojie, la unidad de guerreras que protegía el reino africano de Dahomey en el siglo XIX." },
  { id: 17, titulo: "Jojo Rabbit", director: "Taika Waititi", genero: "Bélico", año: 2019, descripcion: "Un niño alemán en la Segunda Guerra Mundial descubre que su madre esconde a una joven judía en su ático." },
  
  // BIOGRÁFICO (5 películas)
  { id: 18, titulo: "Oppenheimer", director: "Christopher Nolan", genero: "Biográfico", año: 2023, descripcion: "La historia del físico J. Robert Oppenheimer y su papel en el desarrollo de la bomba atómica." },
  { id: 19, titulo: "Bohemian Rhapsody", director: "Bryan Singer", genero: "Biográfico", año: 2018, descripcion: "La historia de la legendaria banda de rock Queen y de su carismático vocalista Freddie Mercury." },
  { id: 20, titulo: "El Irlandés", director: "Martin Scorsese", genero: "Biográfico", año: 2019, descripcion: "La vida de Frank Sheeran, un veterano de guerra que se convirtió en un asesino a sueldo para la mafia." },
  { id: 21, titulo: "Ford contra Ferrari", director: "James Mangold", genero: "Biográfico", año: 2019, descripcion: "Carroll Shelby y Ken Miles luchan por construir un coche para Ford que derrote a Ferrari en Le Mans." },
  { id: 38, titulo: "El Hombre que Conocía el Infinito", director: "Matt Brown", genero: "Biográfico", año: 2015, descripcion: "La vida del genio matemático indio Srinivasa Ramanujan y su colaboración en la Universidad de Cambridge." },
  
  // CIENCIA FICCIÓN (5 películas)
  { id: 22, titulo: "Dune (Parte Uno)", director: "Denis Villeneuve", genero: "Ciencia ficción", año: 2021, descripcion: "Paul Atreides viaja al peligroso planeta Arrakis para asegurar el futuro de su familia y su pueblo." },
  { id: 23, titulo: "Interstellar", director: "Christopher Nolan", genero: "Ciencia ficción", año: 2014, descripcion: "Un grupo de exploradores viaja a través de un agujero de gusano para asegurar la supervivencia de la humanidad." },
  { id: 24, titulo: "Llegada", director: "Denis Villeneuve", genero: "Ciencia ficción", año: 2016, descripcion: "Una lingüista es reclutada para comunicarse con alienígenas mientras el mundo se acerca a una guerra global." },
  { id: 25, titulo: "The Martian (Marte)", director: "Ridley Scott", genero: "Ciencia ficción", año: 2015, descripcion: "Un astronauta abandonado en Marte debe usar su ingenio para sobrevivir y avisar que está vivo." },
  { id: 26, titulo: "El Origen (Inception)", director: "Christopher Nolan", genero: "Ciencia ficción", año: 2010, descripcion: "Un ladrón que roba secretos a través de los sueños es contratado para implantar una idea en la mente de un magnate." },
  
  // COMEDIA (6 películas)
  { id: 27, titulo: "¡Que Viva México!", director: "Luis Estrada", genero: "Comedia", año: 2023, descripcion: "Sátira política sobre un man que, tras heredar una cantina, se ve involucrado en una trama de narcopolítica." },
  { id: 28, titulo: "Gente que viene y bah", director: "Patricia Font", genero: "Comedia", año: 2019, descripcion: "Una joven descubre que está embarazada el día que su novio la abandona, desatando el caos familiar." },
  { id: 29, titulo: "La Gran Aventura Lego", director: "Phil Lord, Christopher Miller", genero: "Comedia", año: 2014, descripcion: "Una minifigura Lego común es confundida con el 'Especial', clave para salvar su universo." },
  { id: 30, titulo: "Zombieland: Mata y Remata", director: "Ruben Fleischer", genero: "Comedia", año: 2019, descripcion: "Sobrevivientes continúan su viaje en un apocalipsis zombi." },
  { id: 31, titulo: "La La Land", director: "Damien Chazelle", genero: "Comedia", año: 2016, descripcion: "Un pianista de jazz y una actriz aspirante se enamoran mientras luchan por abrirse camino en Los Ángeles." },
  { id: 39, titulo: "¿Y Dónde Están las Rubias?", director: "Keenen Ivory Wayans", genero: "Comedia", año: 2013, descripcion: "Dos agentes del FBI se hacen pasar por hermanas rubias millonarias para investigar secuestros en un resort." },
  
  // DOCUMENTAL (4 películas)
  { id: 32, titulo: "Free Solo", director: "Elizabeth Chai Vasarhelyi, Jimmy Chin", genero: "Documental", año: 2018, descripcion: "Sigue al escalador Alex Honnold en su intento de escalar sin cuerdas la cara de El Capitán en Yosemite." },
  { id: 33, titulo: "Mi Maestro el Pulpo", director: "Pippa Ehrlich, James Reed", genero: "Documental", año: 2020, descripcion: "Un cineasta forja una amistad inusual con un pulpo en un bosque de algas marinas sudafricano." },
  { id: 34, titulo: "The Social Dilemma", director: "Jeff Orlowski", genero: "Documental", año: 2020, descripcion: "Ex ejecutivos tecnológicos explican cómo las redes sociales están diseñadas para crear adicción y manipular." },
  { id: 35, titulo: "El Último Baile", director: "Jason Hehir", genero: "Documental", año: 2020, descripcion: "Documental sobre la carrera del jugador de baloncesto Michael Jordan y los Chicago Bulls en 1997-1998." }
];

// ========== FUNCIÓN AUXILIAR: GENERAR NOMBRE DE ARCHIVO ==========
// Convierte títulos en nombres de archivo URL-friendly
function generarNombreArchivo(titulo) {
  return titulo
    .toLowerCase() // Todo a minúsculas
    .replace(/[áä]/g, "a") // Normalizar vocales con acentos
    .replace(/[éë]/g, "e")
    .replace(/[íï]/g, "i")
    .replace(/[óö]/g, "o")
    .replace(/[úü]/g, "u")
    .replace(/ñ/g, "n") // Normalizar ñ
    .replace(/[^a-z0-9\s-]/g, "") // Eliminar caracteres especiales (excepto espacios y guiones)
    .replace(/\s+/g, "-") // Reemplazar espacios con guiones
    .replace(/-+/g, "-") // Evitar múltiples guiones consecutivos
    .replace(/^-|-$/g, ""); // Eliminar guiones al inicio y final
}

// ========== NUEVAS FUNCIONES DE GESTIÓN DE USUARIO ==========

// FUNCIÓN: Inicializa o carga el usuario desde localStorage
function inicializarUsuario() {
  const userData = localStorage.getItem('currentUser'); // Obtener datos de sesión
  
  // Verificar si hay usuario logueado
  if (!userData) {
    console.log('⚠️ No hay usuario logueado, redirigiendo...');
    window.location.href = 'login.html'; // Redirigir a login si no hay sesión
    return false; // Indicar fallo
  }
  
  try {
    // Parsear datos del usuario desde JSON
    usuarioActual = JSON.parse(userData);
    
    // Si el usuario no tiene estructura de películas, inicializarla
    if (!usuarioActual.peliculas) {
      usuarioActual.peliculas = {}; // Inicializar objeto vacío
    }
    
    console.log('✅ Usuario cargado:', usuarioActual.nombre);
    return true; // Indicar éxito
  } catch (error) {
    console.error('❌ Error al cargar usuario:', error);
    return false; // Indicar fallo
  }
}

// FUNCIÓN: Guarda el estado actual del usuario en localStorage
function guardarEstadoUsuario() {
  if (usuarioActual) {
    // 1. Obtener todos los usuarios registrados en el sistema
    const usuariosSistema = JSON.parse(localStorage.getItem('usuarios')) || [];
    
    // 2. Buscar índice del usuario actual en el sistema
    const index = usuariosSistema.findIndex(u => u.identificacion === usuarioActual.identificacion);
    
    // 3. Actualizar o agregar usuario
    if (index !== -1) {
      usuariosSistema[index] = usuarioActual; // Actualizar usuario existente
    } else {
      usuariosSistema.push(usuarioActual); // Agregar nuevo usuario
    }
    
    // 4. Guardar en localStorage (dos ubicaciones)
    localStorage.setItem('usuarios', JSON.stringify(usuariosSistema)); // Todos los usuarios
    localStorage.setItem('currentUser', JSON.stringify(usuarioActual)); // Sesión actual
    
    console.log('💾 Estado del usuario guardado');
  }
}

// ========== FUNCIONES PARA INTERACCIÓN CON PELÍCULAS ==========

// FUNCIÓN: Configura todos los eventos para una tarjeta de película
function configurarEventosTarjeta(tarjeta, pelicula) {
  const stars = tarjeta.querySelectorAll('.star'); // Elementos de estrellas
  const titulo = pelicula.titulo; // Título para mensajes
  const idPelicula = pelicula.id; // ID numérico de la película
  
  // 1. CONFIGURAR SISTEMA DE CALIFICACIÓN (ESTRELLAS)
  // Limpiar eventos previos clonando elementos
  stars.forEach((star) => {
    const newStar = star.cloneNode(true);
    star.parentNode.replaceChild(newStar, star);
  });
  
  // Volver a obtener referencias después del clone
  const starsNuevas = tarjeta.querySelectorAll('.star');
  
  // Configurar eventos para cada estrella
  starsNuevas.forEach((star, index) => {
    // EVENTO CLICK: Calificar película
    star.addEventListener('click', function() {
      
      // Actualizar apariencia visual de las estrellas
      starsNuevas.forEach((s, i) => {
        if (i <= index) {
          s.classList.add('checked'); // Marcar como seleccionada
          s.style.color = '#FFD700'; // Color dorado
        } else {
          s.classList.remove('checked'); // Desmarcar
          s.style.color = ''; // Color por defecto
        }
      });
      
      // Guardar calificación (1-5) en el perfil del usuario
      guardarAccionUsuario(idPelicula, 'calificacion', index + 1, titulo);
      
    });
    
    // EVENTO HOVER: Efecto visual al pasar el mouse
    star.addEventListener('mouseover', function() {
      const hoverIndex = Array.from(starsNuevas).indexOf(this);
      for(let i = 0; i <= hoverIndex; i++) {
        if(!starsNuevas[i].classList.contains('checked')) {
          starsNuevas[i].style.color = '#FFD700'; // Previsualización dorada
        }
      }
    });
    
    // EVENTO MOUSEOUT: Restaurar estado original
    star.addEventListener('mouseout', function() {
      starsNuevas.forEach((s, i) => {
        if(!s.classList.contains('checked')) {
          s.style.color = ''; // Restaurar color por defecto
        }
      });
    });
  });
  
  // 2. CONFIGURAR BOTÓN "MARCAR COMO VISTA"
  const btnVista = tarjeta.querySelector('.btn-vista');
  btnVista.addEventListener('click', function() {
    const idPelicula = this.dataset.id; // ID desde atributo data
    const titulo = this.dataset.titulo; // Título desde atributo data
    
    if (this.innerHTML.includes('✓')) {
      // CASO: Ya está marcada como vista → quitar marca
      this.innerHTML = '<i class="fa-solid fa-eye"></i> Marcar como vista';
      this.classList.remove('vista-activa');
      guardarAccionUsuario(idPelicula, 'vista', false, titulo);
      mostrarMensaje(`"${titulo}" eliminada de vistas`, 'info');
    } else {
      // CASO: No está marcada → agregar marca
      this.innerHTML = '<i class="fa-solid fa-eye"></i> Vista ✓';
      this.classList.add('vista-activa');
      guardarAccionUsuario(idPelicula, 'vista', true, titulo);
      mostrarMensaje(`¡"${titulo}" marcada como vista!`, 'success');
    }
  });
  
  // 3. CONFIGURAR BOTÓN "FAVORITA"
  const btnFavorito = tarjeta.querySelector('.btn-favorito');
  btnFavorito.addEventListener('click', function() {
    const idPelicula = this.dataset.id;
    const titulo = this.dataset.titulo;
    
    if (this.classList.contains('favorited')) {
      // CASO: Ya es favorita → quitar de favoritos
      this.classList.remove('favorited');
      guardarAccionUsuario(idPelicula, 'favorita', false, titulo);
      mostrarMensaje(`"${titulo}" eliminada de favoritos`, 'info');
    } else {
      // CASO: No es favorita → agregar a favoritos
      this.classList.add('favorited');
      guardarAccionUsuario(idPelicula, 'favorita', true, titulo);
      mostrarMensaje(`¡"${titulo}" agregada a favoritos!`, 'success');
    }
  });
  
  // 4. CARGAR ESTADO ACTUAL DE LA PELÍCULA (si ya tiene interacciones)
  cargarEstadoPelicula(idPelicula, starsNuevas, btnVista, btnFavorito);
}

// FUNCIÓN CENTRALIZADA: Guarda cualquier acción del usuario
function guardarAccionUsuario(idPelicula, tipoAccion, valor, tituloPelicula = '') {
  // Verificar que haya usuario logueado
  if (!usuarioActual) {
    console.error('❌ No hay usuario actual');
    return;
  }
  
  const fechaActual = new Date().toISOString(); // Timestamp actual
  
  // Si la película no existe en el registro del usuario, crear entrada
  if (!usuarioActual.peliculas[idPelicula]) {
    usuarioActual.peliculas[idPelicula] = {
      titulo: tituloPelicula,
      fechaAccion: fechaActual
    };
  }
  
  // Actualizar según el tipo de acción
  switch(tipoAccion) {
    case 'calificacion':
      usuarioActual.peliculas[idPelicula].calificacion = valor; // 1-5
      break;
    case 'vista':
      usuarioActual.peliculas[idPelicula].vista = valor; // true/false
      break;
    case 'favorita':
      usuarioActual.peliculas[idPelicula].favorita = valor; // true/false
      break;
  }
  
  // Siempre actualizar la fecha de la última acción
  usuarioActual.peliculas[idPelicula].fechaAccion = fechaActual;
  
  // Persistir cambios en localStorage
  guardarEstadoUsuario();
  
  // Log para debugging
  console.log(`📝 Acción guardada - Usuario: ${usuarioActual.identificacion}, Película: ${idPelicula}`);
  console.log(`   ${tipoAccion}: ${valor}`);
}

// FUNCIÓN: Carga el estado guardado de una película en la interfaz
function cargarEstadoPelicula(idPelicula, stars, btnVista, btnFavorito) {
  // Verificar que haya usuario y datos
  if (!usuarioActual || !usuarioActual.peliculas) {
    return;
  }
  
  const datosPelicula = usuarioActual.peliculas[idPelicula];
  
  if (!datosPelicula) {
    return; // No hay datos para esta película
  }
  
  // 1. Cargar calificación previa (estrellas)
  if (datosPelicula.calificacion) {
    const calificacion = datosPelicula.calificacion;
    for(let i = 0; i < calificacion; i++) {
      if(stars[i]) {
        stars[i].classList.add('checked');
        stars[i].style.color = '#FFD700';
      }
    }
  }
  
  // 2. Cargar estado "vista"
  if (datosPelicula.vista === true) {
    btnVista.innerHTML = '<i class="fa-solid fa-eye"></i> Vista ✓';
    btnVista.classList.add('vista-activa');
  }
  
  // 3. Cargar estado "favorita"
  if (datosPelicula.favorita === true) {
    btnFavorito.classList.add('favorited');
  }
}

// FUNCIÓN AUXILIAR: Muestra mensajes temporales al usuario
function mostrarMensaje(texto, tipo) {
  // Implementación de mensajes (se mantiene igual)
  // Nota: Esta función está mencionada pero no implementada en el código proporcionado
  // Se podría implementar con toast notifications
}

// ========== FUNCIONES PRINCIPALES DEL CATÁLOGO ==========

// FUNCIÓN PRINCIPAL: Carga el catálogo completo para usuario autenticado
function cargarCatalogoPeliculas() {
  console.log('🎬 Cargando catálogo de películas...');
  
  // 1. Inicializar usuario (verificar sesión)
  if (!inicializarUsuario()) {
    return; // Si no hay usuario, redirige a login
  }
  
  // 2. Personalizar interfaz con nombre de usuario
  const userWelcome = document.querySelector('.user-welcome');
  if (userWelcome && usuarioActual.nombre) {
    userWelcome.innerHTML = `<i class="fa-solid fa-user"></i> ¡Hola, ${usuarioActual.nombre}!`;
    
    // Añadir botón para ver perfil personalizado
    userWelcome.innerHTML += `
      <button class="btn-ver-perfil" onclick="verPerfilUsuario()" style="
        margin-left: 10px;
        padding: 5px 10px;
        background: #4CAF50;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 12px;
      ">
        <i class="fa-solid fa-chart-bar"></i> Ver mi perfil
      </button>
    `;
  }
  
  // 3. Configurar botón de logout
  const logoutBtn = document.querySelector('.logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
      e.preventDefault(); // Prevenir navegación inmediata
      
      // Confirmar cierre de sesión
      if (confirm('¿Estás seguro que deseas cerrar sesión?')) {
        // Guardar estado final antes de cerrar
        guardarEstadoUsuario();
        // Eliminar sesión actual
        localStorage.removeItem('currentUser');
        // Redirigir a login
        window.location.href = 'login.html';
      }
    });
  }
  
  // 4. Cargar datos de películas
  peliculas = jsonPeliculas;
  peliculasFiltradas = [...peliculas]; // Copia inicial
  
  // 5. Mostrar primera página
  mostrarPeliculasPagina(1);
  
  // 6. Configurar eventos de filtros y paginación
  configurarEventos();
}

// FUNCIÓN PRINCIPAL: Muestra películas de una página específica
function mostrarPeliculasPagina(pagina) {
  const contenedor = document.getElementById("contenedor-peliculas");
  paginaActual = pagina; // Actualizar página actual

  // 1. Calcular índices de paginación
  const inicio = (pagina - 1) * peliculasPorPagina;
  const fin = inicio + peliculasPorPagina;
  const peliculasPagina = peliculasFiltradas.slice(inicio, fin);

  // 2. Limpiar contenedor
  contenedor.innerHTML = "";

  // 3. Manejar caso sin resultados
  if (peliculasPagina.length === 0) {
    contenedor.innerHTML =
      '<p class="no-resultados">No se encontraron películas con los filtros aplicados.</p>';
    return;
  }

  // 4. Crear tarjeta para cada película en la página
  peliculasPagina.forEach((pelicula) => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-pelicula"; // Clase CSS principal

    // Generar nombre de archivo para imagen
    const nombreImagen = generarNombreArchivo(pelicula.titulo);
    const rutaImagen = `../IMAGENES/${nombreImagen}.jpg`;
    const imagenDefault =
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=300&fit=crop";

    // 5. Crear HTML completo de la tarjeta
    tarjeta.innerHTML = `
      <div class="contenedor-imagen">
        <img src="${rutaImagen}" 
             alt="${pelicula.titulo}" 
             class="imagen-portada"
             onerror="this.src='${imagenDefault}'; this.onerror=null;">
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
        
        <!-- SISTEMA DE INTERACCIÓN DEL USUARIO -->
        <div class="controles-pelicula">
          <div class="rating-system">
            <div class="rating-label">
              <i class="fa-solid fa-film"></i> Califica:
            </div>
            <div class="stars" data-titulo="${pelicula.titulo}" data-id="${pelicula.id}">
              <span class="star" data-value="1"><i class="fa-solid fa-star"></i></span>
              <span class="star" data-value="2"><i class="fa-solid fa-star"></i></span>
              <span class="star" data-value="3"><i class="fa-solid fa-star"></i></span>
              <span class="star" data-value="4"><i class="fa-solid fa-star"></i></span>
              <span class="star" data-value="5"><i class="fa-solid fa-star"></i></span>
            </div>
            <button class="btn-accion btn-vista" data-id="${pelicula.id}" data-titulo="${pelicula.titulo}">
              <i class="fa-solid fa-eye"></i> Marcar como vista
            </button>
            <button class="btn-accion btn-favorito" data-id="${pelicula.id}" data-titulo="${pelicula.titulo}">
              <i class="fa-solid fa-heart"></i> Favorita
            </button>
          </div>
        </div>
        
        <p class="descripcion">${pelicula.descripcion}</p>
        <span class="badge-genero">${pelicula.genero}</span>
      </div>
    `;

    // 6. Agregar tarjeta al contenedor
    contenedor.appendChild(tarjeta);
    
    // 7. Configurar eventos para esta tarjeta (con pequeño delay para asegurar DOM)
    setTimeout(() => {
      configurarEventosTarjeta(tarjeta, pelicula);
    }, 10);
  });

  // 8. Actualizar controles de paginación
  actualizarControlesPaginacion();
}

// NUEVA FUNCIÓN: Muestra perfil detallado del usuario
function verPerfilUsuario() {
  // Verificar que haya usuario logueado
  if (!usuarioActual) {
    alert('No hay usuario logueado');
    return;
  }
  
  // 1. Construir texto informativo
  let infoPerfil = `👤 Perfil de ${usuarioActual.nombre}\n`;
  infoPerfil += `📋 ID: ${usuarioActual.identificacion}\n\n`;
  
  // 2. Estadísticas generales
  const totalPeliculas = Object.keys(usuarioActual.peliculas || {}).length;
  infoPerfil += `🎬 Películas interactuadas: ${totalPeliculas}\n`;
  
  // 3. Contadores por tipo de interacción
  let vistas = 0;
  let favoritas = 0;
  let calificadas = 0;
  
  // Recorrer todas las películas del usuario
  for (const id in usuarioActual.peliculas) {
    const pelicula = usuarioActual.peliculas[id];
    if (pelicula.vista) vistas++;
    if (pelicula.favorita) favoritas++;
    if (pelicula.calificacion) calificadas++;
  }
  
  infoPerfil += `👁️  Vistas: ${vistas}\n`;
  infoPerfil += `❤️  Favoritas: ${favoritas}\n`;
  infoPerfil += `⭐ Calificadas: ${calificadas}\n\n`;
  
  // 4. Historial de últimas acciones
  infoPerfil += `🕒 Últimas acciones:\n`;
  
  // Convertir objeto a array y ordenar por fecha descendente
  const peliculasArray = Object.entries(usuarioActual.peliculas);
  peliculasArray.sort((a, b) => new Date(b[1].fechaAccion) - new Date(a[1].fechaAccion));
  
  // Mostrar solo las 5 más recientes
  const ultimas5 = peliculasArray.slice(0, 5);
  ultimas5.forEach(([id, datos], index) => {
    const fecha = new Date(datos.fechaAccion).toLocaleDateString();
    infoPerfil += `${index + 1}. ${datos.titulo} (${fecha})\n`;
  });
  
  // 5. Mostrar al usuario
  console.log('📊 PERFIL DEL USUARIO:');
  console.log(infoPerfil);
  
  alert(infoPerfil); // Mostrar en alerta simple
  
  // 6. Guardar datos formateados para sistema de recomendación
  guardarParaRecomendacion();
}

// NUEVA FUNCIÓN: Guarda datos en formato específico para recomendación
function guardarParaRecomendacion() {
  if (!usuarioActual) return;
  
  // 1. Crear estructura específica para recomendación
  const datosRecomendacion = {
    identificacion: usuarioActual.identificacion,
    nombre: usuarioActual.nombre,
    peliculas: usuarioActual.peliculas
  };
  
  // 2. Obtener o inicializar array de usuarios para recomendación
  const recomendacionesPrevias = JSON.parse(localStorage.getItem('movieMatchUsuarios')) || [];
  
  // 3. Buscar si ya existe este usuario
  const usuarioIndex = recomendacionesPrevias.findIndex(u => u.identificacion === usuarioActual.identificacion);
  
  // 4. Actualizar o agregar usuario
  if (usuarioIndex !== -1) {
    recomendacionesPrevias[usuarioIndex] = datosRecomendacion; // Actualizar existente
  } else {
    recomendacionesPrevias.push(datosRecomendacion); // Agregar nuevo
  }
  
  // 5. Guardar en localStorage
  localStorage.setItem('movieMatchUsuarios', JSON.stringify(recomendacionesPrevias));
  
  // 6. Guardar también individualmente (para acceso rápido)
  localStorage.setItem(`movieMatchUsuario_${usuarioActual.identificacion}`, JSON.stringify(datosRecomendacion));
  
  console.log('💾 Datos guardados para sistema de recomendación');
  
  // 7. Ejemplo de estructura resultante (para debugging)
  const ejemploEstructura = {
    "nombre": "Jose",
    "identificacion": "118420076",
    "peliculas": {
      "8": { // ID de película como string (clave del objeto)
        "vista": true,
        "fechaAccion": "2026-02-05T22:52:20.675Z",
        "calificacion": 5
      },
      "16": {
        "favorita": false,
        "fechaAccion": "2026-02-05T22:52:46.725Z"
      }
      // ... más películas
    }
  };
  
  console.log('📋 Ejemplo de estructura guardada:', ejemploEstructura);
}

// FUNCIÓN: Actualiza controles de paginación
function actualizarControlesPaginacion() {
  const totalPaginas = Math.ceil(peliculasFiltradas.length / peliculasPorPagina);
  const btnAnterior = document.getElementById("btn-anterior");
  const btnSiguiente = document.getElementById("btn-siguiente");
  const paginaInfo = document.getElementById("pagina-actual");

  // 1. Actualizar texto informativo
  paginaInfo.textContent = `Página ${paginaActual} de ${totalPaginas}`;
  
  // 2. Habilitar/deshabilitar botones según posición
  btnAnterior.disabled = paginaActual === 1; // Deshabilitar si estamos en primera página
  btnSiguiente.disabled = paginaActual === totalPaginas || totalPaginas === 0; // Deshabilitar si estamos en última o no hay páginas
}

// FUNCIÓN: Configura eventos generales del catálogo
function configurarEventos() {
  // 1. EVENTO: Búsqueda en tiempo real
  const buscarInput = document.getElementById("buscar");
  if (buscarInput) {
    buscarInput.addEventListener("input", filtrarPeliculas); // Ejecutar con cada tecla
  }

  // 2. EVENTO: Cambio de filtro por género
  const filtroGenero = document.getElementById("filtro-genero");
  if (filtroGenero) {
    filtroGenero.addEventListener("change", filtrarPeliculas); // Ejecutar al cambiar selección
  }

  // 3. EVENTO: Ordenar por año (toggle)
  const btnOrdenar = document.getElementById("btn-ordenar");
  if (btnOrdenar) {
    btnOrdenar.addEventListener("click", ordenarPorAño); // Alternar ascendente/descendente
  }

  // 4. EVENTO: Página anterior
  const btnAnterior = document.getElementById("btn-anterior");
  if (btnAnterior) {
    btnAnterior.addEventListener("click", function () {
      if (paginaActual > 1) {
        mostrarPeliculasPagina(paginaActual - 1); // Navegar a página anterior
      }
    });
  }

  // 5. EVENTO: Página siguiente
  const btnSiguiente = document.getElementById("btn-siguiente");
  if (btnSiguiente) {
    btnSiguiente.addEventListener("click", function () {
      const totalPaginas = Math.ceil(peliculasFiltradas.length / peliculasPorPagina);
      if (paginaActual < totalPaginas) {
        mostrarPeliculasPagina(paginaActual + 1); // Navegar a página siguiente
      }
    });
  }
}

// FUNCIÓN: Filtra películas según búsqueda y género
function filtrarPeliculas() {
  // 1. Obtener valores actuales de los filtros
  const terminoBusqueda = document.getElementById("buscar").value.toLowerCase();
  const generoSeleccionado = document.getElementById("filtro-genero").value;

  // 2. Aplicar filtros combinados
  peliculasFiltradas = peliculas.filter((pelicula) => {
    // 2.1. Verificar coincidencia en búsqueda
    const coincideBusqueda =
      pelicula.titulo.toLowerCase().includes(terminoBusqueda) ||
      pelicula.director.toLowerCase().includes(terminoBusqueda) ||
      pelicula.descripcion.toLowerCase().includes(terminoBusqueda);

    // 2.2. Verificar coincidencia en género
    const coincideGenero =
      generoSeleccionado === "todos" || pelicula.genero === generoSeleccionado;

    // 2.3. Película pasa si cumple ambas condiciones (AND)
    return coincideBusqueda && coincideGenero;
  });

  // 3. Mostrar resultados desde primera página
  mostrarPeliculasPagina(1);
}

// FUNCIÓN: Ordena películas por año (toggle ascendente/descendente)
function ordenarPorAño() {
  const btnOrdenar = document.getElementById("btn-ordenar");

  // 1. Determinar dirección de ordenamiento
  if (ordenAscendente) {
    // Orden ascendente (más antigua primero)
    peliculasFiltradas.sort((a, b) => a.año - b.año);
    btnOrdenar.textContent = "Ordenar por Año ↓"; // Cambiar texto para indicar opción siguiente
  } else {
    // Orden descendente (más reciente primero)
    peliculasFiltradas.sort((a, b) => b.año - a.año);
    btnOrdenar.textContent = "Ordenar por Año ↑"; // Cambiar texto para indicar opción siguiente
  }

  // 2. Alternar estado para próxima vez
  ordenAscendente = !ordenAscendente;
  
  // 3. Mostrar resultados ordenados desde primera página
  mostrarPeliculasPagina(1);
}

// ========== INICIALIZACIÓN DEL SISTEMA ==========

// ESTRATEGIA DE CARGA ROBUSTA: Asegurar que se ejecute cuando el DOM esté listo
if (document.readyState === "loading") {
  // Caso 1: DOM aún está cargando, esperar evento
  document.addEventListener("DOMContentLoaded", cargarCatalogoPeliculas);
} else {
  // Caso 2: DOM ya está listo, ejecutar inmediatamente
  cargarCatalogoPeliculas();
}

// Event listener adicional como respaldo
document.addEventListener("DOMContentLoaded", cargarCatalogoPeliculas);
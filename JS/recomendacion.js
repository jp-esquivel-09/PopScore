// ========== DATOS DE PELÍCULAS ==========
// Array que contiene las 40 películas disponibles en el catálogo de PopScore
const peliculas = [
    // Acción (5 películas)
    {id: 1, titulo: "Mad Max: Furia en la Carretera", director: "George Miller", genero: "Acción", año: 2015},
    {id: 2, titulo: "John Wick (Capítulo 1)", director: "Chad Stahelski", genero: "Acción", año: 2014},
    {id: 3, titulo: "Top Gun: Maverick", director: "Joseph Kosinski", genero: "Acción", año: 2022},
    {id: 4, titulo: "Avengers: Endgame", director: "Anthony y Joe Russo", genero: "Acción", año: 2019},
    {id: 36, titulo: "Misión: Imposible - Sentencia Mortal (Parte 1)", director: "Christopher McQuarrie", genero: "Acción", año: 2023},
    
    // Animación (6 películas)
    {id: 5, titulo: "Spider-Man: Un Nuevo Universo", director: "Bob Persichetti, Peter Ramsey, Rodney Rothman", genero: "Animación", año: 2018},
    {id: 6, titulo: "Coco", director: "Lee Unkrich, Adrián Molina", genero: "Animación", año: 2017},
    {id: 7, titulo: "Your Name (Kimi no Na wa)", director: "Makoto Shinkai", genero: "Animación", año: 2016},
    {id: 8, titulo: "Soul", director: "Pete Docter, Kemp Powers", genero: "Animación", año: 2020},
    {id: 9, titulo: "Inside Out (Intensamente)", director: "Pete Docter", genero: "Animación", año: 2015},
    {id: 37, titulo: "Elemental", director: "Peter Sohn", genero: "Animación", año: 2023},
    
    // Aventuras (5 películas)
    {id: 10, titulo: "Jurassic World", director: "Colin Trevorrow", genero: "Aventuras", año: 2015},
    {id: 11, titulo: "Jumanji: Bienvenidos a la Jungla", director: "Jake Kasdan", genero: "Aventuras", año: 2017},
    {id: 12, titulo: "Paddington 2", director: "Paul King", genero: "Aventuras", año: 2017},
    {id: 13, titulo: "Guardianes de la Galaxia", director: "James Gunn", genero: "Aventuras", año: 2014},
    {id: 40, titulo: "El Renacido (The Revenant)", director: "Alejandro G. Iñárritu", genero: "Aventuras", año: 2015},
    
    // Bélico (4 películas)
    {id: 14, titulo: "1917", director: "Sam Mendes", genero: "Bélico", año: 2019},
    {id: 15, titulo: "Dunkerque", director: "Christopher Nolan", genero: "Bélico", año: 2017},
    {id: 16, titulo: "La Mujer Rey", director: "Gina Prince-Bythewood", genero: "Bélico", año: 2022},
    {id: 17, titulo: "Jojo Rabbit", director: "Taika Waititi", genero: "Bélico", año: 2019},
    
    // Biográfico (5 películas)
    {id: 18, titulo: "Oppenheimer", director: "Christopher Nolan", genero: "Biográfico", año: 2023},
    {id: 19, titulo: "Bohemian Rhapsody", director: "Bryan Singer", genero: "Biográfico", año: 2018},
    {id: 20, titulo: "El Irlandés", director: "Martin Scorsese", genero: "Biográfico", año: 2019},
    {id: 21, titulo: "Ford contra Ferrari", director: "James Mangold", genero: "Biográfico", año: 2019},
    {id: 38, titulo: "El Hombre que Conocía el Infinito", director: "Matt Brown", genero: "Biográfico", año: 2015},
    
    // Ciencia ficción (5 películas)
    {id: 22, titulo: "Dune (Parte Uno)", director: "Denis Villeneuve", genero: "Ciencia ficción", año: 2021},
    {id: 23, titulo: "Interstellar", director: "Christopher Nolan", genero: "Ciencia ficción", año: 2014},
    {id: 24, titulo: "Llegada", director: "Denis Villeneuve", genero: "Ciencia ficción", año: 2016},
    {id: 25, titulo: "The Martian (Marte)", director: "Ridley Scott", genero: "Ciencia ficción", año: 2015},
    {id: 26, titulo: "El Origen (Inception)", director: "Christopher Nolan", genero: "Ciencia ficción", año: 2010},
    
    // Comedia (6 películas)
    {id: 27, titulo: "¡Que Viva México!", director: "Luis Estrada", genero: "Comedia", año: 2023},
    {id: 28, titulo: "Gente que viene y bah", director: "Patricia Font", genero: "Comedia", año: 2019},
    {id: 29, titulo: "La Gran Aventura Lego", director: "Phil Lord, Christopher Miller", genero: "Comedia", año: 2014},
    {id: 30, titulo: "Zombieland: Mata y Remata", director: "Ruben Fleischer", genero: "Comedia", año: 2019},
    {id: 31, titulo: "La La Land", director: "Damien Chazelle", genero: "Comedia", año: 2016},
    {id: 39, titulo: "¿Y Dónde Están las Rubias?", director: "Keenen Ivory Wayans", genero: "Comedia", año: 2013},
    
    // Documental (4 películas)
    {id: 32, titulo: "Free Solo", director: "Elizabeth Chai Vasarhelyi, Jimmy Chin", genero: "Documental", año: 2018},
    {id: 33, titulo: "Mi Maestro el Pulpo", director: "Pippa Ehrlich, James Reed", genero: "Documental", año: 2020},
    {id: 34, titulo: "The Social Dilemma", director: "Jeff Orlowski", genero: "Documental", año: 2020},
    {id: 35, titulo: "El Último Baile", director: "Jason Hehir", genero: "Documental", año: 2020}
];

// ========== ALGORITMO DE RECOMENDACIÓN ==========

// Función principal que se ejecuta al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Página de recomendaciones cargada');
    
    // Configurar eventos (logout y exportación CSV)
    configurarEventos();
    
    // Mostrar nombre de usuario en el navbar
    mostrarNombreUsuario();
    
    // Generar recomendaciones iniciales
    generarRecomendaciones();
});

// Configurar eventos de la página
function configurarEventos() {
    // Botón de logout - confirmar antes de cerrar sesión
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault(); // Evita que el enlace navegue inmediatamente
            
            // Confirmar con el usuario antes de cerrar sesión
            if (confirm('¿Estás seguro que deseas cerrar sesión?')) {
                // Mantener datos del usuario pero marcar como no logueado
                const usuario = JSON.parse(localStorage.getItem('currentUser'));
                if (usuario) {
                    usuario.isLoggedIn = false; // Cambiar estado de sesión
                    localStorage.setItem('currentUser', JSON.stringify(usuario));
                }
                // Redirigir a página de login
                window.location.href = 'login.html';
            }
        });
    }
    
    // Configurar botón de exportación CSV
    configurarExportacionCSV();
}

// Mostrar nombre de usuario en el header
function mostrarNombreUsuario() {
    const usuario = obtenerUsuarioActual(); // Obtener datos del usuario logueado
    if (usuario && usuario.nombre) {
        const saludoElement = document.getElementById('saludo-usuario');
        if (saludoElement) {
            // Actualizar HTML con nombre personalizado
            saludoElement.innerHTML = `<i class="fa-solid fa-user"></i> ¡Hola, ${usuario.nombre}!`;
        }
    }
}

// Obtener usuario actual del localStorage
function obtenerUsuarioActual() {
    try {
        const usuarioJSON = localStorage.getItem('currentUser');
        if (!usuarioJSON) {
            console.warn('⚠️ No hay usuario logueado');
            return null; // No hay usuario en sesión
        }
        return JSON.parse(usuarioJSON); // Convertir de JSON a objeto
    } catch (error) {
        console.error('❌ Error al obtener usuario:', error);
        return null; // Manejo de errores
    }
}

// ALGORITMO DE RECOMENDACIÓN (SIMPLIFICADO Y FUNCIONAL)
function generarRecomendaciones() {
    console.log('🎬 Iniciando algoritmo de recomendación...');
    
    // 1. Obtener usuario actual
    const usuario = obtenerUsuarioActual();
    if (!usuario) {
        // Si no hay usuario, mostrar mensaje específico
        mostrarSinRecomendaciones('Inicia sesión para ver recomendaciones');
        return; // Detener ejecución
    }
    
    // 2. Mostrar estado de carga (feedback visual)
    document.getElementById('infoRecomendaciones').innerHTML = 
        '<i class="fas fa-spinner fa-spin"></i> Analizando tus preferencias...';
    
    // 3. Limpiar contenedor anterior y ocultar mensaje de "sin recomendaciones"
    document.getElementById('contenedorRecomendaciones').innerHTML = '';
    document.getElementById('sinRecomendaciones').style.display = 'none';
    
    // 4. Obtener películas relevantes (calificación ≥4)
    const peliculasRelevantes = obtenerPeliculasRelevantes(usuario);
    
    // 5. Si no hay películas relevantes, mostrar mensaje y gráficos
    if (peliculasRelevantes.length === 0) {
        mostrarSinRecomendaciones('Califica películas con 4 o 5 estrellas para recibir recomendaciones');
        inicializarGraficos(); // Mostrar gráficos aunque no haya recomendaciones
        return;
    }
    
    // 6. Contar frecuencia de géneros en películas relevantes
    const perfilGeneros = contarGeneros(peliculasRelevantes);
    
    // 7. Obtener películas que el usuario NO ha visto/calificado
    const peliculasNoVistas = obtenerPeliculasNoVistas(usuario);
    
    // 8. Si ya vio todas las películas, mostrar mensaje
    if (peliculasNoVistas.length === 0) {
        mostrarSinRecomendaciones('¡Ya has calificado todas las películas disponibles!');
        inicializarGraficos();
        return;
    }
    
    // 9. Calcular TOP 5 recomendaciones (SIEMPRE 5)
    const top5Recomendaciones = calcularTop5Recomendaciones(peliculasNoVistas, perfilGeneros);
    
    // 10. Mostrar resultados
    if (top5Recomendaciones.length > 0) {
        mostrarRecomendaciones(top5Recomendaciones, perfilGeneros);
    } else {
        mostrarSinRecomendaciones('No hay películas que coincidan con tus géneros favoritos');
    }
    
    // 11. Inicializar gráficos (SIEMPRE se muestran, haya o no recomendaciones)
    inicializarGraficos();
}

// Paso 1: Obtener películas relevantes (calificación ≥4)
function obtenerPeliculasRelevantes(usuario) {
    const relevantes = []; // Array para almacenar películas relevantes
    
    // Verificar si el usuario tiene películas registradas
    if (!usuario.peliculas) return relevantes; // Si no tiene, retornar array vacío
    
    // Recorrer todas las películas del usuario
    for (const [id, datos] of Object.entries(usuario.peliculas)) {
        const idNum = parseInt(id); // Convertir ID a número
        const pelicula = peliculas.find(p => p.id === idNum); // Buscar película en catálogo
        
        // Si la película existe y tiene calificación ≥4, agregarla a relevantes
        if (pelicula && datos.calificacion && datos.calificacion >= 4) {
            relevantes.push({
                ...pelicula, // Copiar todas las propiedades de la película
                calificacion: datos.calificacion // Agregar calificación del usuario
            });
        }
    }
    
    return relevantes;
}

// Paso 2: Contar frecuencia de géneros en películas relevantes
function contarGeneros(peliculasRelevantes) {
    const contador = {}; // Objeto para contar géneros
    
    // Recorrer películas relevantes y contar géneros
    peliculasRelevantes.forEach(pelicula => {
        if (pelicula.genero) {
            // Incrementar contador para este género
            contador[pelicula.genero] = (contador[pelicula.genero] || 0) + 1;
        }
    });
    
    return contador; // Ejemplo: { "Acción": 3, "Animación": 2 }
}

// Paso 3: Obtener películas NO vistas/calificadas por el usuario
function obtenerPeliculasNoVistas(usuario) {
    // Si el usuario no tiene películas registradas, todas están disponibles
    if (!usuario.peliculas) return [...peliculas]; // Copia del array completo
    
    // Filtrar películas que el usuario NO ha calificado
    return peliculas.filter(pelicula => {
        const idStr = pelicula.id.toString(); // Convertir ID a string para comparar
        // No vista si no existe en usuario.peliculas
        return !usuario.peliculas[idStr];
    });
}

// Paso 4: Calcular TOP 5 recomendaciones (SIEMPRE devuelve 5 películas)
function calcularTop5Recomendaciones(peliculasNoVistas, perfilGeneros) {
    // 1. Calcular puntaje para cada película no vista
    const recomendacionesConPuntaje = peliculasNoVistas.map(pelicula => {
        let puntaje = 0; // Puntaje inicial
        
        // Sumar puntos por género coincidente con perfil del usuario
        if (pelicula.genero && perfilGeneros[pelicula.genero]) {
            puntaje = perfilGeneros[pelicula.genero]; // Puntaje = frecuencia del género
        }
        
        return {
            ...pelicula, // Copiar propiedades de la película
            puntaje: puntaje,
            generosCoincidentes: pelicula.genero && perfilGeneros[pelicula.genero] ? [pelicula.genero] : []
        };
    });
    
    // 2. Filtrar solo las que tienen puntaje > 0 (géneros coincidentes)
    const recomendacionesValidas = recomendacionesConPuntaje.filter(r => r.puntaje > 0);
    
    // 3. Ordenar por puntaje descendente (mayor puntaje primero)
    recomendacionesValidas.sort((a, b) => b.puntaje - a.puntaje);
    
    // ========================================================
    // ESTRATEGIA CLAVE: GARANTIZAR SIEMPRE 5 RECOMENDACIONES
    // ========================================================
    
    let resultado = []; // Array final de 5 recomendaciones
    
    // CASO 1: Hay al menos 5 películas con puntaje > 0
    if (recomendacionesValidas.length >= 5) {
        resultado = recomendacionesValidas.slice(0, 5); // Tomar las 5 mejores
    } 
    // CASO 2: Hay menos de 5 con puntaje > 0
    else {
        // 2a. Agregar todas las que tienen puntaje > 0
        resultado = [...recomendacionesValidas];
        
        // 2b. Obtener géneros favoritos del usuario
        const generosUsuario = Object.keys(perfilGeneros);
        
        // Completar con películas del mismo género (puntaje bajo)
        if (generosUsuario.length > 0) {
            const peliculasMismoGenero = peliculasNoVistas
                .filter(p => 
                    !resultado.some(r => r.id === p.id) && // No esté ya en resultado
                    generosUsuario.includes(p.genero) // Sea de un género favorito
                )
                .map(p => ({
                    ...p,
                    puntaje: 0.5, // Puntaje bajo
                    generosCoincidentes: [p.genero]
                }));
            
            // Agregar hasta completar 5
            const espacioRestante = 5 - resultado.length;
            resultado = [...resultado, ...peliculasMismoGenero.slice(0, espacioRestante)];
        }
        
        // 2c. Si aún no tenemos 5, agregar películas aleatorias
        if (resultado.length < 5) {
            const peliculasRestantes = peliculasNoVistas
                .filter(p => !resultado.some(r => r.id === p.id)) // No repetidas
                .map(p => ({
                    ...p,
                    puntaje: 0.1, // Puntaje mínimo
                    generosCoincidentes: []
                }));
            
            // Mezclar aleatoriamente y agregar
            const peliculasAleatorias = peliculasRestantes.sort(() => Math.random() - 0.5);
            const espacioFinal = 5 - resultado.length;
            resultado = [...resultado, ...peliculasAleatorias.slice(0, espacioFinal)];
            
            // Reordenar por puntaje (mayor a menor)
            resultado.sort((a, b) => b.puntaje - a.puntaje);
        }
    }
    
    // Asegurar que siempre hay exactamente 5
    return resultado.slice(0, 5);
}

// Paso 5: Mostrar las 5 recomendaciones en la interfaz
function mostrarRecomendaciones(recomendaciones, perfilGeneros) {
    const contenedor = document.getElementById('contenedorRecomendaciones');
    const infoElement = document.getElementById('infoRecomendaciones');
    
    // Actualizar información sobre géneros favoritos
    const generosFavoritos = Object.keys(perfilGeneros);
    infoElement.innerHTML = `
        <i class="fas fa-check-circle" style="color: #4CAF50;"></i> 
        Basado en tus géneros favoritos: <strong>${generosFavoritos.join(', ')}</strong>
    `;
    
    // Crear HTML para cada recomendación (5 tarjetas)
    let html = '';
    
    recomendaciones.forEach((rec, index) => {
        const posicion = index + 1; // 1-5
        
        // Texto explicativo personalizado
        let textoExplicacion = 'Basada en tus preferencias generales';
        if (rec.generosCoincidentes.length > 0) {
            textoExplicacion = `Recomendada por coincidir con el género <strong>${rec.generosCoincidentes.join(', ')}</strong>`;
        }
        
        // Generar nombre de archivo de imagen (formato URL-friendly)
        const nombreImagen = rec.titulo
            .toLowerCase()
            .replace(/[áä]/g, "a")
            .replace(/[éë]/g, "e")
            .replace(/[íï]/g, "i")
            .replace(/[óö]/g, "o")
            .replace(/[úü]/g, "u")
            .replace(/ñ/g, "n")
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-")
            .replace(/^-|-$/g, "");
        
        // Plantilla HTML para cada tarjeta de recomendación
        html += `
            <div class="recommendation-card-simple" data-id="${rec.id}">
                <div class="card-header-simple">
                    <div class="position-badge">${posicion}</div> <!-- Número 1-5 -->
                    <h3 class="movie-title-simple">${rec.titulo}</h3>
                </div>
                
                <div class="card-content-simple">
                    <div class="movie-image-container">
                        <img src="../IMAGENES/${nombreImagen}.jpg" 
                             alt="${rec.titulo}" 
                             class="movie-image"
                             onerror="this.src='https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&h=450&fit=crop'">
                    </div>
                    
                    <div class="movie-info">
                        <div class="movie-director">
                            <i class="fas fa-user-tie"></i>
                            <span><strong>Director:</strong> ${rec.director}</span>
                        </div>
                        
                        <div class="movie-year">
                            <i class="fas fa-calendar-alt"></i>
                            <span><strong>Año:</strong> ${rec.año}</span>
                        </div>
                        
                        <div class="movie-genre-badge">
                            <i class="fas fa-tags"></i>
                            <span class="genre-badge">${rec.genero}</span>
                        </div>
                        
                        <div class="recommendation-explanation-simple">
                            <i class="fas fa-info-circle"></i>
                            ${textoExplicacion}
                        </div>
                        
                        <div class="card-actions-simple">
                            <button class="btn-mark-viewed-simple" onclick="marcarComoVista(${rec.id}, '${rec.titulo.replace(/'/g, "\\'")}')">
                                <i class="fas fa-eye"></i> Marcar como vista
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    contenedor.innerHTML = html; // Insertar HTML en el contenedor
}

// Mostrar mensaje cuando no hay recomendaciones disponibles
function mostrarSinRecomendaciones(mensaje) {
    document.getElementById('infoRecomendaciones').textContent = mensaje;
    document.getElementById('sinRecomendaciones').style.display = 'block'; // Mostrar mensaje de fallback
}

// Función para marcar película como vista (desde botón en tarjeta)
function marcarComoVista(idPelicula, titulo) {
    const usuario = obtenerUsuarioActual();
    if (!usuario) return; // Si no hay usuario, no hacer nada
    
    // Inicializar objeto películas si no existe
    if (!usuario.peliculas) {
        usuario.peliculas = {};
    }
    
    // Marcar película como vista en el perfil del usuario
    usuario.peliculas[idPelicula.toString()] = {
        titulo: titulo,
        vista: true, // Marcar como vista
        fechaAccion: new Date().toISOString() // Fecha actual
    };
    
    // Guardar cambios en localStorage
    localStorage.setItem('currentUser', JSON.stringify(usuario));
    
    // Feedback al usuario
    alert(`✅ "${titulo}" marcada como vista`);
    
    // Animación para remover tarjeta
    const tarjeta = document.querySelector(`.recommendation-card-simple[data-id="${idPelicula}"]`);
    if (tarjeta) {
        tarjeta.classList.add('removing'); // Clase CSS para animación
        
        setTimeout(() => {
            tarjeta.remove(); // Eliminar del DOM
            
            // Verificar si quedan tarjetas
            const tarjetasRestantes = document.querySelectorAll('.recommendation-card-simple').length;
            if (tarjetasRestantes === 0) {
                mostrarSinRecomendaciones('Todas las recomendaciones han sido marcadas como vistas');
            } else {
                // Actualizar contador
                document.getElementById('infoRecomendaciones').innerHTML = 
                    `<i class="fas fa-check-circle" style="color: #4CAF50;"></i> 
                    ${tarjetasRestantes} películas recomendadas restantes`;
            }
            
            // Regenerar recomendaciones después de un segundo
            setTimeout(generarRecomendaciones, 1000);
            
        }, 500); // Esperar medio segundo para animación
    }
}

// Hacer funciones disponibles globalmente (para onclick en HTML)
window.generarRecomendaciones = generarRecomendaciones;
window.marcarComoVista = marcarComoVista;

// ========== FUNCIONES PARA GRÁFICOS CHART.JS ==========

// Función para crear el gráfico de barras por género
function crearGraficoBarrasGeneros() {
    const usuario = obtenerUsuarioActual();
    if (!usuario) return; // No mostrar gráficos si no hay usuario
    
    const ctx = document.getElementById('graficoBarrasGeneros').getContext('2d');
    
    // Obtener datos de películas vistas por género
    const datosGeneros = obtenerDatosGenerosVistos(usuario);
    
    // Configurar colores para los géneros
    const colores = generarColores(datosGeneros.generos.length);
    
    // Crear gráfico de barras con Chart.js
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: datosGeneros.generos, // Eje X: nombres de géneros
            datasets: [{
                label: 'Películas vistas',
                data: datosGeneros.cantidades, // Eje Y: cantidades
                backgroundColor: colores,
                borderColor: colores.map(color => color.replace('0.8', '1')),
                borderWidth: 1,
                borderRadius: 5,
                barPercentage: 0.7,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            // Personalizar texto del tooltip
                            return `${context.label}: ${context.raw} película${context.raw !== 1 ? 's' : ''}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1, // Solo números enteros
                    }
                },
                x: {
                    ticks: {
                        maxRotation: 45 // Rotar etiquetas si son largas
                    }
                }
            },
            animation: {
                duration: 1500, // Animación suave
                easing: 'easeOutQuart'
            }
        }
    });
}

// Función para crear el gráfico de dona de estados
function crearGraficoDonaEstado() {
    const usuario = obtenerUsuarioActual();
    if (!usuario) return;
    
    const ctx = document.getElementById('graficoDonaEstado').getContext('2d');
    
    // Obtener datos de estados (vistas, no vistas, favoritas)
    const datosEstado = obtenerDatosEstados(usuario);
    
    // Configuración de colores
    const colores = [
        'rgba(76, 175, 80, 0.8)',   // Verde para vistas
        'rgba(33, 150, 243, 0.8)',  // Azul para no vistas
        'rgba(255, 193, 7, 0.8)'    // Amarillo para favoritas
    ];
    
    // Crear gráfico de dona
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Vistas', 'No vistas', 'Favoritas'],
            datasets: [{
                data: datosEstado,
                backgroundColor: colores,
                borderColor: colores.map(color => color.replace('0.8', '1')),
                borderWidth: 2,
                hoverOffset: 15 // Efecto hover
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '60%', // Grosor del anillo
            plugins: {
                legend: {
                    position: 'bottom',
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            // Mostrar porcentaje en tooltip
                            const total = datosEstado.reduce((a, b) => a + b, 0);
                            const porcentaje = ((context.raw / total) * 100).toFixed(1);
                            return `${context.label}: ${context.raw} (${porcentaje}%)`;
                        }
                    }
                }
            },
            animation: {
                animateScale: true,
                animateRotate: true,
                duration: 2000
            }
        }
    });
}

// Función auxiliar: Obtener datos de películas vistas por género
function obtenerDatosGenerosVistos(usuario) {
    const generosContador = {}; // Objeto para contar géneros
    
    if (usuario.peliculas) {
        // Recorrer películas del usuario
        Object.values(usuario.peliculas).forEach(pelicula => {
            // Solo contar películas marcadas como vistas
            if (pelicula.vista) {
                const peliculaOriginal = peliculas.find(p => p.titulo === pelicula.titulo);
                if (peliculaOriginal && peliculaOriginal.genero) {
                    // Incrementar contador para este género
                    generosContador[peliculaOriginal.genero] = (generosContador[peliculaOriginal.genero] || 0) + 1;
                }
            }
        });
    }
    
    // Ordenar por cantidad descendente
    const generosOrdenados = Object.entries(generosContador)
        .sort((a, b) => b[1] - a[1]); // Ordenar de mayor a menor
    
    return {
        generos: generosOrdenados.map(([genero]) => genero), // Solo nombres
        cantidades: generosOrdenados.map(([, cantidad]) => cantidad) // Solo cantidades
    };
}

// Función auxiliar: Obtener datos de estados (vistas, no vistas, favoritas)
function obtenerDatosEstados(usuario) {
    let vistas = 0;
    let favoritas = 0;
    
    if (usuario.peliculas) {
        // Contar películas vistas y favoritas
        Object.values(usuario.peliculas).forEach(pelicula => {
            if (pelicula.vista) vistas++;
            if (pelicula.favorita) favoritas++;
        });
    }
    
    const totalPeliculas = peliculas.length; // Total en catálogo (40)
    const noVistas = totalPeliculas - vistas; // Calculadas por diferencia
    
    return [vistas, noVistas, favoritas];
}

// Función auxiliar: Generar colores para los géneros
function generarColores(cantidad) {
    // Paleta de colores predefinida
    const coloresBase = [
        'rgba(255, 99, 132, 0.8)',   // Rojo
        'rgba(54, 162, 235, 0.8)',   // Azul
        'rgba(255, 206, 86, 0.8)',   // Amarillo
        'rgba(75, 192, 192, 0.8)',   // Verde agua
        'rgba(153, 102, 255, 0.8)',  // Violeta
        'rgba(255, 159, 64, 0.8)',   // Naranja
        'rgba(199, 199, 199, 0.8)',  // Gris
        'rgba(83, 102, 255, 0.8)',   // Azul índigo
        'rgba(40, 159, 64, 0.8)',    // Verde oscuro
        'rgba(210, 105, 30, 0.8)',   // Chocolate
    ];
    
    // Si necesitamos más colores que los base, generamos aleatorios
    if (cantidad <= coloresBase.length) {
        return coloresBase.slice(0, cantidad); // Tomar primeros N colores
    }
    
    // Generar colores aleatorios para géneros adicionales
    const colores = [...coloresBase];
    for (let i = coloresBase.length; i < cantidad; i++) {
        colores.push(`rgba(${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, ${Math.floor(Math.random() * 255)}, 0.8)`);
    }
    
    return colores;
}

// Función para inicializar todos los gráficos
function inicializarGraficos() {
    console.log('📊 Inicializando gráficos...');
    
    // Destruir gráficos existentes si los hay (para evitar duplicados)
    if (window.graficoBarras) window.graficoBarras.destroy();
    if (window.graficoDona) window.graficoDona.destroy();
    
    // Crear nuevos gráficos
    crearGraficoBarrasGeneros();
    crearGraficoDonaEstado();
    
    console.log('✅ Gráficos inicializados correctamente');
}

// ========== FUNCIÓN PARA EXPORTAR DATOS EN CSV ==========

// Configurar evento para el botón de exportación CSV
function configurarExportacionCSV() {
    const btnExportar = document.getElementById('btnExportarCSV');
    if (btnExportar) {
        btnExportar.addEventListener('click', exportarHistorialCSV);
    }
}

// Función principal para exportar historial a CSV
function exportarHistorialCSV() {
    console.log('📤 Iniciando exportación de historial...');
    
    const usuario = obtenerUsuarioActual();
    if (!usuario) {
        mostrarMensaje('❌ Debes iniciar sesión para exportar tu historial', 'error');
        return;
    }
    
    // Deshabilitar botón durante la exportación (feedback visual)
    const btnExportar = document.getElementById('btnExportarCSV');
    const originalText = btnExportar.innerHTML;
    btnExportar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generando CSV...';
    btnExportar.disabled = true;
    
    try {
        // 1. Obtener datos del usuario para CSV
        const datosCSV = obtenerDatosParaCSV(usuario);
        
        // 2. Verificar si hay datos para exportar
        if (datosCSV.length === 0) {
            mostrarMensaje('📭 No tienes películas en tu historial para exportar', 'info');
            return;
        }
        
        // 3. Generar contenido CSV
        const csvContent = generarContenidoCSV(datosCSV);
        
        // 4. Crear y descargar archivo
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        
        // Nombre del archivo con fecha y nombre de usuario
        const fecha = new Date().toISOString().split('T')[0]; // YYYY-MM-DD
        const nombreArchivo = `historial_${usuario.nombre}_${fecha}.csv`;
        
        link.setAttribute('href', url);
        link.setAttribute('download', nombreArchivo);
        link.style.visibility = 'hidden';
        
        // Descargar archivo
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url); // Liberar memoria
        
        // 5. Mostrar mensaje de éxito
        mostrarMensaje('✅ Historial exportado exitosamente!', 'success');
        
        // 6. Mostrar vista previa de datos exportados
        mostrarVistaPrevia(datosCSV);
        
    } catch (error) {
        console.error('❌ Error al exportar CSV:', error);
        mostrarMensaje('❌ Error al exportar el historial', 'error');
    } finally {
        // Restaurar botón después de 1 segundo
        setTimeout(() => {
            btnExportar.innerHTML = originalText;
            btnExportar.disabled = false;
        }, 1000);
    }
}

// Obtener datos formateados para CSV
function obtenerDatosParaCSV(usuario) {
    const datos = [];
    
    // Recorrer todas las películas del catálogo
    peliculas.forEach(pelicula => {
        // Verificar si el usuario tiene datos de esta película
        const infoUsuario = usuario.peliculas ? usuario.peliculas[pelicula.id.toString()] : null;
        
        // Determinar estado de la película para este usuario
        let estado = 'pendiente'; // Por defecto
        let calificacion = '';
        
        if (infoUsuario) {
            if (infoUsuario.favorita) {
                estado = 'favorita';
            } else if (infoUsuario.vista) {
                estado = 'vista';
            }
            
            // Obtener calificación si existe
            if (infoUsuario.calificacion && infoUsuario.calificacion > 0) {
                calificacion = infoUsuario.calificacion;
            }
        }
        
        // Agregar objeto con datos formateados
        datos.push({
            titulo: pelicula.titulo,
            director: pelicula.director,
            genero: pelicula.genero,
            estado: estado,
            calificacion: calificacion || 'No calificada',
            año: pelicula.año,
            id: pelicula.id
        });
    });
    
    // Ordenar por estado (favoritas → vistas → pendientes) y luego por título
    const ordenEstados = { 'favorita': 1, 'vista': 2, 'pendiente': 3 };
    datos.sort((a, b) => {
        if (ordenEstados[a.estado] !== ordenEstados[b.estado]) {
            return ordenEstados[a.estado] - ordenEstados[b.estado]; // Orden por estado
        }
        return a.titulo.localeCompare(b.titulo); // Orden alfabético
    });
    
    return datos;
}

// Generar contenido CSV con formato adecuado
function generarContenidoCSV(datos) {
    // 1. Cabeceras del CSV
    const cabeceras = [
        'Título',
        'Director',
        'Género',
        'Estado',
        'Calificación',
        'Año',
        'ID_Pelicula'
    ];
    
    // 2. Crear array de líneas CSV
    const lineas = [cabeceras.join(',')]; // Primera línea: cabeceras
    
    // 3. Agregar cada fila de datos
    datos.forEach(item => {
        const fila = [
            escapeCSV(item.titulo),     // Escapar comas y comillas
            escapeCSV(item.director),
            escapeCSV(item.genero),
            escapeCSV(item.estado),
            item.calificacion,          // Número, no necesita escape
            item.año,
            item.id
        ];
        lineas.push(fila.join(',')); // Unir con comas
    });
    
    // 4. Agregar sección de resumen
    lineas.push(''); // Línea en blanco
    lineas.push('# Resumen de estados');
    
    // Contar películas por estado
    const conteoEstados = datos.reduce((acc, item) => {
        acc[item.estado] = (acc[item.estado] || 0) + 1;
        return acc;
    }, {});
    
    // Agregar estadísticas
    lineas.push(`Favoritas,${conteoEstados.favorita || 0}`);
    lineas.push(`Vistas,${conteoEstados.vista || 0}`);
    lineas.push(`Pendientes,${conteoEstados.pendiente || 0}`);
    lineas.push(`Total,${datos.length}`);
    
    // 5. Agregar metadatos
    lineas.push('');
    lineas.push(`# Fecha de exportación,${new Date().toLocaleString()}`);
    lineas.push(`# Usuario,${obtenerUsuarioActual().nombre}`);
    lineas.push(`# Total de películas en catálogo,${peliculas.length}`);
    
    return lineas.join('\n'); // Unir todas las líneas con saltos de línea
}

// Escapar campos CSV (manejo de comas, comillas y saltos de línea)
function escapeCSV(texto) {
    if (!texto) return '""'; // Campo vacío
    
    // Si el texto contiene caracteres especiales, rodearlo con comillas
    if (texto.includes(',') || texto.includes('"') || texto.includes('\n')) {
        return '"' + texto.replace(/"/g, '""') + '"'; // Doblar comillas internas
    }
    
    return texto; // Texto simple, no necesita escape
}

// Mostrar mensaje de confirmación/error en la interfaz
function mostrarMensaje(texto, tipo = 'success') {
    const mensaje = document.createElement('div');
    mensaje.className = `mensaje-exportacion ${tipo}`;
    
    // Icono según tipo de mensaje
    const icono = tipo === 'success' ? 'check-circle' : 
                 tipo === 'error' ? 'exclamation-circle' : 'info-circle';
    
    mensaje.innerHTML = `
        <i class="fas fa-${icono}"></i>
        ${texto}
    `;
    
    document.body.appendChild(mensaje);
    
    // Auto-eliminar después de 3 segundos
    setTimeout(() => {
        if (mensaje.parentNode) {
            mensaje.remove();
        }
    }, 3000);
}

// Mostrar vista previa de los datos exportados (primeras 10 filas)
function mostrarVistaPrevia(datos) {
    // Remover vista previa anterior si existe
    const previaAnterior = document.getElementById('vista-previa-exportacion');
    if (previaAnterior) {
        previaAnterior.remove();
    }
    
    // Crear contenedor
    const contenedor = document.createElement('div');
    contenedor.id = 'vista-previa-exportacion';
    contenedor.className = 'preview-table-container';
    
    // Crear tabla HTML
    let html = `
        <table class="preview-table">
            <thead>
                <tr>
                    <th>Título</th>
                    <th>Director</th>
                    <th>Género</th>
                    <th>Estado</th>
                    <th>Calificación</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    // Mostrar solo las primeras 10 filas para vista previa
    const datosPreview = datos.slice(0, 10);
    
    datosPreview.forEach(item => {
        const claseEstado = `status-${item.estado}`;
        const textoEstado = item.estado.charAt(0).toUpperCase() + item.estado.slice(1);
        
        html += `
            <tr>
                <td>${item.titulo}</td>
                <td>${item.director}</td>
                <td>${item.genero}</td>
                <td><span class="status-badge ${claseEstado}">${textoEstado}</span></td>
                <td>${item.calificacion}</td>
            </tr>
        `;
    });
    
    // Si hay más datos, mostrar mensaje
    if (datos.length > 10) {
        html += `
            <tr>
                <td colspan="5" style="text-align: center; font-style: italic; color: #666;">
                    ... y ${datos.length - 10} películas más
                </td>
            </tr>
        `;
    }
    
    html += `
            </tbody>
        </table>
    `;
    
    contenedor.innerHTML = html;
    
    // Insertar después del botón de exportación
    const exportSection = document.querySelector('.export-section');
    exportSection.appendChild(contenedor);
}
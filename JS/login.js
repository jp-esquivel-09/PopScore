// CAPTURAR EL FORMULARIO DE LOGIN POR SU ID
const loginForm = document.querySelector('#loginForm')  // Selector del formulario con id="loginForm"

// AGREGAR EVENT LISTENER PARA EL EVENTO 'submit' DEL FORMULARIO
loginForm.addEventListener('submit', (e) => {
    // PREVENIR EL COMPORTAMIENTO POR DEFECTO DEL FORMULARIO (recarga de página)
    e.preventDefault()
    
    // OBTENER VALORES DE LOS CAMPOS DEL FORMULARIO
    const nombre = document.querySelector('#name').value  // Input con id="name" (Nombre del usuario)
    const id = document.querySelector('#identification').value  // Input con id="identification" (Identificación del usuario)
    
    // OBTENER USUARIOS REGISTRADOS DEL LOCALSTORAGE O INICIALIZAR ARRAY VACÍO
    const Users = JSON.parse(localStorage.getItem('users')) || []  // Si no hay usuarios, array vacío
    
    // BUSCAR USUARIO VÁLIDO COMBINANDO NOMBRE E IDENTIFICACIÓN
    const validUser = Users.find(user => 
        user.nombre === nombre && user.identificacion === id  // Doble verificación
    )
    
    // SI NO SE ENCUENTRA USUARIO VÁLIDO, MOSTRAR ERROR
    if (!validUser) {
        return alert('Usuario y/o identificación incorrectos!')  // Mensaje genérico por seguridad
    }
    
    // GUARDAR SESIÓN DEL USUARIO EN LOCALSTORAGE (autenticación exitosa)
    localStorage.setItem('currentUser', JSON.stringify({
        nombre: validUser.nombre,           // Nombre del usuario autenticado
        identificacion: validUser.identificacion,  // Identificación (única)
        isLoggedIn: true                    // Bandera para verificar estado de sesión
    }))
    
    // MOSTRAR MENSAJE DE BIENVENIDA PERSONALIZADO
    alert(`Bienvenida/o ${validUser.nombre}`)  // Template literal para nombre dinámico
    
    // REDIRIGIR AL DASHBOARD (página principal de usuario logueado)
    window.location.href = 'dashboard.html'  // Ruta relativa - mismo directorio
})
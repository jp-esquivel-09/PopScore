// CAPTURAR EL FORMULARIO DE REGISTRO POR SU ID
const signupForm = document.querySelector('#signupForm')  // Selector del formulario con id="signupForm"

// AGREGAR EVENT LISTENER PARA EL EVENTO 'submit' DEL FORMULARIO
signupForm.addEventListener('submit', (e) => {  // 'e' es el objeto evento del submit
    // PREVENIR EL COMPORTAMIENTO POR DEFECTO DEL FORMULARIO (recarga de página)
    e.preventDefault()
    
    // OBTENER VALORES DE LOS CAMPOS DEL FORMULARIO
    const nombre = document.querySelector('#name').value  // Input con id="name" (Nombre del usuario)
    const id = document.querySelector('#ID').value        // Input con id="ID" (Identificación)
    
    // OBTENER USUARIOS REGISTRADOS DEL LOCALSTORAGE O INICIALIZAR ARRAY VACÍO
    const Users = JSON.parse(localStorage.getItem('users')) || []  // Si no hay datos, crea array vacío
    
    // VERIFICAR SI EL USUARIO YA ESTÁ REGISTRADO (por identificación)
    const isUserRegistered = Users.find(user => user.id === id)  // Busca coincidencia de ID
    if(isUserRegistered){
        // SI YA EXISTE, MUESTRA ALERTA Y DETIENE EL REGISTRO
        return alert ('El usuario ya esta registrado')  // NOTA: "esta" debería ser "está"
    }
    
    // AGREGAR NUEVO USUARIO AL ARRAY DE USUARIOS
    Users.push({nombre: nombre, identificacion: id})  // NOTA: Propiedad inconsistente - debería ser "id" en lugar de "identificacion"
    
    // GUARDAR ARRAY ACTUALIZADO EN LOCALSTORAGE (convertido a string JSON)
    localStorage.setItem('users', JSON.stringify(Users))
    
    // MOSTRAR CONFIRMACIÓN DE REGISTRO EXITOSO
    alert('Registro exitoso')
    
    // REDIRIGIR AL DASHBOARD DESPUÉS DEL REGISTRO
    window.location.href = '../PAGINAS/dashboard.html'  // Ruta relativa al archivo actual
})
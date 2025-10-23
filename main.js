//seleccionar el formulario 
const formulario = document.querySelector('#formulario');
if (formulario) {
    formulario.addEventListener('submit', (event) => {
        //evitar que el formulario se envie 
        event.preventDefault();
        //obtener los valores de mi formulario
        const nombre = document.querySelector('#nombre').value;
        const email = document.querySelector('#email').value;
        const mensaje = document.querySelector('#mensaje').value;
        const contacto = document.querySelector('#telefono').value;
        const nacionalidad = document.querySelector('#nacionalidad').value;

        //validar que los campos no esten vacios 
        if (nombre === '' || email === '' || mensaje === '' || contacto === '' || nacionalidad === '') {
            mostrarAlerta('Todos los campos son obligatorios', true);
            return;
        }
        //imprimir los valores en la consola
        console.log('Nombre:', nombre);
        console.log('Email:', email);
        console.log('Mensaje:', mensaje);
        console.log('Contacto:', contacto);
        console.log('Nacionalidad:', nacionalidad);

        alert("Hola " + nombre + ", gracias por contactarnos. Hemos recibido tu mensaje y nos pondremos en contacto contigo a la brevedad.");
    });
} else {
    console.error("No se pudo encontrar el formulario con el ID #formulario");
}
                                                                                                                                      
                
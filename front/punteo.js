document.addEventListener('DOMContentLoaded', () =>{

const form = document.getElementById('userForm_punteo');
const punteoInput = document.getElementById('punteo');
const correoInput = document.getElementById('correo');

const errorPunteo = document.getElementById('error-punteo');
const errorCorreo = document.getElementById('error-correo');

const punteoRegex = /^[0-9]+$/;
const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


function mostrarError(input, span, mensaje) {
        input.classList.add('invalido'); 
        span.textContent = mensaje;
        span.style.display = 'block';
    }

    function ocultarError(input, span) {
        input.classList.remove('invalido');
        span.textContent = '';
        span.style.display = 'none';
    }
    function validarFormulario() {
        let esValido = true; 
        const punteo = punteoInput.value.trim();
        const correo = correoInput.value.trim();

        if (correo === '' || !correoRegex.test(correo)) {
            mostrarError(correoInput, errorCorreo, 'Ingresa un formato de correo válido (ej: correo@dominio.com).');
            esValido = false;
        } else {
            ocultarError(correoInput, errorCorreo);
        }

        if (punteo === '' || !punteoRegex.test(punteo)){
            if(punteo >= 0 && punteo <=100 ){
                mostrarError(punteoInput, errorPunteo, 'Debe de ingresar un número entre el rango de 0 a 100');
                esValido=false
            }
            else{
                ocultarError(punteoInput, errorPunteo);
            }
        }
        return esValido;
    }

    form.addEventListener('submit', (evento) => {
        evento.preventDefault(); 
        
        console.log("Validando formulario...");
        
        if (validarFormulario()) {
            console.log("¡Validación exitosa! Enviando al servidor...");
            
            enviarDatosAlServidor();
        } else {
            console.log("Validación fallida. Revisa los campos.");
        }
    });

    async function enviarDatosAlServidor() {
        const btnIngresar = document.getElementById('btn-ingresar');
        const mensajeExito = document.getElementById('mensaje-exito');
        const mensajeErrorGlobal = document.getElementById('error-global') || 
                                   document.createElement('span'); 
        
        if (!document.getElementById('error-global')) {
            mensajeErrorGlobal.id = 'error-global';
            mensajeErrorGlobal.classList.add('error-texto');
            btnIngresar.parentNode.insertBefore(mensajeErrorGlobal, btnIngresar);
        }

        mensajeExito.style.display = 'none'; 
        mensajeErrorGlobal.style.display = 'none';

        btnIngresar.disabled = true;
        btnIngresar.textContent = 'Enviando...';



const datosPunteo = {
            punteo: punteoInput.value.trim(),
            correo: correoInput.value.trim()
        };
        try {
            const respuesta = await fetch('http://localhost:3000/ingresar_punteo', { 
                method: 'POST', 
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datosPunteo) 
            });

            const resultado = await respuesta.json();

            if (respuesta.ok) { 
                mensajeExito.textContent = `¡Registro exitoso! ID de usuario: ${resultado.idUsuario}`;
                mensajeExito.style.display = 'block';
                form.reset(); 
                edadSpan.textContent = '0'; 
                
            } else if (respuesta.status === 403) { 
                mensajeErrorGlobal.textContent = resultado.detalle;
                mensajeErrorGlobal.style.display = 'block';
                mensajeErrorGlobal.style.color = 'red';

            } else {
                mensajeErrorGlobal.textContent = `Error: ${resultado.error}. Detalle: ${resultado.detalle || 'Consulte la consola.'}`;
                mensajeErrorGlobal.style.display = 'block';
                mensajeErrorGlobal.style.color = 'red';
            }

        } catch (error) {
            console.error('Error de red con fetch:', error);
            mensajeErrorGlobal.textContent = 'Error de conexión. No se pudo contactar al servidor.';
            mensajeErrorGlobal.style.display = 'block';
            mensajeErrorGlobal.style.color = 'red';
        } finally {
            btnEnviar.disabled = false;
            btnEnviar.textContent = 'Enviar Datos';
        }
    }
});

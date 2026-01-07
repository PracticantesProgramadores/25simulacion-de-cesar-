document.addEventListener('DOMContentLoaded', () => {
    // Elementos
    const inicio = document.getElementById('inicio');
    const instrucciones = document.getElementById('instrucciones');
    const ruleta = document.getElementById('ruleta');
    const respuesta = document.getElementById('respuesta');
    const final = document.getElementById('final');

    const btnJugar = document.getElementById('btnJugar');
    const btnInstrucciones = document.getElementById('btnInstrucciones');
    const btnVolverInicio = document.getElementById('btnVolverInicio');
    const btnGirar = document.getElementById('btnGirar');
    const btnValidar = document.getElementById('btnValidar');
    const btnReiniciar = document.getElementById('btnReiniciar');
    const btnTerminarPartida = document.getElementById('btnTerminarPartida');

    const letraSeleccionada = document.getElementById('letraSeleccionada');
    const conceptoInput = document.getElementById('conceptoInput');
    const mensajeValidacion = document.getElementById('mensajeValidacion');
    const tiempoRestante = document.getElementById('tiempoRestante');
    const puntajeTotal = document.getElementById('puntajeTotal');
    const listaConceptos = document.getElementById('listaConceptos');

    // Variables de juego
    let conceptosUsados = [];
    let errores = [];
    let puntaje = 0;
    let temporizadorInterval;
    let anguloActual = 0;
    let primeraRespuesta = false;

    // Lista de conceptos válidos expandida
    const conceptosValidos = {
        'A': ['Átomo', 'Atmósfera', 'Aire', 'Agua', 'ADN', 'Astronomía', 'Animales', 'Alimentación', 'Adaptación', 'Aparato digestivo', 'Aparato respiratorio', 'Anfibios', 'Algas', 'Ácido', 'Aleación'],
        'B': ['Biología', 'Biodiversidad', 'Biosfera', 'Bacterias', 'Biomasa', 'Botánica', 'Brújula', 'Base'],
        'C': ['Célula', 'Cadena alimenticia', 'Clima', 'Cambios químicos', 'Ciclo del agua', 'Cuerpo humano', 'Cambios físicos', 'Capas de la Tierra', 'Circulación', 'Combustión', 'Calor', 'Cromosoma', 'Condensación', 'Clorofila'],
        'D': ['Digestión', 'Dinámica', 'Densidad', 'Desarrollo humano', 'Diversidad biológica', 'Difusión', 'Descomposición'],
        'E': ['Ecosistema', 'Energía', 'Evolución', 'Electricidad', 'Estados de la materia', 'Estrellas', 'Evaporación', 'Especie', 'Electrón', 'Erosión', 'Enzima'],
        'F': ['Fotosíntesis', 'Fuerza', 'Física', 'Flotación', 'Fusión', 'Fósil', 'Fricción'],
        'G': ['Genética', 'Gravedad', 'Galaxia', 'Galaxias', 'Gases', 'Gen', 'Geología', 'Glaciar'],
        'H': ['Hidrógeno', 'Hábitat', 'Homeostasis', 'Hidrosfera', 'Herbívoro', 'Hongo', 'Hueso'],
        'I': ['Isótopo', 'Imán', 'Inercia', 'Iones', 'Investigación científica', 'Invertebrado', 'Intestino'],
        'J': ['Joule', 'Júpiter'],
        'K': ['Kilogramo', 'Kelvin'],
        'L': ['Luz', 'Luna', 'Leyes del movimiento', 'Líquidos', 'Lava', 'Litosfera'],
        'M': ['Materia', 'Molécula', 'Movimiento', 'Magnetismo', 'Mezclas', 'Masa', 'Metabolismo', 'Mitocondria', 'Mineral', 'Microscopio', 'Mamífero'],
        'N': ['Nervioso', 'Neutrón', 'Naturaleza', 'Nutrientes', 'Neuronas', 'Núcleo', 'Newton', 'Nitrógeno'],
        'O': ['Oxígeno', 'Ondas', 'Órganos', 'Órbita', 'Óvulo', 'Osmosis', 'Organismo'],
        'P': ['Planeta', 'Protón', 'Peso', 'Plantas', 'Presión', 'Propiedades de la materia', 'Pulmón', 'Proteína', 'Precipitación', 'Palanca'],
        'Q': ['Química', 'Química orgánica', 'Queratina'],
        'R': ['Reproducción', 'Reacciones químicas', 'Recursos naturales', 'Respiración', 'Reflejo', 'Reptil', 'Radiación', 'Riñón'],
        'S': ['Sistema solar', 'Sonido', 'Suelo', 'Seres vivos', 'Sistema digestivo', 'Sistema nervioso', 'Sistema respiratorio', 'Sustancias', 'Sólido', 'Sol', 'Sangre'],
        'T': ['Tabla periódica', 'Termodinámica', 'Terremotos', 'Temperatura', 'Tejido', 'Transformación', 'Telescopio'],
        'U': ['Universo', 'Unidades de medida', 'Uranio'],
        'V': ['Velocidad', 'Volcanes', 'Vida', 'Vertebrado', 'Vapor', 'Virus', 'Vacuna'],
        'W': ['Watt'],
        'X': ['Xilema'],
        'Y': ['Yacimiento'],
        'Z': ['Zoología', 'Zinc']
    };

    // Generar ruleta
    const ruletaCirculo = document.getElementById('ruletaCirculo');
    const letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numLetras = letras.length;
    const anguloPorLetra = 360 / numLetras;

    for (let i = 0; i < numLetras; i++) {
        const letraDiv = document.createElement('div');
        letraDiv.className = 'letra';
        letraDiv.textContent = letras[i];
        const angulo = i * anguloPorLetra;
        const rad = (angulo * Math.PI) / 180;
        const x = 200 + 145 * Math.cos(rad);
        const y = 200 + 145 * Math.sin(rad);
        letraDiv.style.left = `${x}px`;
        letraDiv.style.top = `${y}px`;
        ruletaCirculo.appendChild(letraDiv);
    }

    // Navegación
    btnJugar.addEventListener('click', () => {
        inicio.classList.add('oculto');
        ruleta.classList.remove('oculto');
    });

    btnInstrucciones.addEventListener('click', () => {
        inicio.classList.add('oculto');
        instrucciones.classList.remove('oculto');
    });

    btnVolverInicio.addEventListener('click', () => {
        instrucciones.classList.add('oculto');
        inicio.classList.remove('oculto');
    });

    // Girar ruleta
    btnGirar.addEventListener('click', () => {
        btnGirar.disabled = true;
        const giroExtra = -(Math.random() * 360 + 1080);
        anguloActual += giroExtra;
        ruletaCirculo.style.transform = `rotate(${anguloActual}deg)`;

        setTimeout(() => {
            let anguloNormalizado = anguloActual % 360;
            if (anguloNormalizado < 0) anguloNormalizado += 360;
            const indiceLetra = Math.floor(anguloNormalizado / anguloPorLetra) % numLetras;
            const letra = letras[indiceLetra];
            letraSeleccionada.textContent = letra;
            ruleta.classList.add('oculto');
            respuesta.classList.remove('oculto');
            conceptoInput.focus();
            iniciarTemporizador();
            btnGirar.disabled = false;
        }, 3000);
    });

    // Temporizador
    function iniciarTemporizador() {
        let tiempo = 30;
        tiempoRestante.textContent = tiempo;
        temporizadorInterval = setInterval(() => {
            tiempo--;
            tiempoRestante.textContent = tiempo;
            if (tiempo <= 10) {
                tiempoRestante.style.color = '#ff6b6b';
            }
            if (tiempo <= 0) {
                clearInterval(temporizadorInterval);
                validarRespuesta(true);
            }
        }, 1000);
    }

    // Validar respuesta
    btnValidar.addEventListener('click', () => validarRespuesta(false));
    
    conceptoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            validarRespuesta(false);
        }
    });

    function validarRespuesta(tiempoAgotado) {
        clearInterval(temporizadorInterval);
        const concepto = conceptoInput.value.trim();
        const letra = letraSeleccionada.textContent;
        let valido = false;

        if (concepto.toUpperCase().startsWith(letra) && !conceptosUsados.includes(concepto.toLowerCase())) {
            if (conceptosValidos[letra] && conceptosValidos[letra].some(c => c.toLowerCase() === concepto.toLowerCase())) {
                valido = true;
            }
        }

        if (valido) {
            conceptosUsados.push(concepto.toLowerCase());
            puntaje += 10;
            mensajeValidacion.textContent = '¡Correcto! +10 puntos';
            mensajeValidacion.style.color = '#4ade80';
        } else {
            errores.push({letra: letra, concepto: concepto});
            mensajeValidacion.textContent = tiempoAgotado 
                ? 'Tiempo agotado. Respuesta incorrecta.' 
                : 'Concepto incorrecto o repetido.';
            mensajeValidacion.style.color = '#ff6b6b';
        }

        primeraRespuesta = true;
        btnTerminarPartida.style.display = 'inline-block';

        tiempoRestante.style.color = '#ffd700';
        
        setTimeout(() => {
            respuesta.classList.add('oculto');
            ruleta.classList.remove('oculto');
            conceptoInput.value = '';
            mensajeValidacion.textContent = '';
        }, 2000);
    }

    // Terminar partida
    btnTerminarPartida.addEventListener('click', mostrarFinal);

    function mostrarFinal() {
        clearInterval(temporizadorInterval);
        respuesta.classList.add('oculto');
        ruleta.classList.add('oculto');
        final.classList.remove('oculto');
        puntajeTotal.textContent = puntaje;
        listaConceptos.innerHTML = '';
        
        if (conceptosUsados.length === 0) {
            listaConceptos.innerHTML = '<li style="text-align: center;">No se usaron conceptos correctos</li>';
        } else {
            conceptosUsados.forEach(c => {
                const li = document.createElement('li');
                li.textContent = c.charAt(0).toUpperCase() + c.slice(1);
                listaConceptos.appendChild(li);
            });
        }

        // Remover listaErrores anterior si existe
        const existingErrores = document.getElementById('listaErrores');
        if (existingErrores) {
            existingErrores.remove();
        }

        // Mostrar errores
        if (errores.length > 0) {
            const erroresUl = document.createElement('ul');
            erroresUl.id = 'listaErrores';
            erroresUl.innerHTML = '<h3>Errores:</h3>';
            errores.forEach(e => {
                const li = document.createElement('li');
                li.textContent = `Letra ${e.letra}: ${e.concepto}`;
                erroresUl.appendChild(li);
            });
            document.getElementById('final').appendChild(erroresUl);
        }

        // Agregar botón al final
        const btnReiniciar = document.createElement('button');
        btnReiniciar.id = 'btnReiniciar';
        btnReiniciar.textContent = 'Jugar de Nuevo';
        btnReiniciar.addEventListener('click', () => {
            final.classList.add('oculto');
            inicio.classList.remove('oculto');
            conceptosUsados = [];
            errores = [];
            puntaje = 0;
            anguloActual = 0;
            primeraRespuesta = false;
            btnTerminarPartida.style.display = 'none';
            ruletaCirculo.style.transform = 'rotate(0deg)';
        });
        document.getElementById('final').appendChild(btnReiniciar);
    }
    btnReiniciar.addEventListener('click', () => {
        final.classList.add('oculto');
        inicio.classList.remove('oculto');
        conceptosUsados = [];
        errores = [];
        puntaje = 0;
        anguloActual = 0;
        primeraRespuesta = false;
        btnTerminarPartida.style.display = 'none';
        ruletaCirculo.style.transform = 'rotate(0deg)';
    });
});
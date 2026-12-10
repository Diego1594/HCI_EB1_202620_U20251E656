/* js/app.js */
document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     PANTALLA 1: index.html (Estudiantes que se trasladan diario)
     ========================================================= */
  const contenedorDisponibles = document.getElementById('lista-rutas-disponibles');
  if (contenedorDisponibles) {
    const rutasBase = [
      {
        id: 'ruta-1',
        destino: 'central',
        huella: 0.42,
        km: 6.8,
        tiempo: 24,
        lineas: ['Corredor Azul 301', 'Alimentador Norte A4'],
        paraderos: ['Paradero Campus Norte', 'Estación Central Plaza', 'Paradero Biblioteca Central'],
        transbordos: '1 transbordo directo en Estación Central (espera estimada: 4 min)'
      },
      {
        id: 'ruta-2',
        destino: 'central',
        huella: 0.78,
        km: 7.4,
        tiempo: 19,
        lineas: ['Expreso Metropolitano EX-2'],
        paraderos: ['Estación Universitaria', 'Estación Jirón de la Unión', 'Acceso Biblioteca Central'],
        transbordos: 'Sin transbordos (servicio expreso directo)'
      },
      {
        id: 'ruta-3',
        destino: 'central',
        huella: 1.15,
        km: 8.9,
        tiempo: 28,
        lineas: ['Línea Urbana 405', 'Ruta Vecinal 12'],
        paraderos: ['Av. Universitaria 1200', 'Óvalo Municipal', 'Puerta Este Biblioteca'],
        transbordos: '1 transbordo en Óvalo Municipal (cruce peatonal de 120 m)'
      },
      {
        id: 'ruta-4',
        destino: 'norte',
        huella: 0.31,
        km: 4.2,
        tiempo: 15,
        lineas: ['Alimentador Norte AN-02'],
        paraderos: ['Campus Norte', 'Parque Zonal', 'Biblioteca Zona Norte'],
        transbordos: 'Sin transbordos (ruta alimentadora circular)'
      },
      {
        id: 'ruta-5',
        destino: 'norte',
        huella: 0.65,
        km: 5.1,
        tiempo: 12,
        lineas: ['Troncal Regular B'],
        paraderos: ['Estación Norte 1', 'Estación Biblioteca Norte'],
        transbordos: 'Sin transbordos'
      },
      {
        id: 'ruta-6',
        destino: 'sur',
        huella: 0.85,
        km: 12.4,
        tiempo: 36,
        lineas: ['Troncal Expreso 1', 'Alimentador Sur AS-05'],
        paraderos: ['Campus Norte', 'Estación Matellini', 'Biblioteca Zona Sur'],
        transbordos: '1 transbordo integrado en Estación Matellini'
      },
      {
        id: 'ruta-7',
        destino: 'sur',
        huella: 1.32,
        km: 14.0,
        tiempo: 32,
        lineas: ['Corredor Rojo 201', 'Línea Sur 804'],
        paraderos: ['Av. Principal', 'Trébol Sur', 'Biblioteca Zona Sur'],
        transbordos: '1 transbordo en Trébol Sur'
      }
    ];

    const rutasIA = [
      {
        id: 'ia-1',
        huella: 0.38,
        km: 6.5,
        tiempo: 21,
        lineas: ['Corredor Verde 508', 'Bus Eléctrico Municipal E1'],
        paraderos: ['Campus Norte Puerta 2', 'Intercambiador Alameda', 'Biblioteca Municipal Central'],
        transbordos: '1 transbordo sincronizado en Intercambiador Alameda (2 min)'
      },
      {
        id: 'ia-2',
        huella: 0.54,
        km: 7.0,
        tiempo: 18,
        lineas: ['Expreso Estudiantil EE-1'],
        paraderos: ['Paradero Facultad Ciencias', 'Paradero Cultural', 'Biblioteca Municipal Central'],
        transbordos: 'Sin transbordos (horario preferente universitario)'
      },
      {
        id: 'ia-3',
        huella: 0.69,
        km: 7.6,
        tiempo: 20,
        lineas: ['Troncal Regular C', 'Alimentador Centro AC-1'],
        paraderos: ['Estación Norte', 'Estación España', 'Biblioteca Municipal Central'],
        transbordos: '1 transbordo en Estación España'
      }
    ];

    const contenedorIA = document.getElementById('lista-rutas-ia');
    const formBusqueda = document.getElementById('form-busqueda-rutas');
    const selectDestino = document.getElementById('destino-biblioteca');
    const selectOrden = document.getElementById('criterio-orden');
    const inputUbicacion = document.getElementById('ubicacion-actual');

    const panelSimulacion = document.getElementById('panel-simulacion-buses');
    const contenidoSimulacion = document.getElementById('simulacion-contenido');
    const btnCerrarSimulacion = document.getElementById('cerrar-simulacion');

    const btnMotivoIA = document.getElementById('btn-motivo-ia');
    const bloqueExplicacionIA = document.getElementById('explicacion-ia');

    let rutaSeleccionadaId = null;

    function crearTarjetaCompacta(ruta) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'route-card';
      button.dataset.rutaId = ruta.id;
      button.setAttribute('aria-pressed', rutaSeleccionadaId === ruta.id ? 'true' : 'false');

      button.innerHTML = `
        <div class="route-metric">
          <span>Huella de carbono</span>
          <strong>${ruta.huella.toFixed(2)} kg CO₂</strong>
        </div>
        <div class="route-metric">
          <span>Distancia</span>
          <strong>${ruta.km.toFixed(1)} km</strong>
        </div>
        <div class="route-metric">
          <span>Tiempo de viaje</span>
          <strong>${ruta.tiempo} min</strong>
        </div>
      `;

      button.addEventListener('click', () => {
        mostrarSimulacion(ruta);
      });

      return button;
    }

    function mostrarSimulacion(ruta) {
      rutaSeleccionadaId = ruta.id;

      document.querySelectorAll('.route-card').forEach((card) => {
        card.setAttribute('aria-pressed', card.dataset.rutaId === ruta.id ? 'true' : 'false');
      });

      const origenTexto = inputUbicacion.value.trim() || 'Ubicación actual';
      const paraderosDinamicos = [origenTexto, ...ruta.paraderos.slice(1)];

      contenidoSimulacion.innerHTML = `
        <div class="sim-box">
          <h3>Líneas Sugeridas</h3>
          <ul class="sim-list">
            ${ruta.lineas.map((linea) => `<li>${linea}</li>`).join('')}
          </ul>
        </div>
        <div class="sim-box">
          <h3>Paraderos del Recorrido</h3>
          <ol class="sim-list">
            ${paraderosDinamicos.map((paradero) => `<li>${paradero}</li>`).join('')}
          </ol>
        </div>
        <div class="sim-box">
          <h3>Transbordos e Impacto</h3>
          <p>${ruta.transbordos}</p>
          <p><strong>Emisión estimada:</strong> ${ruta.huella.toFixed(2)} kg CO₂ (${ruta.km.toFixed(1)} km · ${ruta.tiempo} min)</p>
        </div>
      `;

      panelSimulacion.hidden = false;
      panelSimulacion.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function renderizarRutasDisponibles() {
      const destino = selectDestino.value;
      const criterio = selectOrden.value;

      let filtradas = rutasBase.filter((r) => r.destino === destino);

      if (criterio === 'huella-baja') {
        filtradas = filtradas.filter((r) => r.huella <= 0.8);
        filtradas.sort((a, b) => a.huella - b.huella);
      } else if (criterio === 'huella-asc') {
        filtradas.sort((a, b) => a.huella - b.huella);
      } else if (criterio === 'tiempo-asc') {
        filtradas.sort((a, b) => a.tiempo - b.tiempo);
      }

      contenedorDisponibles.innerHTML = '';

      if (filtradas.length === 0) {
        contenedorDisponibles.innerHTML = '<p>No hay rutas que cumplan el filtro seleccionado para este destino.</p>';
        return;
      }

      filtradas.forEach((ruta) => {
        contenedorDisponibles.appendChild(crearTarjetaCompacta(ruta));
      });
    }

    function renderizarRutasIA() {
      contenedorIA.innerHTML = '';
      rutasIA.forEach((ruta) => {
        contenedorIA.appendChild(crearTarjetaCompacta(ruta));
      });
    }

    formBusqueda.addEventListener('submit', (e) => {
      e.preventDefault();
      renderizarRutasDisponibles();
    });

    selectOrden.addEventListener('change', renderizarRutasDisponibles);
    selectDestino.addEventListener('change', renderizarRutasDisponibles);

    btnCerrarSimulacion.addEventListener('click', () => {
      panelSimulacion.hidden = true;
      rutaSeleccionadaId = null;
      document.querySelectorAll('.route-card').forEach((card) => {
        card.setAttribute('aria-pressed', 'false');
      });
    });

    btnMotivoIA.addEventListener('click', () => {
      const estaExpandido = btnMotivoIA.getAttribute('aria-expanded') === 'true';
      btnMotivoIA.setAttribute('aria-expanded', String(!estaExpandido));
      bloqueExplicacionIA.hidden = estaExpandido;
    });

    renderizarRutasDisponibles();
    renderizarRutasIA();
  }

  /* =========================================================
     PANTALLA 2: cambios.html (Bicicleta y Transporte Público)
     ========================================================= */
  const contenedorModo = document.getElementById('lista-rutas-modo');
  if (contenedorModo) {
    const rutasComparador = {
      bicicleta: [
        {
          id: 'bici-1',
          nombre: 'Ciclovía Troncal Universitaria',
          modoTexto: 'Bicicleta',
          costo: 0.50,
          detalleCosto: 'S/ 0.50 desgaste diario estimado',
          huella: 0.00,
          km: 5.4,
          tiempo: 18,
          tramos: [
            'Ciclovía Av. Universitaria (3.2 km con segregador físico)',
            'Ciclovía Jr. Camaná (2.2 km carril compartido iluminado)'
          ],
          infraestructura: 'Biciparqueadero vigilado gratuito en Biblioteca Central (40 cupos) y estación de inflado.'
        },
        {
          id: 'bici-2',
          nombre: 'Ruta Verde Parque Zonal',
          modoTexto: 'Bicicleta',
          costo: 0.40,
          detalleCosto: 'S/ 0.40 mantenimiento preventivo',
          huella: 0.00,
          km: 4.8,
          tiempo: 16,
          tramos: [
            'Sendero Ciclista Parque Zonal Norte (2.8 km)',
            'Alameda Municipal (2.0 km pendiente baja)'
          ],
          infraestructura: 'Módulo de bicicletas en puerta principal de Biblioteca Zona Norte.'
        },
        {
          id: 'bici-3',
          nombre: 'Conexión Interdistrital Este',
          modoTexto: 'Bicicleta',
          costo: 0.80,
          detalleCosto: 'S/ 0.80 mantenimiento diario',
          huella: 0.00,
          km: 8.6,
          tiempo: 29,
          tramos: [
            'Ciclovía Av. Principal (5.1 km)',
            'Puente Peatonal-Ciclista Río (3.5 km)'
          ],
          infraestructura: 'Anclajes tipo U invertida frente a Biblioteca Parque Este.'
        }
      ],
      publico: [
        {
          id: 'bus-1',
          nombre: 'Corredor Azul 301 (Tarifa Universitaria)',
          modoTexto: 'Transporte Público',
          costo: 1.20,
          detalleCosto: 'S/ 1.20 medio pasaje universitario',
          huella: 0.42,
          km: 6.8,
          tiempo: 24,
          tramos: [
            'Paradero Campus Norte -> Estación Central Plaza',
            'Caminata de 2 minutos a Biblioteca Municipal Central'
          ],
          infraestructura: 'Buses a gas natural (GNV) con frecuencia cada 6 minutos.'
        },
        {
          id: 'bus-2',
          nombre: 'Alimentador Norte + Troncal B',
          modoTexto: 'Transporte Público',
          costo: 2.50,
          detalleCosto: 'S/ 2.50 tarifa integrada',
          huella: 0.58,
          km: 9.2,
          tiempo: 27,
          tramos: [
            'Alimentador AN-02 hasta Estación Naranjal',
            'Troncal B directo hasta Biblioteca Zona Sur'
          ],
          infraestructura: 'Transbordo sin costo adicional dentro de estación cerrada.'
        },
        {
          id: 'bus-3',
          nombre: 'Expreso Estudiantil + Bus Vecinal',
          modoTexto: 'Transporte Público',
          costo: 4.20,
          detalleCosto: 'S/ 4.20 dos tramos regulares',
          huella: 0.89,
          km: 11.5,
          tiempo: 34,
          tramos: [
            'Línea Urbana 405 hasta Óvalo Municipal',
            'Ruta Vecinal 12 hasta Biblioteca Zona Sur'
          ],
          infraestructura: 'Paraderos señalizados con rampa de accesibilidad.'
        }
      ]
    };

    let modoActual = 'bicicleta';
    let rutaModoActivaId = null;

    const tabsModo = document.querySelectorAll('.mode-tab');
    const cajaDetalle = document.getElementById('detalle-ruta-modo');
    const contenidoDetalle = document.getElementById('detalle-modo-contenido');
    const btnCerrarDetalle = document.getElementById('cerrar-detalle-modo');

    const formCostos = document.getElementById('form-filtro-costos');
    const inputPresupuesto = document.getElementById('presupuesto-diario');
    const contenedorEconomicas = document.getElementById('lista-rutas-economicas');

    const btnChatFlotante = document.getElementById('btn-chat-flotante');
    const panelChat = document.getElementById('panel-comunidad-ia');
    const btnCerrarChat = document.getElementById('btn-cerrar-chat');
    const formPregunta = document.getElementById('form-pregunta-comunidad');
    const inputPregunta = document.getElementById('input-pregunta-usuario');
    const feedComunidad = document.getElementById('feed-comunidad');

    const formVerificarIA = document.getElementById('form-verificar-ia');
    const inputVerificarIA = document.getElementById('input-verificar-ia');
    const resultadoIA = document.getElementById('respuesta-verificacion-ia');

    function renderizarTarjetasModo() {
      contenedorModo.innerHTML = '';
      const lista = rutasComparador[modoActual] || [];

      lista.forEach((ruta) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'route-card';
        btn.dataset.rutaId = ruta.id;
        btn.setAttribute('aria-pressed', rutaModoActivaId === ruta.id ? 'true' : 'false');

        btn.innerHTML = `
          <div class="route-metric">
            <span>Huella de carbono</span>
            <strong>${ruta.huella.toFixed(2)} kg CO₂</strong>
          </div>
          <div class="route-metric">
            <span>Kilómetros</span>
            <strong>${ruta.km.toFixed(1)} km</strong>
          </div>
          <div class="route-metric">
            <span>Tiempo estimado</span>
            <strong>${ruta.tiempo} min</strong>
          </div>
        `;

        btn.addEventListener('click', () => {
          mostrarDetalleModo(ruta);
        });

        contenedorModo.appendChild(btn);
      });
    }

    function mostrarDetalleModo(ruta) {
      rutaModoActivaId = ruta.id;
      document.querySelectorAll('#lista-rutas-modo .route-card').forEach((card) => {
        card.setAttribute('aria-pressed', card.dataset.rutaId === ruta.id ? 'true' : 'false');
      });

      const tituloSeccion = modoActual === 'bicicleta' ? 'Ciclovías y Estacionamiento' : 'Líneas de Buses y Paraderos';

      contenidoDetalle.innerHTML = `
        <p><strong>${ruta.nombre}</strong> (${ruta.detalleCosto})</p>
        <h4>${tituloSeccion}</h4>
        <ul class="detail-list">
          ${ruta.tramos.map((t) => `<li>${t}</li>`).join('')}
        </ul>
        <p><strong>Infraestructura:</strong> ${ruta.infraestructura}</p>
      `;

      cajaDetalle.hidden = false;
    }

    tabsModo.forEach((tab) => {
      tab.addEventListener('click', () => {
        modoActual = tab.dataset.modo;
        rutaModoActivaId = null;
        cajaDetalle.hidden = true;
        tabsModo.forEach((t) => t.setAttribute('aria-pressed', t === tab ? 'true' : 'false'));
        renderizarTarjetasModo();
      });
    });

    btnCerrarDetalle.addEventListener('click', () => {
      cajaDetalle.hidden = true;
      rutaModoActivaId = null;
      document.querySelectorAll('#lista-rutas-modo .route-card').forEach((card) => {
        card.setAttribute('aria-pressed', 'false');
      });
    });

    function renderizarRutasEconomicas() {
      const maxPresupuesto = parseFloat(inputPresupuesto.value);
      const todas = [...rutasComparador.bicicleta, ...rutasComparador.publico];
      const filtradas = todas
        .filter((r) => !Number.isNaN(maxPresupuesto) && r.costo <= maxPresupuesto)
        .sort((a, b) => a.costo - b.costo);

      contenedorEconomicas.innerHTML = '';

      if (filtradas.length === 0) {
        contenedorEconomicas.innerHTML = '<p>No hay rutas registradas dentro de ese presupuesto diario.</p>';
        return;
      }

      filtradas.forEach((ruta) => {
        const item = document.createElement('div');
        item.className = 'cost-item';
        item.innerHTML = `
          <div class="cost-item-top">
            <strong>${ruta.nombre}</strong>
            <span class="cost-price">S/ ${ruta.costo.toFixed(2)}</span>
          </div>
          <p class="cost-meta">${ruta.modoTexto} · ${ruta.huella.toFixed(2)} kg CO₂ · ${ruta.km.toFixed(1)} km · ${ruta.tiempo} min</p>
        `;
        contenedorEconomicas.appendChild(item);
      });
    }

    formCostos.addEventListener('submit', (e) => {
      e.preventDefault();
      renderizarRutasEconomicas();
    });

    inputPresupuesto.addEventListener('input', renderizarRutasEconomicas);

    btnChatFlotante.addEventListener('click', () => {
      const abierto = btnChatFlotante.getAttribute('aria-expanded') === 'true';
      btnChatFlotante.setAttribute('aria-expanded', String(!abierto));
      panelChat.hidden = abierto;
      if (!abierto) {
        inputPregunta.focus();
      }
    });

    btnCerrarChat.addEventListener('click', () => {
      btnChatFlotante.setAttribute('aria-expanded', 'false');
      panelChat.hidden = true;
      btnChatFlotante.focus();
    });

    formPregunta.addEventListener('submit', (e) => {
      e.preventDefault();
      const texto = inputPregunta.value.trim();
      if (!texto) return;

      const nuevoMsg = document.createElement('article');
      nuevoMsg.className = 'community-msg';
      nuevoMsg.innerHTML = `
        <p class="msg-author">Tú · Ahora</p>
        <p>${texto}</p>
      `;
      feedComunidad.appendChild(nuevoMsg);
      feedComunidad.scrollTop = feedComunidad.scrollHeight;
      inputPregunta.value = '';
    });

    formVerificarIA.addEventListener('submit', (e) => {
      e.preventDefault();
      const consulta = inputVerificarIA.value.trim();
      if (!consulta) return;

      const textoMin = consulta.toLowerCase();
      let diagnostico = 'Recomendación consistente con los corredores habilitados hacia las bibliotecas municipales. Se sugiere verificar horarios de atención en sala.';

      if (textoMin.includes('bici') || textoMin.includes('ciclov')) {
        diagnostico = 'Verificado: El eje ciclista indicado cuenta con tramo segregado y módulos de estacionamiento en las sedes Central y Norte.';
      } else if (textoMin.includes('bus') || textoMin.includes('corredor') || textoMin.includes('pasaje')) {
        diagnostico = 'Verificado: Las líneas troncales y alimentadoras operan con tarifa universitaria vigente de lunes a sábado hasta las 22:00 h.';
      }

      resultadoIA.textContent = diagnostico;
      resultadoIA.hidden = false;
    });

    renderizarTarjetasModo();
    renderizarRutasEconomicas();
  }

  /* =========================================================
     PANTALLA 3: tecnologia.html (Bajo nivel tecnológico)
     ========================================================= */
  const btnModoSolar = document.getElementById('btn-modo-solar');
  if (btnModoSolar) {
    btnModoSolar.addEventListener('click', () => {
      const activo = document.body.classList.toggle('sunlight-mode');
      btnModoSolar.setAttribute('aria-pressed', String(activo));
      btnModoSolar.textContent = activo
        ? 'Desactivar Alto Contraste Solar'
        : 'Activar Alto Contraste Solar';
    });

    document.querySelectorAll('.hub-card-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.target;
        const seccion = document.getElementById(targetId);
        if (seccion) {
          seccion.scrollIntoView({ behavior: 'smooth', block: 'start' });
          const primerInput = seccion.querySelector('input, select, button');
          if (primerInput) {
            primerInput.focus({ preventScroll: true });
          }
        }
      });
    });

    const formHuellaSimple = document.getElementById('form-huella-simple');
    const inputKgCo2 = document.getElementById('input-kg-co2');
    const contenedorEquivalencias = document.getElementById('resultado-equivalencias');

    function calcularEquivalenciasHuella() {
      const kg = parseFloat(inputKgCo2.value);
      if (Number.isNaN(kg) || kg < 0) {
        contenedorEquivalencias.innerHTML = '<p>Por favor, escribe un número válido mayor o igual a cero.</p>';
        return;
      }

      const kmAuto = (kg / 0.19).toFixed(1);
      const arbolesDia = Math.max(1, Math.ceil(kg / 0.06));
      const cargasCelular = Math.round(kg * 120);

      contenedorEquivalencias.innerHTML = `
        <div class="easy-result-box">
          <span>Equivale a conducir en auto:</span>
          <strong>${kmAuto} kilómetros</strong>
          <span>Recorrido promedio en vehículo particular.</span>
        </div>
        <div class="easy-result-box">
          <span>Para limpiar ese aire se necesitan:</span>
          <strong>${arbolesDia} árboles</strong>
          <span>Trabajando durante un día completo.</span>
        </div>
        <div class="easy-result-box">
          <span>Energía eléctrica equivalente a:</span>
          <strong>${cargasCelular} cargas</strong>
          <span>De teléfono celular de 0% a 100%.</span>
        </div>
      `;
    }

    formHuellaSimple.addEventListener('submit', (e) => {
      e.preventDefault();
      calcularEquivalenciasHuella();
    });

    const formConversion = document.getElementById('form-conversion-simple');
    const selectTipoConv = document.getElementById('tipo-dato-conv');
    const inputValorConv = document.getElementById('valor-conv');
    const tablaConvBody = document.getElementById('tabla-conversiones-body');

    function renderizarTablaConversiones() {
      const tipo = selectTipoConv.value;
      const cantidad = parseFloat(inputValorConv.value);

      if (Number.isNaN(cantidad) || cantidad <= 0) {
        tablaConvBody.innerHTML = '<tr><td colspan="3">Escribe una cantidad mayor a cero.</td></tr>';
        return;
      }

      const kmEquivalentes = tipo === 'km' ? cantidad : cantidad * 4.5;

      const filas = [
        {
          actividad: `Caminar (${kmEquivalentes.toFixed(1)} km)`,
          co2: `${(kmEquivalentes * 0.19).toFixed(2)} kg de CO₂ ahorrados`,
          dinero: `S/ ${(kmEquivalentes * 0.85).toFixed(2)} ahorrados`
        },
        {
          actividad: `Usar Bus Municipal (${kmEquivalentes.toFixed(1)} km)`,
          co2: `${(kmEquivalentes * 0.12).toFixed(2)} kg de CO₂ ahorrados`,
          dinero: `S/ ${(kmEquivalentes * 0.50).toFixed(2)} ahorrados`
        },
        {
          actividad: `Ir en Bicicleta (${kmEquivalentes.toFixed(1)} km)`,
          co2: `${(kmEquivalentes * 0.19).toFixed(2)} kg de CO₂ ahorrados`,
          dinero: `S/ ${(kmEquivalentes * 0.80).toFixed(2)} ahorrados`
        }
      ];

      tablaConvBody.innerHTML = filas
        .map(
          (f) => `
          <tr>
            <td><strong>${f.actividad}</strong></td>
            <td>${f.co2}</td>
            <td>${f.dinero}</td>
          </tr>
        `
        )
        .join('');
    }

    formConversion.addEventListener('submit', (e) => {
      e.preventDefault();
      renderizarTablaConversiones();
    });

    const rutasFaciles = [
      {
        id: 'facil-1',
        nombre: 'Ruta Directa Bus Azul (Sin transbordos)',
        distancia: 3.2,
        facilidadNivel: 1,
        facilidadTexto: 'Muy fácil · Un solo bus de puerta a puerta',
        instruccion: 'Toma el Bus Azul en el paradero de la plaza y baja frente a la Biblioteca Central.'
      },
      {
        id: 'facil-2',
        nombre: 'Camino Peatonal por Alameda',
        distancia: 1.8,
        facilidadNivel: 2,
        facilidadTexto: 'Fácil · Caminata plana con veredas anchas',
        instruccion: 'Camina 18 minutos en línea recta por la Alameda hasta la Biblioteca Zona Norte.'
      },
      {
        id: 'facil-3',
        nombre: 'Bus Alimentador + Caminata Corta',
        distancia: 5.4,
        facilidadNivel: 3,
        facilidadTexto: 'Moderada · 1 bus y 2 cuadras a pie',
        instruccion: 'Sube al Alimentador Verde y camina 2 cuadras señalizadas hasta Biblioteca Zona Sur.'
      }
    ];

    const selectFiltroFacil = document.getElementById('filtro-rutas-facil');
    const contenedorRutasFaciles = document.getElementById('lista-rutas-faciles');
    const cajaConfirmacion = document.getElementById('confirmacion-ruta-facil');

    function renderizarRutasFaciles() {
      const criterio = selectFiltroFacil.value;
      const ordenadas = [...rutasFaciles].sort((a, b) => {
        if (criterio === 'distancia') {
          return a.distancia - b.distancia;
        }
        return a.facilidadNivel - b.facilidadNivel;
      });

      contenedorRutasFaciles.innerHTML = '';

      ordenadas.forEach((ruta) => {
        const card = document.createElement('article');
        card.className = 'easy-route-card';
        card.innerHTML = `
          <div class="easy-route-info">
            <h3>${ruta.nombre}</h3>
            <p><strong>Distancia:</strong> ${ruta.distancia.toFixed(1)} km · <strong>Nivel:</strong> ${ruta.facilidadTexto}</p>
            <p>${ruta.instruccion}</p>
          </div>
          <button type="button" class="btn-secondary btn-large">Elegir esta ruta</button>
        `;

        const btnElegir = card.querySelector('button');
        btnElegir.addEventListener('click', () => {
          cajaConfirmacion.textContent = `Ruta seleccionada con éxito: "${ruta.nombre}". ${ruta.instruccion}`;
          cajaConfirmacion.hidden = false;
          cajaConfirmacion.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });

        contenedorRutasFaciles.appendChild(card);
      });
    }

    selectFiltroFacil.addEventListener('change', renderizarRutasFaciles);

    calcularEquivalenciasHuella();
    renderizarTablaConversiones();
    renderizarRutasFaciles();
  }
});
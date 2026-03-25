let ecoCreditos = 0.00;
let residuosRecibidos = 0;
let alertasActivas = 0;
let metaLograda = 0;
let idiomaActual = 'es';

// --- SISTEMA DE NAVEGACIÓN ENTRE SECCIONES ---
function navegar(viewId) {
    // Ocultar todas las vistas
    document.querySelectorAll('.content-view').forEach(view => {
        view.classList.remove('active');
    });

    // Mostrar la vista seleccionada
    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) {
        targetView.classList.add('active');
    }

    // Actualizar estado de los botones de la sidebar
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // El ID del link es "link-" + prefijo
    let activeBtnId;
    if (viewId === 'map-real') activeBtnId = 'link-map';
    else if (viewId === 'scan') activeBtnId = 'link-scan';
    else if (viewId === 'ana') activeBtnId = 'link-ana';
    else activeBtnId = 'link-dash';
    
    const activeBtn = document.getElementById(activeBtnId);
    if(activeBtn) activeBtn.classList.add('active');
    
    // Actualizar analíticas si estamos en esa vista
    if (viewId === 'ana') {
        actualizarAnaliticas();
    }
}

// --- FUNCIONES PARA MÓVIL ---
function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('mobile-open');
    
    // Crear overlay si no existe
    let overlay = document.getElementById('menuOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'menuOverlay';
        overlay.className = 'menu-overlay';
        overlay.onclick = function() {
            cerrarMenuEnMovil();
        };
        document.body.appendChild(overlay);
    }
    
    if (sidebar.classList.contains('mobile-open')) {
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    } else {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function cerrarMenuEnMovil() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('menuOverlay');
    sidebar.classList.remove('mobile-open');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// --- LOGICA DE DATOS ---
function procesarEscaneoIA() {
    const laser = document.getElementById('laser');
    const status = document.getElementById('scan-status');
    
    if (laser) {
        laser.style.display = 'block';
        status.innerText = "Escaneando...";
    }

    setTimeout(() => {
        if (laser) {
            laser.style.display = 'none';
            status.innerText = "Cámara Standby...";
        }
        
        ecoCreditos += 15.50;
        residuosRecibidos += 12;
        metaLograda = Math.min(metaLograda + 5, 100);

        actualizarDashboard();
        agregarAlLog(`IA: Material detectado (+12kg). Meta al ${metaLograda}%`);
        
        // También actualizar vista de escaneo completo si está visible
        const statusFull = document.getElementById('scan-status-full');
        if (statusFull) {
            statusFull.innerText = "¡Escaneo completado! +12kg";
            setTimeout(() => {
                statusFull.innerText = "Listo para escanear";
            }, 2000);
        }
    }, 2500);
}

function procesarEscaneoIAFull() {
    const laserFull = document.getElementById('laserFull');
    const statusFull = document.getElementById('scan-status-full');
    
    if (laserFull) {
        laserFull.style.display = 'block';
        statusFull.innerText = "Escaneando material...";
    }

    setTimeout(() => {
        if (laserFull) {
            laserFull.style.display = 'none';
            statusFull.innerText = "¡Material identificado! +12kg";
            setTimeout(() => {
                statusFull.innerText = "Listo para escanear";
            }, 2000);
        }
        
        ecoCreditos += 15.50;
        residuosRecibidos += 12;
        metaLograda = Math.min(metaLograda + 5, 100);

        actualizarDashboard();
        agregarAlLog(`IA: Escaneo completo (+12kg). EcoCréditos: $${ecoCreditos.toFixed(2)}`);
    }, 2500);
}

function actualizarDashboard() {
    const ecoPuntos = document.getElementById('eco-puntos');
    const valWaste = document.getElementById('val-waste');
    const txtProgress = document.getElementById('txt-progress');
    const barProgress = document.getElementById('bar-progress');
    
    if (ecoPuntos) ecoPuntos.innerText = ecoCreditos.toFixed(2);
    if (valWaste) valWaste.innerText = `${residuosRecibidos} kg`;
    if (txtProgress) txtProgress.innerText = `${metaLograda}%`;
    if (barProgress) barProgress.style.width = `${metaLograda}%`;
}

function actualizarAnaliticas() {
    const anaWaste = document.getElementById('ana-waste');
    const anaCredits = document.getElementById('ana-credits');
    const anaAlerts = document.getElementById('ana-alerts');
    const anaMeta = document.getElementById('ana-meta');
    
    if (anaWaste) anaWaste.innerText = residuosRecibidos;
    if (anaCredits) anaCredits.innerText = ecoCreditos.toFixed(2);
    if (anaAlerts) anaAlerts.innerText = alertasActivas;
    if (anaMeta) anaMeta.innerText = `${metaLograda}%`;
}

function agregarAlLog(texto) {
    const logList = document.getElementById('log-list');
    if (!logList) return;
    
    const item = document.createElement('div');
    item.className = 'log-item';
    const time = new Date().toLocaleTimeString().substring(0, 5);
    item.innerHTML = `<span class="log-time">${time}</span> ${texto}`;
    logList.prepend(item);
    
    // Limitar número de items
    while (logList.children.length > 20) {
        logList.removeChild(logList.lastChild);
    }
}

function lanzarAlerta() {
    const f = prompt("Reportar anomalía ambiental:");
    if(f && f.trim()) {
        alertasActivas++;
        const valAlerts = document.getElementById('val-alerts');
        if (valAlerts) valAlerts.innerText = alertasActivas;
        agregarAlLog(`⚠️ ALERTA: ${f}`);
        
        // Mostrar notificación simple
        mostrarNotificacion("Alerta reportada correctamente");
    } else if (f === "") {
        mostrarNotificacion("Por favor, describe la anomalía");
    }
}

function mostrarNotificacion(mensaje) {
    // Crear notificación temporal
    const notification = document.createElement('div');
    notification.textContent = mensaje;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.left = '50%';
    notification.style.transform = 'translateX(-50%)';
    notification.style.backgroundColor = 'rgba(0, 255, 136, 0.9)';
    notification.style.color = '#000';
    notification.style.padding = '12px 20px';
    notification.style.borderRadius = '10px';
    notification.style.fontSize = '0.9rem';
    notification.style.fontWeight = '600';
    notification.style.zIndex = '2000';
    notification.style.boxShadow = '0 4px 15px rgba(0,0,0,0.3)';
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (notification.parentNode) notification.parentNode.removeChild(notification);
        }, 300);
    }, 2500);
}

function cambiarIdioma() {
    const btnLang = document.getElementById('txt-lang-btn');
    if (idiomaActual === 'es') {
        idiomaActual = 'en';
        if (btnLang) btnLang.innerText = 'English';
        document.getElementById('txt-title').innerText = 'Integrated Digital Ecosystem';
        document.getElementById('txt-subtitle').innerText = 'Puerto Peñasco, Sonora';
    } else {
        idiomaActual = 'es';
        if (btnLang) btnLang.innerText = 'Español';
        document.getElementById('txt-title').innerText = 'Ecosistema Digital';
        document.getElementById('txt-subtitle').innerText = 'Puerto Peñasco, Sonora';
    }
}

// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    // Configurar escucha de clics fuera del menú
    document.addEventListener('click', (e) => {
        const sidebar = document.getElementById('sidebar');
        const menuToggle = document.getElementById('menuToggle');
        if (sidebar && sidebar.classList.contains('mobile-open')) {
            if (!sidebar.contains(e.target) && e.target !== menuToggle && !menuToggle?.contains(e.target)) {
                cerrarMenuEnMovil();
            }
        }
    });
    
    // Actualizar dashboard inicial
    actualizarDashboard();
    
    // Cargar datos iniciales
    agregarAlLog("Sistema iniciado correctamente");
    agregarAlLog("Bienvenido a EcoSinergia");
    
    // Verificar si estamos en móvil y ajustar
    if (window.innerWidth <= 768) {
        console.log("Modo móvil activado");
    }
});

// Manejar cambios de orientación
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('menuOverlay');
        if (sidebar) sidebar.classList.remove('mobile-open');
        if (overlay) overlay.classList.remove('active');
        if (document.body) document.body.style.overflow = '';
    }
});
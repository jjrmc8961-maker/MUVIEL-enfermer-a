// =========================================================================
// MUVIEL CORE • MOTOR OFFLINE-FIRST, SEGURIDAD NOM-024 Y NUBE FIRESTORE
// =========================================================================
window.MUVIEL_TAILWIND_CONFIG = {
    theme: {
        extend: {
            colors: {
                clinical: {
                    petrol: '#0b2936',
                    mist: '#eef5f8'
                },
                brand: {
                    50: '#ecfdf5',
                    100: '#d1fae5',
                    200: '#a7f3d0',
                    500: '#00a887',
                    600: '#008f73',
                    700: '#00725c'
                }
            }
        }
    }
};

const MUVIEL_DB_KEY = 'muviel_db_v2';
const MUVIEL_SESION_KEY = 'muviel_sesion_activa';
const MUVIEL_SESION_BACKUP_KEY = 'muviel_sesion_backup';
const MUVIEL_PAC_ACTIVO_KEY = 'muviel_paciente_activo';
const MUVIEL_DEMO_SEED_KEY = 'muviel_demo_sembrado_v1';
const MUVIEL_SYNC_QUEUE_KEY = 'muviel_sync_queue_v1';
const MUVIEL_VDM_KEY = 'muviel_vdm_registros_v1';

const MUVIEL_FIREBASE_CONFIG = {
    apiKey: "AIzaSyAIdA7L8GxSwPOUcibhQNdGyvoq8Zdwvls",
    authDomain: "muvielgest.firebaseapp.com",
    projectId: "muvielgest",
    storageBucket: "muvielgest.firebasestorage.app",
    messagingSenderId: "12277752070",
    appId: "1:12277752070:web:c1d73d1390a3c3a73c3e87",
    measurementId: "G-JHNT9GF7DF"
};

const PACIENTES_DEMO_MUVIEL = [
    {
        id: 'PAT-2026-089',
        claveCustodia: 'PX-8901',
        nombre: 'Paciente Demo Alta (ONC-CVC)',
        fechaNacimiento: '1958-04-12',
        edad: 68,
        sexo: 'Femenino',
        estado: 'Activo',
        dx: 'Neoplasia sólida en vigilancia con acceso venoso central y úlcera sacra',
        esquema: 'Guardia continua 24h • Control hemodinámico, curación PUSH y Cardex IV',
        alergias: 'Penicilina',
        medico: 'Dr. Carlos Mendoza (Oncología)',
        familiar: 'Laura Herrera',
        direccion: 'Xalapa, Ver. (Zona Centro)',
        autorizadoPara: ['admin-8565853'],
        bitacoraAccesos: [],
        dispositivos: [
            {
                id: 'DISP-DEMO-1',
                tipo: 'Catéter Venoso Central (CVC / PICC)',
                calibre: '7 Fr Doble Lumen',
                ubicacion: 'Vena Yugular Interna Derecha (CVC)',
                fechaInstalacion: '2026-12-18',
                antiseptico: 'Clorhexidina 2% + Alcohol 70%',
                aposito: 'Transparente Semipermeable Estéril',
                estadoInicial: 'Permeable / Sin eritema',
                activo: true
            },
            {
                id: 'DISP-DEMO-2',
                tipo: 'Sonda Vesical (Foley)',
                calibre: '16 Fr Silicona',
                ubicacion: 'Meato Uretral - Sonda Vesical Foley',
                fechaInstalacion: '2026-12-20',
                antiseptico: 'Clorhexidina 2% + Alcohol 70%',
                aposito: 'Fijación en muslo / Circuito cerrado',
                estadoInicial: 'Uresis clara en declive',
                activo: true
            }
        ],
        heridas: [
            {
                id: 'HER-DEMO-1',
                fecha: '23/12/2026',
                tipo: 'Úlcera por Presión (UPP)',
                ubicacion: 'Región Sacra',
                dimensiones: '4.0 x 3.2',
                push: 11,
                aposito: 'Alginato de Calcio con Plata + Espuma Hidrocelular',
                frecuencia: 'Cada 24h'
            }
        ],
        medicamentos: [
            {
                id: 'MED-DEMO-1',
                nombre: 'Enoxaparina 40 mg',
                dosis: '40 mg SC',
                via: 'IM/SC',
                horarios: ['08:00', '20:00'],
                stock: 2,
                dobleVerif: true,
                estado: 'Activo',
                administraciones: []
            }
        ],
        signos24h: [
            {
                id: Date.now() - 3600000,
                fecha: new Date().toISOString().slice(0, 10),
                hora: '08:00',
                minutosDia: 480,
                ta: '138/86',
                fc: 96,
                fr: 22,
                temp: 37.8,
                spo2: 93,
                glu: 168,
                eva: 5,
                ingresos: 450,
                uresis: 320,
                otrosEgr: 50
            }
        ],
        bitacora: [],
        notasMedicas: [],
        recetasMedicas: [],
        documentosFirmados: []
    },
    {
        id: 'PAT-2026-090',
        claveCustodia: 'PX-9002',
        nombre: 'Paciente Demo Media (DM2-CVP)',
        fechaNacimiento: '1966-09-25',
        edad: 60,
        sexo: 'Masculino',
        estado: 'Activo',
        dx: 'Diabetes mellitus tipo 2 con herida postquirúrgica en extremidad',
        esquema: 'Visitas programadas / Guardia 12h • Control glucémico y recambio cada 48h',
        alergias: 'Ninguna',
        medico: 'Dra. Patricia Morales (Medicina Interna)',
        familiar: 'Sofía Morales',
        direccion: 'Coatepec, Ver.',
        autorizadoPara: ['admin-8565853'],
        bitacoraAccesos: [],
        dispositivos: [
            {
                id: 'DISP-DEMO-3',
                tipo: 'Catéter Venoso Periférico (CVP)',
                calibre: '20G Jelco',
                ubicacion: 'Vena Cefálica - Antebrazo Derecho',
                fechaInstalacion: '2026-12-21',
                antiseptico: 'Clorhexidina 2% + Alcohol 70%',
                aposito: 'Transparente Semipermeable Estéril',
                estadoInicial: 'Permeable',
                activo: true
            }
        ],
        heridas: [
            {
                id: 'HER-DEMO-2',
                fecha: '23/12/2026',
                tipo: 'Herida Quirúrgica / Dehiscencia',
                ubicacion: 'Cara anterior de tibia derecha',
                dimensiones: '2.5 x 1.5',
                push: 6,
                aposito: 'Apósito Hidrocoloide 10x10 cm',
                frecuencia: 'Cada 48h'
            }
        ],
        medicamentos: [
            {
                id: 'MED-DEMO-2',
                nombre: 'Insulina NPH',
                dosis: '14 UI SC',
                via: 'IM/SC',
                horarios: ['07:30', '19:30'],
                stock: 6,
                dobleVerif: true,
                estado: 'Activo',
                administraciones: []
            }
        ],
        signos24h: [
            {
                id: Date.now() - 3600000,
                fecha: new Date().toISOString().slice(0, 10),
                hora: '09:00',
                minutosDia: 540,
                ta: '126/82',
                fc: 78,
                fr: 18,
                temp: 36.6,
                spo2: 97,
                glu: 132,
                eva: 2,
                ingresos: 500,
                uresis: 450,
                otrosEgr: 0
            }
        ],
        bitacora: [],
        notasMedicas: [],
        recetasMedicas: [],
        documentosFirmados: []
    },
    {
        id: 'PAT-2026-091',
        claveCustodia: 'PX-9103',
        nombre: 'Paciente Demo Baja (CON-DOM)',
        fechaNacimiento: '1949-01-18',
        edad: 77,
        sexo: 'Femenino',
        estado: 'En Reposo',
        dx: 'Hipertensión arterial controlada • Acompañamiento y prevención de caídas',
        esquema: 'Seguimiento domiciliario • Signos vitales, conciliación VO y educación',
        alergias: 'Ninguna',
        medico: 'Dr. Jorge Hernández (Geriatría)',
        familiar: 'Ricardo Hernández',
        direccion: 'Banderilla, Ver.',
        autorizadoPara: ['admin-8565853'],
        bitacoraAccesos: [],
        dispositivos: [],
        heridas: [],
        medicamentos: [
            {
                id: 'MED-DEMO-3',
                nombre: 'Losartán 50 mg',
                dosis: '50 mg VO',
                via: 'VO',
                horarios: ['08:00', '20:00'],
                stock: 18,
                dobleVerif: false,
                estado: 'Activo',
                administraciones: []
            }
        ],
        signos24h: [
            {
                id: Date.now() - 3600000,
                fecha: new Date().toISOString().slice(0, 10),
                hora: '08:30',
                minutosDia: 510,
                ta: '118/74',
                fc: 68,
                fr: 16,
                temp: 36.4,
                spo2: 98,
                glu: 98,
                eva: 0,
                ingresos: 600,
                uresis: 550,
                otrosEgr: 0
            }
        ],
        bitacora: [],
        notasMedicas: [],
        recetasMedicas: [],
        documentosFirmados: []
    }
];

window.appState = window.appState || {
    profesional: { nombre: 'L.E. Juan José Rafael Mújica Cruz', cedula: '8565853' },
    profesionales: [],
    personalPlantilla: [],
    auditoresAutorizados: [],
    configReparto: { enfermero: 65, agrupacion: 25, colectivo: 10 },
    pacientes: [],
    pacienteActualId: null,
    agendaVisitas: [],
    cotizacionesMuviel: [],
    presupuestosPropios: [],
    propuestasGuardia: [],
    solicitudesAcceso: [],
    auditoriaBajas: [],
    reportesHechos: [],
    vdmRegistros: [],
    cateteresDomicilio: [],
    ishikawa: [],
    capa: [],
    agrupaciones: [],
    agrupacionActivaId: null,
    actualizadoEn: null
};

function obtenerClaveCateteresActiva() {
    const s = obtenerSesionActual() || {};
    const instCodigo = s?.institucionCodigo || 'MUVIEL-DOM';
    return `MUVIEL_DOM_${instCodigo}_cateteres_v1`;
}

function sincronizarCateteresConCore(registrosExternos = null) {
    window.appState = window.appState || {};
    const keyCat = obtenerClaveCateteresActiva();

    if (Array.isArray(registrosExternos)) {
        window.appState.cateteresDomicilio = registrosExternos;
        try { localStorage.setItem(keyCat, JSON.stringify(registrosExternos)); } catch (_) {}
        return registrosExternos;
    }

    let localCat = [];
    try {
        const raw = localStorage.getItem(keyCat);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) localCat = parsed;
        }
    } catch (_) {}

    const estadoCat = Array.isArray(window.appState.cateteresDomicilio)
        ? window.appState.cateteresDomicilio
        : [];

    if (!estadoCat.length && localCat.length) {
        window.appState.cateteresDomicilio = localCat;
        return localCat;
    }
    if (estadoCat.length && !localCat.length) {
        try { localStorage.setItem(keyCat, JSON.stringify(estadoCat)); } catch (_) {}
        return estadoCat;
    }
    if (estadoCat.length && localCat.length) {
        const mapa = new Map();
        estadoCat.forEach(item => { if (item?.id != null) mapa.set(String(item.id), item); });
        localCat.forEach(item => { if (item?.id != null) mapa.set(String(item.id), item); });
        const fusionado = Array.from(mapa.values());
        window.appState.cateteresDomicilio = fusionado;
        try { localStorage.setItem(keyCat, JSON.stringify(fusionado)); } catch (_) {}
        return fusionado;
    }

    window.appState.cateteresDomicilio = [];
    return [];
}

function sincronizarVDMConCore(registrosExternos = null) {
    window.appState = window.appState || {};
    if (Array.isArray(registrosExternos)) {
        window.appState.vdmRegistros = registrosExternos;
        try { localStorage.setItem(MUVIEL_VDM_KEY, JSON.stringify(registrosExternos)); } catch (_) {}
        return registrosExternos;
    }

    let localVdm = [];
    try {
        const raw = localStorage.getItem(MUVIEL_VDM_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) localVdm = parsed;
        }
    } catch (_) {}

    const estadoVdm = Array.isArray(window.appState.vdmRegistros) ? window.appState.vdmRegistros : [];

    if (!estadoVdm.length && localVdm.length) {
        window.appState.vdmRegistros = localVdm;
        return localVdm;
    }
    if (estadoVdm.length && !localVdm.length) {
        try { localStorage.setItem(MUVIEL_VDM_KEY, JSON.stringify(estadoVdm)); } catch (_) {}
        return estadoVdm;
    }
    if (estadoVdm.length && localVdm.length) {
        const mapa = new Map();
        estadoVdm.forEach(item => { if (item?.id != null) mapa.set(String(item.id), item); });
        localVdm.forEach(item => { if (item?.id != null) mapa.set(String(item.id), item); });
        const fusionado = Array.from(mapa.values());
        window.appState.vdmRegistros = fusionado;
        try { localStorage.setItem(MUVIEL_VDM_KEY, JSON.stringify(fusionado)); } catch (_) {}
        return fusionado;
    }

    window.appState.vdmRegistros = [];
    return [];
}

function asegurarEstructuraAgrupaciones() {
    window.appState = window.appState || {};
    appState.agrupaciones = Array.isArray(appState.agrupaciones) ? appState.agrupaciones : [];
    if (!appState.agrupaciones.length) {
        appState.agrupaciones.push({
            id: 'AGR-MUVIEL-01',
            nombre: 'MUVIEL Cuidados Continuos',
            representanteLegal: 'L.E. Juan José Rafael Mújica Cruz',
            rfc: '',
            firmaDigital: '',
            selloMuviel: null,
            miembrosUids: ['admin-8565853'],
            roles: [],
            ausencias: [],
            calificaciones: []
        });
    }
    if (!appState.agrupacionActivaId) {
        appState.agrupacionActivaId = appState.agrupaciones[0].id;
    }
    return appState.agrupaciones;
}

function sembrarPacientesDemoMuviel(forzar = false) {
    appState.pacientes = Array.isArray(appState.pacientes) ? appState.pacientes : [];
    const yaSembrado = localStorage.getItem(MUVIEL_DEMO_SEED_KEY) === '1';
    if (!forzar && (yaSembrado || appState.pacientes.length > 0)) return;

    const idsExistentes = new Set(appState.pacientes.map(p => String(p.id)));
    PACIENTES_DEMO_MUVIEL.forEach(demo => {
        if (!idsExistentes.has(demo.id)) {
            appState.pacientes.push(JSON.parse(JSON.stringify(demo)));
        }
    });
    if (!appState.pacienteActualId) {
        appState.pacienteActualId = PACIENTES_DEMO_MUVIEL[0].id;
    }
    localStorage.setItem(MUVIEL_DEMO_SEED_KEY, '1');
    guardarStorage({ encolarNube: false });
}

function cargarDatosStorage() {
    try {
        const raw = localStorage.getItem(MUVIEL_DB_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            window.appState = {
                ...window.appState,
                ...parsed,
                profesional: { ...(window.appState.profesional || {}), ...(parsed.profesional || {}) },
                configReparto: { enfermero: 65, agrupacion: 25, colectivo: 10, ...(parsed.configReparto || {}) },
                pacientes: Array.isArray(parsed.pacientes) ? parsed.pacientes : [],
                profesionales: Array.isArray(parsed.profesionales) ? parsed.profesionales : [],
                personalPlantilla: Array.isArray(parsed.personalPlantilla) ? parsed.personalPlantilla : [],
                auditoresAutorizados: Array.isArray(parsed.auditoresAutorizados) ? parsed.auditoresAutorizados : [],
                agendaVisitas: Array.isArray(parsed.agendaVisitas) ? parsed.agendaVisitas : [],
                cotizacionesMuviel: Array.isArray(parsed.cotizacionesMuviel) ? parsed.cotizacionesMuviel : [],
                presupuestosPropios: Array.isArray(parsed.presupuestosPropios) ? parsed.presupuestosPropios : [],
                propuestasGuardia: Array.isArray(parsed.propuestasGuardia) ? parsed.propuestasGuardia : [],
                solicitudesAcceso: Array.isArray(parsed.solicitudesAcceso) ? parsed.solicitudesAcceso : [],
                auditoriaBajas: Array.isArray(parsed.auditoriaBajas) ? parsed.auditoriaBajas : [],
                reportesHechos: Array.isArray(parsed.reportesHechos) ? parsed.reportesHechos : [],
                vdmRegistros: Array.isArray(parsed.vdmRegistros) ? parsed.vdmRegistros : [],
                cateteresDomicilio: Array.isArray(parsed.cateteresDomicilio) ? parsed.cateteresDomicilio : [],
                ishikawa: Array.isArray(parsed.ishikawa) ? parsed.ishikawa : [],
                capa: Array.isArray(parsed.capa) ? parsed.capa : [],
                agrupaciones: Array.isArray(parsed.agrupaciones) ? parsed.agrupaciones : []
            };
        }
    } catch (e) {
        console.warn('Error al leer muviel_db_v2:', e);
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get('vista') === 'tablero') {
        window.appState.pacienteActualId = null;
    } else {
        const pacActivoGuardado = localStorage.getItem(MUVIEL_PAC_ACTIVO_KEY);
        if (pacActivoGuardado) window.appState.pacienteActualId = pacActivoGuardado;
    }

    sincronizarVDMConCore();
    sincronizarCateteresConCore();
    asegurarEstructuraAgrupaciones();
    sembrarPacientesDemoMuviel(false);
    return window.appState;
}

function guardarStorage(opts = {}) {
    const { encolarNube = true } = opts;
    try {
        window.appState = window.appState || {};
        window.appState.actualizadoEn = new Date().toISOString();
        window.appState.presupuestosPropios = Array.isArray(window.appState.presupuestosPropios) ? window.appState.presupuestosPropios : [];
        window.appState.agendaVisitas = Array.isArray(window.appState.agendaVisitas) ? window.appState.agendaVisitas : [];
        window.appState.vdmRegistros = Array.isArray(window.appState.vdmRegistros) ? window.appState.vdmRegistros : [];
        window.appState.cateteresDomicilio = Array.isArray(window.appState.cateteresDomicilio) ? window.appState.cateteresDomicilio : [];

        try {
            localStorage.setItem(MUVIEL_VDM_KEY, JSON.stringify(window.appState.vdmRegistros));
            localStorage.setItem(obtenerClaveCateteresActiva(), JSON.stringify(window.appState.cateteresDomicilio));
        } catch (_) {}

        localStorage.setItem(MUVIEL_DB_KEY, JSON.stringify(window.appState));
        if (window.appState.pacienteActualId) {
            localStorage.setItem(MUVIEL_PAC_ACTIVO_KEY, String(window.appState.pacienteActualId));
        }
        if (encolarNube && window.MUVIEL_CLOUD?.encolarYSincronizar) {
            window.MUVIEL_CLOUD.encolarYSincronizar('estado_global');
        }
    } catch (e) {
        console.warn('Error al guardar muviel_db_v2:', e);
    }
}

function limpiarPacienteActivo() {
    window.appState = window.appState || {};
    window.appState.pacienteActualId = null;
    try {
        localStorage.removeItem(MUVIEL_PAC_ACTIVO_KEY);
        sessionStorage.removeItem(MUVIEL_PAC_ACTIVO_KEY);
    } catch (_) {}
}

function obtenerSesionActual() {
    try {
        const rawLocal = localStorage.getItem(MUVIEL_SESION_KEY);
        if (rawLocal) return JSON.parse(rawLocal);
        const rawBackup = sessionStorage.getItem(MUVIEL_SESION_BACKUP_KEY);
        if (rawBackup) {
            localStorage.setItem(MUVIEL_SESION_KEY, rawBackup);
            return JSON.parse(rawBackup);
        }
        return null;
    } catch (e) {
        return null;
    }
}

function guardarSesionActual(sesion) {
    if (!sesion || !sesion.nombre) return;
    try {
        const raw = JSON.stringify(sesion);
        localStorage.setItem(MUVIEL_SESION_KEY, raw);
        sessionStorage.setItem(MUVIEL_SESION_BACKUP_KEY, raw);
        window.appState = window.appState || {};
        window.appState.profesional = {
            ...(window.appState.profesional || {}),
            nombre: sesion.nombre || '',
            cedula: sesion.cedula || ''
        };
        guardarStorage({ encolarNube: false });
    } catch (e) {}
}

function cerrarSesionGlobal() {
    try {
        localStorage.removeItem(MUVIEL_SESION_KEY);
        sessionStorage.removeItem(MUVIEL_SESION_BACKUP_KEY);
    } catch (_) {}
    limpiarPacienteActivo();
    window.location.href = './index.html?vista=tablero';
}

function esGestorMaestro() {
    const s = obtenerSesionActual();
    if (!s) return false;
    return s.rol === 'admin' || String(s.cedula) === '8565853';
}

function verificarGuardiaPagina(redirigir = true) {
    cargarDatosStorage();
    const s = obtenerSesionActual();
    if (!s || !s.nombre) {
        if (redirigir) window.location.href = './index.html';
        return null;
    }
    return s;
}

function asegurarClavePaciente(p) {
    if (!p) return 'PX-0000';
    if (!p.claveCustodia) {
        const suf = String(p.id || '0000').slice(-4).toUpperCase();
        p.claveCustodia = `PX-${suf}`;
    }
    p.autorizadoPara = Array.isArray(p.autorizadoPara) ? p.autorizadoPara : [];
    p.bitacoraAccesos = Array.isArray(p.bitacoraAccesos) ? p.bitacoraAccesos : [];
    return p.claveCustodia;
}

function tieneAccesoExpediente(p) {
    if (!p) return false;
    if (esGestorMaestro()) return true;
    const s = obtenerSesionActual();
    if (!s) return false;
    const auth = Array.isArray(p.autorizadoPara) ? p.autorizadoPara : [];
    return auth.includes(s.uid) || auth.includes(s.cedula);
}

function obtenerPacientesVisibles() {
    const lista = Array.isArray(window.appState.pacientes) ? window.appState.pacientes : [];
    if (esGestorMaestro()) return lista;
    return lista.filter(p => tieneAccesoExpediente(p));
}

function obtenerPacienteActivo() {
    const lista = Array.isArray(window.appState.pacientes) ? window.appState.pacientes : [];
    if (!lista.length) return null;
    const idAct = window.MUVIEL_NAV?.obtenerIdPaciente?.(true) || window.appState.pacienteActualId || localStorage.getItem(MUVIEL_PAC_ACTIVO_KEY);
    return lista.find(p => String(p.id) === String(idAct)) || lista[0];
}

async function generarHashSHA256(texto) {
    const payload = String(texto ?? '');
    if (window.crypto?.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(payload));
        return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
    return 'LOCAL-' + btoa(unescape(encodeURIComponent(payload))).slice(0, 64);
}

async function firmarDocumentoDigital({ idDocumento, tipoDocumento, pacienteId, pacienteNombre, contenido, pinFirmante }) {
    const s = obtenerSesionActual() || {};
    const payload = `${idDocumento}|${tipoDocumento}|${pacienteId}|${pacienteNombre}|${contenido}|${s.cedula || ''}|${Date.now()}`;
    const huellaSHA256 = await generarHashSHA256(payload);
    return {
        idDocumento,
        tipoDocumento,
        pacienteId,
        pacienteNombre,
        firmante: s.nombre || 'Profesional Clínico',
        cedula: s.cedula || '---',
        pinVerificado: Boolean(pinFirmante && String(pinFirmante).trim().length >= 4),
        fechaFirma: new Date().toISOString(),
        huellaSHA256
    };
}

async function generarSelloMuvielSHA256({ entidadId, firmanteUid, cedula, payload, firmaDataUrl }) {
    const fechaISO = new Date().toISOString();
    const hashSHA256 = await generarHashSHA256(
        `${entidadId}|${firmanteUid}|${cedula}|${JSON.stringify(payload || {})}|${(firmaDataUrl || '').slice(0, 120)}|${fechaISO}`
    );
    return { folioSello: 'SELLO-' + Date.now().toString().slice(-6), fechaISO, firmanteUid, cedula, hashSHA256 };
}

function calcularCuotaActivos(agrupacionId) {
    const pacs = Array.isArray(window.appState?.pacientes) ? window.appState.pacientes : [];
    const activos = pacs.filter(p => p && p.estado === 'Activo').length;
    const base = 15;
    const excedente = Math.max(0, activos - base);
    return { activos, base, excedente, cargoMXN: excedente * 20, agrupacionId };
}

function evaluarCumplimiento24h(paciente) {
    if (!paciente) return { pct: 0, dictamen: 'Sin paciente activo' };
    const tomas = (paciente.signos24h || []).length;
    const notas = (paciente.bitacora || []).length;
    const pct = Math.min(100, (tomas > 0 ? 50 : 0) + (notas > 0 ? 50 : 0));
    return { pct, dictamen: pct >= 85 ? 'Cobertura al día' : 'Pendiente de cierre o signos' };
}

function evaluarMetasAgrupacion(ag, pacs = []) {
    const roles = ag?.roles || [];
    const confirmados = roles.filter(r => r.estado === 'Confirmado').length;
    const pctRoles = roles.length ? Math.round((confirmados / roles.length) * 100) : 0;
    const evalPac = pacs.length ? Math.round(pacs.reduce((a, p) => a + evaluarCumplimiento24h(p).pct, 0) / pacs.length) : 0;
    const conteo = {};
    (ag?.ausencias || []).forEach(a => {
        const k = a.categoriaProblema || a.motivo || 'Incidencia';
        conteo[k] = (conteo[k] || 0) + 1;
    });
    const topProblemas = Object.entries(conteo).map(([problema, total]) => ({ problema, total })).sort((a, b) => b.total - a.total).slice(0, 3);
    return {
        porTurno: { meta: 85, actual: pctRoles, cumplida: pctRoles >= 85 },
        diaria: { meta: 85, actual: evalPac, cumplida: evalPac >= 85 },
        semanal: { meta: 85, actual: Math.round((pctRoles + evalPac) / 2), cumplida: ((pctRoles + evalPac) / 2) >= 85 },
        topProblemas
    };
}

function exportarBaseDatosJSON() {
    const payload = {
        exportadoEn: new Date().toISOString(),
        db: window.appState || {},
        perfilesSync: localStorage.getItem('muviel_sincronizacion_perfiles_v1') || null
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `muviel-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

function importarBaseDatosJSON(event) {
    const file = event?.target?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
        try {
            const parsed = JSON.parse(ev.target.result);
            const dbData = parsed.db || parsed;
            if (!dbData || typeof dbData !== 'object') throw new Error('Formato inválido');
            window.appState = { ...window.appState, ...dbData };
            sincronizarVDMConCore(window.appState.vdmRegistros);
            sincronizarCateteresConCore(window.appState.cateteresDomicilio);
            if (parsed.perfilesSync) localStorage.setItem('muviel_sincronizacion_perfiles_v1', parsed.perfilesSync);
            guardarStorage({ encolarNube: true });
            alert('✅ Respaldo JSON restaurado en local y encolado para la nube.');
            window.location.reload();
        } catch (err) {
            alert('❌ No se pudo importar el JSON: ' + err.message);
        }
    };
    reader.readAsText(file);
}

window.MUVIEL_NAV = {
    obtenerIdPaciente(incluirFallback = false) {
        const params = new URLSearchParams(window.location.search);
        const paramPac = params.get('paciente');
        if (paramPac) return paramPac;
        if (params.get('vista') === 'tablero' && !incluirFallback) return '';
        if (!incluirFallback) return '';
        return window.appState?.pacienteActualId || localStorage.getItem(MUVIEL_PAC_ACTIVO_KEY) || '';
    },
    urlModulo(archivo, pacienteId = null) {
        const id = pacienteId || this.obtenerIdPaciente(true);
        const limp = archivo.startsWith('./') ? archivo : `./${archivo}`;
        return id ? `${limp}?paciente=${encodeURIComponent(id)}` : limp;
    },
    ir(archivo, pacienteId = null) {
        window.location.href = this.urlModulo(archivo, pacienteId);
    },
    regresar(fallbackArchivo = './index.html?vista=tablero') {
        const id = this.obtenerIdPaciente(true);
        if (window.history.length > 1 && document.referrer) {
            window.history.back();
            return;
        }
        window.location.href = this.urlModulo(fallbackArchivo, id);
    }
};

window.MUVIEL_CLOUD = {
    db: null,
    conectado: false,
    sincronizando: false,
    obtenerCola() {
        try {
            const raw = localStorage.getItem(MUVIEL_SYNC_QUEUE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (_) { return []; }
    },
    guardarCola(cola) {
        try { localStorage.setItem(MUVIEL_SYNC_QUEUE_KEY, JSON.stringify(cola)); } catch (_) {}
    },
    encolarPendiente(entrada = {}) {
        const docId = entrada.docId || entrada.key || 'estado_global';
        const cola = this.obtenerCola();
        const idx = cola.findIndex(item => (item.docId || item.key) === docId);
        const item = { ...entrada, docId, encoladoEn: new Date().toISOString() };
        if (idx >= 0) cola[idx] = item; else cola.push(item);
        this.guardarCola(cola);
        this.marcarEstado('offline');
    },
    marcarEstado(estado, detalle = "") {
        const badge = document.getElementById("badge-cloud-sync");
        if (!badge) return;
        const pendientes = this.obtenerCola().length;
        badge.classList.remove("bg-sky-500", "bg-emerald-500", "bg-amber-500", "bg-rose-500");
        if (!navigator.onLine) {
            badge.classList.add("bg-amber-500");
            badge.title = `Sin conexión (local activo • ${pendientes} en cola)`;
        } else if (estado === "ok") {
            badge.classList.add(pendientes ? "bg-amber-500" : "bg-emerald-500");
            badge.title = pendientes ? `Pendientes en cola: ${pendientes}` : "Firestore sincronizado (muvielgest)";
        } else if (estado === "sync") {
            badge.classList.add("bg-sky-500");
            badge.title = "Sincronizando con Firestore...";
        } else {
            badge.classList.add("bg-rose-500");
            badge.title = detalle || "Error de nube (guardado en local)";
        }
    },
    init() {
        try {
            if (!window.firebase || !window.firebase.firestore) {
                this.marcarEstado(navigator.onLine ? "error" : "offline", "SDK Firestore no cargado");
                return false;
            }
            if (!firebase.apps.length) firebase.initializeApp(MUVIEL_FIREBASE_CONFIG);
            this.db = firebase.firestore();
            this.conectado = true;
            this.marcarEstado(navigator.onLine ? "ok" : "offline");
            return true;
        } catch (err) {
            this.marcarEstado("error", err?.message || "init error");
            return false;
        }
    },
    encolarYSincronizar(docId = "estado_global") {
        this.encolarPendiente({ docId });
        this.marcarEstado(navigator.onLine ? "sync" : "offline");
        if (navigator.onLine) return this.sincronizarPendientes();
        return Promise.resolve(false);
    },
    async subirEstado(docId = "estado_global") {
        if (!navigator.onLine) { this.encolarPendiente({ docId }); return false; }
        if (!this.conectado && !this.init()) { this.encolarPendiente({ docId }); return false; }
        try {
            this.marcarEstado("sync");
            await this.db.collection("muviel_sync").doc(docId).set({
                actualizadoEn: new Date().toISOString(),
                pacientes: window.appState?.pacientes || [],
                profesionales: window.appState?.profesionales || [],
                personalPlantilla: window.appState?.personalPlantilla || [],
                agendaVisitas: window.appState?.agendaVisitas || [],
                cotizacionesMuviel: window.appState?.cotizacionesMuviel || [],
                presupuestosPropios: window.appState?.presupuestosPropios || [],
                propuestasGuardia: window.appState?.propuestasGuardia || [],
                solicitudesAcceso: window.appState?.solicitudesAcceso || [],
                reportesHechos: window.appState?.reportesHechos || [],
                vdmRegistros: window.appState?.vdmRegistros || [],
                cateteresDomicilio: window.appState?.cateteresDomicilio || [],
                agrupaciones: window.appState?.agrupaciones || []
            }, { merge: true });
            const cola = this.obtenerCola().filter(item => (item.docId || item.key) !== docId);
            this.guardarCola(cola);
            this.marcarEstado("ok");
            return true;
        } catch (err) {
            this.encolarPendiente({ docId });
            this.marcarEstado("error", "subir: " + (err?.message || err));
            return false;
        }
    },
    async sincronizarPendientes() {
        if (this.sincronizando || !navigator.onLine) return false;
        const cola = this.obtenerCola();
        if (!cola.length) { this.marcarEstado("ok"); return true; }
        this.sincronizando = true;
        try {
            const docIds = Array.from(new Set(cola.map(c => c.docId || c.key || "estado_global")));
            let subioGlobal = false;
            for (const docId of docIds) {
                if (docId === 'estado_global' || docId.startsWith('estado_')) {
                    const ok = await this.subirEstado(docId);
                    if (ok && docId === 'estado_global') subioGlobal = true;
                } else if (docId === MUVIEL_VDM_KEY || docId.includes('_cateteres_v1')) {
                    sincronizarVDMConCore();
                    sincronizarCateteresConCore();
                    const ok = subioGlobal ? true : await this.subirEstado('estado_global');
                    if (ok) {
                        subioGlobal = true;
                        this.guardarCola(this.obtenerCola().filter(c => (c.docId || c.key) !== docId));
                    }
                } else {
                    this.guardarCola(this.obtenerCola().filter(c => (c.docId || c.key) !== docId));
                }
            }
            this.marcarEstado("ok");
            return true;
        } finally {
            this.sincronizando = false;
        }
    },
    async bajarEstado(docId = "estado_global") {
        if (!navigator.onLine) { this.marcarEstado("offline"); return null; }
        if (!this.conectado && !this.init()) return null;
        try {
            const snap = await this.db.collection("muviel_sync").doc(docId).get();
            if (!snap.exists) return null;
            const data = snap.data() || {};
            const local = window.appState || {};
            const fusionarArreglo = (remoto, actual) => {
                if (!Array.isArray(remoto) || remoto.length === 0) return Array.isArray(actual) ? actual : [];
                if (!Array.isArray(actual) || actual.length === 0) return remoto;
                const mapa = new Map();
                remoto.forEach(item => { if (item?.id != null) mapa.set(String(item.id), item); });
                actual.forEach(item => { if (item?.id != null) mapa.set(String(item.id), item); });
                return Array.from(mapa.values());
            };
            local.pacientes = fusionarArreglo(data.pacientes, local.pacientes);
            local.profesionales = fusionarArreglo(data.profesionales, local.profesionales);
            local.personalPlantilla = fusionarArreglo(data.personalPlantilla, local.personalPlantilla);
            local.agendaVisitas = fusionarArreglo(data.agendaVisitas, local.agendaVisitas);
            local.cotizacionesMuviel = fusionarArreglo(data.cotizacionesMuviel, local.cotizacionesMuviel);
            local.presupuestosPropios = fusionarArreglo(data.presupuestosPropios, local.presupuestosPropios);
            local.propuestasGuardia = fusionarArreglo(data.propuestasGuardia, local.propuestasGuardia);
            local.solicitudesAcceso = fusionarArreglo(data.solicitudesAcceso, local.solicitudesAcceso);
            local.reportesHechos = fusionarArreglo(data.reportesHechos, local.reportesHechos);
            local.vdmRegistros = fusionarArreglo(data.vdmRegistros, local.vdmRegistros);
            local.cateteresDomicilio = fusionarArreglo(data.cateteresDomicilio, local.cateteresDomicilio);
            local.agrupaciones = fusionarArreglo(data.agrupaciones, local.agrupaciones);
            sincronizarVDMConCore(local.vdmRegistros);
            sincronizarCateteresConCore(local.cateteresDomicilio);
            guardarStorage({ encolarNube: false });
            this.marcarEstado("ok");
            return data;
        } catch (err) {
            this.marcarEstado("error", "bajar: " + (err?.message || err));
            return null;
        }
    }
};

window.addEventListener('online', () => window.MUVIEL_CLOUD.sincronizarPendientes());
window.addEventListener('offline', () => window.MUVIEL_CLOUD.marcarEstado('offline'));
window.addEventListener('pageshow', () => {
    obtenerSesionActual();
    sincronizarVDMConCore();
    sincronizarCateteresConCore();
    window.MUVIEL_CLOUD.marcarEstado(navigator.onLine ? 'ok' : 'offline');
    if (navigator.onLine) window.MUVIEL_CLOUD.sincronizarPendientes();
});

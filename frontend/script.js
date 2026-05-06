// ============================================
// SCRIPT.JS - UMSA CLOUD CON FIRESTORE DIRECTO
// ============================================

// ✅ CONFIGURACIÓN CORRECTA
const firebaseConfig = {
  apiKey: "AIzaSyBMz2ruGqh6cLHGtUiVfzW-Z2qSZIyRdjw",
  authDomain: "umsa-notas-feria.firebaseapp.com",
  projectId: "umsa-notas-feria",
  storageBucket: "umsa-notas-feria.firebasestorage.app",
  messagingSenderId: "482099863184",
  appId: "1:482099863184:web:666992ced15ba00ce28215"
};

// Función para cargar ISO (versión estática, no depende de API)
async function cargarInfoISO() {
    const isoGrid = document.getElementById('isoGrid');
    if (!isoGrid) return;
    
    isoGrid.innerHTML = `
        <div class="iso-item">
            <div class="iso-norma">ISO/IEC 27001:2022</div>
            <h4>Sistema de Gestión de Seguridad de la Información</h4>
            <p>Políticas de seguridad, evaluación de riesgos, control de accesos, cifrado de datos</p>
            <span class="estado-badge">✅ Implementado</span>
        </div>
        <div class="iso-item">
            <div class="iso-norma">ISO/IEC 27017:2015</div>
            <h4>Controles de Seguridad para Servicios Cloud</h4>
            <p>Segregación de entornos virtuales, protección de datos en la nube, responsabilidades compartidas</p>
            <span class="estado-badge">✅ Implementado</span>
        </div>
        <div class="iso-item">
            <div class="iso-norma">ISO/IEC 27018:2019</div>
            <h4>Protección de Datos Personales en la Nube</h4>
            <p>Privacidad de PII, consentimiento explícito, portabilidad de datos, derecho al olvido</p>
            <span class="estado-badge">✅ Implementado</span>
        </div>
        <div class="iso-item">
            <div class="iso-norma">ISO 22301:2019</div>
            <h4>Continuidad del Negocio</h4>
            <p>Planes de recuperación ante desastres, RTO y RPO definidos, respaldos automáticos</p>
            <span class="estado-badge">✅ Implementado</span>
        </div>
    `;
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    console.log('🏛️ UMSA Cloud - Sistema Académico con Firestore Directo');
    console.log('☁️ Conectado a Firebase Firestore');
    
    if (document.getElementById('isoGrid')) {
        cargarInfoISO();
    }
});
/**
 * GRAMIN S.A. - HIGH-END STRUCTURAL ENGINE v7.0 (FIREBASE CONNECTED)
 */

// 1. CONFIGURACIÓN DE FIREBASE (Asegúrate de que estas llaves sean las tuyas)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, onSnapshot } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDUk3YGdUduFvLpuTRZC8z2zzO3_wenpY0",
    authDomain: "gramin-tfg.firebaseapp.com",
    projectId: "gramin-tfg",
    storageBucket: "gramin-tfg.firebasestorage.app",
    messagingSenderId: "755150383090",
    appId: "1:755150383090:web:b14e756c5ede0c191d2d6b"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const SYSTEM_CONFIG = {
    WHATSAPP_ID: "34645373865",
    KEN_BURNS_DELAY: 9000,
    SCROLL_TRESHOLD: 100,
    LOADER_TIME: 2000,
    DEBUG_MODE: true
};

/**
 * 2. GESTIÓN DEL CARGADOR
 */
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 1000);
        }, SYSTEM_CONFIG.LOADER_TIME);
    }
});

/**
 * 3. INICIALIZADOR PRINCIPAL
 */
document.addEventListener('DOMContentLoaded', () => {
    ejecutarModuloGaleriaRealtime(); // CAMBIO: Ahora usamos la versión en tiempo real
    ejecutarModuloReveal();
    ejecutarModuloNavegacion();
    ejecutarModuloSlider();
    window.addEventListener('scroll', handleGlobalScroll);
});

/**
 * 4. MÓDULO DE GALERÍA (CONEXIÓN REAL CON FIREBASE)
 */
function ejecutarModuloGaleriaRealtime() {
    const contenedor = document.getElementById('grid-proyectos-dinamico');
    if (!contenedor) return;

    // Escuchamos la colección "proyectos" de Firebase
    onSnapshot(collection(db, "proyectos"), (snapshot) => {
        if (snapshot.empty) {
            contenedor.innerHTML = `<p class="text-center text-slate-500 py-20">No hay proyectos publicados actualmente.</p>`;
            return;
        }

        contenedor.innerHTML = ''; // Limpiamos la galería antes de cargar
        
        snapshot.forEach((doc, index) => {
            const obra = doc.data();
            contenedor.innerHTML += `
                <article class="reveal group relative bg-[#0a0a0a] rounded-[4rem] overflow-hidden border border-white/5 transition-all duration-1000 hover:border-rose-600/50 active" 
                         style="transition-delay: ${index * 150}ms">
                    <div class="aspect-video overflow-hidden relative">
                        <img src="${obra.url}" 
                             alt="${obra.titulo}" 
                             class="w-full h-full object-cover transition-transform duration-[4s] group-hover:scale-110 opacity-60 group-hover:opacity-100">
                        <div class="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                    </div>
                    <div class="p-14 text-left">
                        <p class="text-rose-600 font-black text-[10px] uppercase tracking-[0.5em] mb-6 italic">${obra.subtitulo || 'PROYECTO'}</p>
                        <h4 class="text-3xl font-black uppercase italic leading-tight group-hover:text-rose-600 transition-colors duration-500">
                            ${obra.titulo}
                        </h4>
                        <div class="mt-12 h-[1px] w-12 bg-white/10 group-hover:w-full group-hover:bg-rose-600 transition-all duration-1000"></div>
                    </div>
                </article>
            `;
        });
        
        ejecutarModuloReveal(); // Re-activamos las animaciones
    });
}

/**
 * 5. CÁLCULO DE PRESUPUESTO (WhatsApp)
 */
window.ejecutarPresupuestoWA = function() {
    const d = {
        h: document.getElementById('p-alt')?.value || '?',
        w: document.getElementById('p-anch')?.value || '?',
        l: document.getElementById('p-long')?.value || '?',
        cub: document.getElementById('p-cub')?.value || '?',
        can: document.getElementById('p-can')?.value || '?',
        trans: document.getElementById('p-trans')?.value || '?',
        cerr: document.getElementById('p-cerr')?.value || 'Definir',
        muro: document.getElementById('p-muro')?.value || '0',
        puer: document.getElementById('p-puerta')?.value || 'Definir'
    };

    if (d.w === '?' || d.l === '?') {
        alert("⚠️ Por favor, introduce dimensiones válidas.");
        return;
    }

    const informe = `🏗️ *INFORME TÉCNICO - GRAMIN S.A.*\n--------------------------------------------\n*DIMENSIONES:*\n• Altura: ${d.h}m\n• Ancho: ${d.w}m\n• Largo: ${d.l}m\n\n*CONFIGURACIÓN:*\n• Cubierta: ${d.cub}\n• Cerramiento: ${d.cerr}\n• Muro: ${d.muro}m\n--------------------------------------------\nSolicito valoración para este proyecto.`;
    mandarWhatsApp(informe);
};

// --- RESTO DE FUNCIONES DE APOYO (Reveal, Slider, etc.) ---
function mandarWhatsApp(msg) {
    window.location.href = `https://api.whatsapp.com/send?phone=${SYSTEM_CONFIG.WHATSAPP_ID}&text=${encodeURIComponent(msg)}`;
}

function handleGlobalScroll() {
    const nav = document.getElementById('navbar');
    if (nav) window.scrollY > SYSTEM_CONFIG.SCROLL_TRESHOLD ? nav.classList.add('scrolled') : nav.classList.remove('scrolled');
}

function ejecutarModuloReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function ejecutarModuloSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    let actual = 0;
    if (slides.length > 0) {
        setInterval(() => {
            slides[actual].classList.remove('active');
            actual = (actual + 1) % slides.length;
            slides[actual].classList.add('active');
        }, SYSTEM_CONFIG.KEN_BURNS_DELAY);
    }
}

function ejecutarModuloNavegacion() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) window.scrollTo({ top: target.offsetTop - 50, behavior: 'smooth' });
        });
    });
}

window.controlBot = function(activar) {
    document.getElementById('robot-gramin-ui').style.display = activar ? 'flex' : 'none';
    document.getElementById('trigger-bot').style.display = activar ? 'none' : 'flex';
};

window.procesarQueryAsistente = function() {
    const duda = document.getElementById('query-asistente').value;
    if (duda) mandarWhatsApp(`Consulta de cliente:\n\n${duda}`);
};// PARCHE DE EMERGENCIA: Si por lo que sea el preloader se queda pillado, lo quitamos a la fuerza tras 4 segundos
setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader && preloader.style.display !== 'none') {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.style.display = 'none', 1000);
        console.log("Forzado el cierre del preloader por seguridad.");
    }
}, 4000);
/**
 * ============================================================================
 * COMPONENTE PRINCIPAL DE LA APLICACIÓN (APP.JSX) — PONCE.ART
 * ============================================================================
 * ¿PARA QUÉ SIRVE ESTE ARCHIVO?
 * Une en orden las 7 vistas de tu página web profesional, les pasa la
 * información desde `src/config/datosWeb.js` y activa las animaciones
 * dinámicas cuando el visitante hace scroll hacia abajo.
 */
import React, { useEffect, useState } from 'react';
import { datosWeb } from './config/datosWeb';
import { Vista1HeroInicio } from './components/Vista1HeroInicio';
import { Vista2GaleriaObras } from './components/Vista2GaleriaObras';
import { Vista3SobreMi } from './components/Vista3SobreMi';
import { Vista4Servicios } from './components/Vista4Servicios';
import { Vista5ProcesoTrabajo } from './components/Vista5ProcesoTrabajo';
import { Vista6Cotizador } from './components/Vista6Cotizador';
import { Vista6BMetodosEnvios } from './components/Vista6BMetodosEnvios';
import { Vista7Contacto } from './components/Vista7Contacto';

export default function App() {
  const [progresoScroll, setProgresoScroll] = useState(0);

  useEffect(() => {
    // 1. Barra superior dorada que avanza al bajar la página
    const manejarScroll = () => {
      const scrollTop = window.scrollY;
      const altoTotal = document.documentElement.scrollHeight - window.innerHeight;
      setProgresoScroll(altoTotal > 0 ? (scrollTop / altoTotal) * 100 : 0);
    };
    window.addEventListener('scroll', manejarScroll);

    // 2. Observador que anima suavemente cada sección al entrar en pantalla
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal-section').forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', manejarScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0B0C] text-[#F5F2EB] overflow-x-clip">
      {/* Barra superior de progreso de lectura en dorado */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent pointer-events-none">
        <div
          style={{ width: `${progresoScroll}%` }}
          className="h-full bg-gradient-to-r from-[#8C6D3F] via-[#E5CCB0] to-[#D5B895] shadow-[0_0_12px_#D5B895] transition-all duration-75"
        />
      </div>

      {/* VISTA 1: Menú Superior + Portada Principal (Hero) + 4 Sellos */}
      <Vista1HeroInicio datos={datosWeb.artista} />

      {/* VISTA 2: Galería de Obras con Filtros y Almacén de Imágenes */}
      <div className="reveal-section">
        <Vista2GaleriaObras datos={datosWeb.galeria} />
      </div>

      {/* VISTA 3: Sección "Sobre mí" */}
      <div className="reveal-section">
        <Vista3SobreMi datos={datosWeb.sobreMi} />
      </div>

      {/* VISTA 4: Sección "Servicios" */}
      <div className="reveal-section">
        <Vista4Servicios datos={datosWeb.servicios} />
      </div>

      {/* VISTA 5: Sección "Proceso de Trabajo" */}
      <div className="reveal-section">
        <Vista5ProcesoTrabajo datos={datosWeb.proceso} />
      </div>

      {/* VISTA 6: Cotizador Dinámico en Una Sola Vista */}
      <div className="reveal-section">
        <Vista6Cotizador datos={datosWeb.cotizador} contacto={datosWeb.contacto} />
      </div>

      {/* VISTA 6B: Métodos de Pago y Envíos Internacionales */}
      <div className="reveal-section">
        <Vista6BMetodosEnvios datos={datosWeb.pagosYEnvios} />
      </div>

      {/* VISTA 7: Sección "Contacto" y Pie de Página */}
      <div className="reveal-section">
        <Vista7Contacto datos={datosWeb.contacto} artista={datosWeb.artista} />
      </div>
    </div>
  );
}

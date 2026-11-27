/**
 * ============================================================================
 * VISTA 1: BARRA DE NAVEGACIÓN Y PORTADA PRINCIPAL (HERO) — PONCE.ART
 * ============================================================================
 * ¿PARA QUÉ SIRVE ESTE ARCHIVO?
 * Dibuja la primera pantalla 100% responsiva (Móvil, Tablet y PC):
 *   1. Menú superior limpio que NO parte textos en renglones y se despliega
 *      al hacer clic en el botón de 3 puntos (`•••`) o en el logo `PA`.
 *   2. Portada centrada armónicamente en celular/tablet y en 2 columnas en PC.
 *   3. Barra inferior con los 4 sellos de garantía en cuadrícula 2x2 en móvil y 4 en PC.
 */
import React, { useState } from 'react';
import { IconoWeb } from './IconosWeb';

export function Vista1HeroInicio({ datos }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const enlacesMenu = [
    { nombre: 'Inicio', href: '#inicio' },
    { nombre: 'Galería', href: '#galeria' },
    { nombre: 'Sobre mí', href: '#sobre-mi' },
    { nombre: 'Servicios', href: '#servicios' },
    { nombre: 'Proceso', href: '#proceso' },
    { nombre: 'Cotizar Obra', href: '#cotizador' },
    { nombre: 'Contacto', href: '#contacto' },
  ];

  return (
    <div id="inicio" className="relative bg-[#0B0B0C] overflow-hidden border-b border-white/10">
      {/* ====================================================================
          BARRA DE NAVEGACIÓN SUPERIOR FIJA (Con menú en 3 puntos ••• y en PA)
         ==================================================================== */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0C]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5">
          {/* Izquierda: Logo PA (al hacer clic despliega el menú) + Nombre sin partirse */}
          <button
            type="button"
            onClick={() => setMenuAbierto(!menuAbierto)}
            title="Haz clic para desplegar el menú"
            className="flex items-center gap-2.5 sm:gap-3 group text-left shrink-0 cursor-pointer focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D5B895]/40 bg-[#151518] font-script text-2xl sm:text-3xl text-[#D5B895] leading-none group-hover:border-[#D5B895] group-hover:scale-105 transition">
              {datos.monograma}
            </span>
            <div className="border-l border-white/15 pl-2.5 sm:pl-3 whitespace-nowrap">
              <div className="font-serif text-sm sm:text-lg font-semibold tracking-[0.14em] sm:tracking-[0.18em] text-[#F5F2EB] group-hover:text-[#D5B895] transition">
                {datos.marcaSuperior}
              </div>
              <div className="text-xs tracking-[0.12em] text-[#A8A298]">
                {datos.subtituloMarca}
              </div>
            </div>
          </button>

          {/* Derecha: Botón Solicitar Retrato (sin partir texto) + Botón de 3 puntos (•••) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="#cotizador"
              className="btn-champagne hidden sm:inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0"
            >
              <IconoWeb nombre="lapiz" className="w-4 h-4" />
              <span>{datos.textoBotonMenu}</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuAbierto(!menuAbierto)}
              aria-label="Desplegar menú de secciones"
              title="Menú de secciones"
              className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#D5B895]/40 bg-[#151518] px-3.5 text-[#D5B895] hover:border-[#D5B895] hover:bg-[#D5B895]/15 transition cursor-pointer shrink-0"
            >
              <span className="text-lg font-bold tracking-widest leading-none">
                {menuAbierto ? '✕' : '•••'}
              </span>
            </button>
          </div>
        </div>

        {/* Menú Desplegable (Se abre con los 3 puntos ••• o tocando PA) */}
        {menuAbierto && (
          <div className="border-t border-[#D5B895]/20 bg-[#111114]/98 backdrop-blur-xl px-4 py-4 sm:px-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
            <div className="mx-auto max-w-6xl space-y-3">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#D5B895] px-1">
                <span>Navegación del Sitio</span>
                <button
                  type="button"
                  onClick={() => setMenuAbierto(false)}
                  className="text-[#A8A298] hover:text-white cursor-pointer"
                >
                  ✕ Cerrar
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-sm text-center">
                {enlacesMenu.map((item) => (
                  <a
                    key={item.nombre}
                    href={item.href}
                    onClick={() => setMenuAbierto(false)}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[#F5F2EB] hover:border-[#D5B895] hover:text-[#D5B895] transition whitespace-nowrap"
                  >
                    {item.nombre}
                  </a>
                ))}
              </div>

              <a
                href="#cotizador"
                onClick={() => setMenuAbierto(false)}
                className="btn-champagne sm:hidden flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-semibold whitespace-nowrap"
              >
                <IconoWeb nombre="lapiz" className="w-4 h-4" />
                <span>{datos.textoBotonMenu}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ====================================================================
          PORTADA PRINCIPAL (HERO RESPONSIVO)
         ==================================================================== */}
      <div className="relative mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Columna Izquierda: Centrada en móvil/tablet y alineada a la izquierda en PC */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5 z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D5B895]/30 bg-[#D5B895]/10 px-3.5 py-1 text-xs uppercase tracking-[0.18em] text-[#E5CCB0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D5B895] animate-ping" />
              Arte Original Hecho a Mano · Panamá
            </div>

            <p className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#E5E0D5]">
              {datos.saludoHero}
            </p>

            <h1 className="font-script text-5xl sm:text-6xl lg:text-7xl text-[#F5F2EB] leading-tight drop-shadow">
              {datos.nombreArtistico}
            </h1>

            <h2 className="font-serif text-lg sm:text-xl lg:text-2xl text-[#D5B895] leading-snug max-w-md mx-auto lg:mx-0">
              {datos.tituloEspecialidad}
            </h2>

            <div className="h-px w-20 bg-[#D5B895]/60 mx-auto lg:mx-0" />

            <p className="text-sm sm:text-base text-[#B8B2A6] max-w-md mx-auto lg:mx-0 leading-relaxed">
              {datos.fraseInspiradora}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <a
                href="#galeria"
                className="btn-champagne inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm sm:text-base font-medium min-w-[160px]"
              >
                <span>{datos.textoBotonHero}</span>
                <span>›</span>
              </a>
              <a
                href="#cotizador"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D5B895]/40 bg-white/[0.03] px-6 py-3 text-sm sm:text-base text-[#E5E0D5] hover:border-[#D5B895] transition min-w-[160px]"
              >
                <span>Cotizar Obra</span>
              </a>
            </div>
          </div>

          {/* Columna Derecha: Obra Hiperrealista */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none overflow-hidden rounded-2xl border border-[#D5B895]/25 shadow-[0_0_60px_rgba(0,0,0,0.9)]">
              <img
                src={datos.imagenPortada}
                alt={datos.nombreArtistico}
                className="w-full h-[300px] sm:h-[380px] lg:h-[440px] object-cover object-center grayscale contrast-125"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B0B0C] via-transparent to-transparent opacity-60" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-transparent opacity-55" />
            </div>
          </div>
        </div>

        {/* ==================================================================
            BARRA INFERIOR DE 4 SELLOS DE GARANTÍA (2x2 en móvil, 4 en PC)
           ================================================================== */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-7 sm:pt-8">
          {datos.sellosGarantia.map((sello, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center space-y-2 rounded-xl md:rounded-none border border-white/5 md:border-0 md:border-r last:border-r-0 md:border-white/10 bg-white/[0.015] md:bg-transparent p-3.5 md:p-2"
            >
              <div className="text-[#D5B895]">
                <IconoWeb nombre={sello.icono} className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <p className="font-serif text-sm sm:text-base text-[#E5E0D5] whitespace-pre-line leading-snug">
                {sello.titulo}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

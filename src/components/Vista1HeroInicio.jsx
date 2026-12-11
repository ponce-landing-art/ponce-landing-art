/**
 * ============================================================================
 * VISTA 1: BARRA DE NAVEGACIÓN Y PORTADA DIFUMINADA CINEMATOGRÁFICA — PONCE.ART
 * ============================================================================
 * ¿PARA QUÉ SIRVE ESTE ARCHIVO?
 * 1. Menú superior fijo con botón de 3 puntos (•••) y logo PA desplegable.
 * 2. Portada sin bordes con tu obra integrada al fondo derecho mediante
 *    difuminado en 4 direcciones (izquierda, abajo, arriba y viñeta derecha).
 * 3. Movimiento dinámico suave: efecto Ken Burns (respiración lenta) +
 *    parallax sutil al hacer scroll + entrada escalonada de los textos.
 */
import React, { useState, useEffect } from 'react';
import { IconoWeb } from './IconosWeb';

export function Vista1HeroInicio({ datos }) {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  // Efecto parallax sutil al bajar la página (movimiento dinámico)
  useEffect(() => {
    const manejarScroll = () => {
      if (window.scrollY < 900) {
        setScrollY(window.scrollY);
      }
    };
    window.addEventListener('scroll', manejarScroll, { passive: true });
    return () => window.removeEventListener('scroll', manejarScroll);
  }, []);

  const enlacesMenu = [
    { nombre: 'Inicio', href: '#inicio' },
    { nombre: 'Galería', href: '#galeria' },
    { nombre: 'Sobre mí', href: '#sobre-mi' },
    { nombre: 'Servicios', href: '#servicios' },
    { nombre: 'Proceso', href: '#proceso' },
    { nombre: 'Cotizar Obra', href: '#cotizador' },
    { nombre: 'Pagos y Envíos', href: '#pagos-envios' },
    { nombre: 'Contacto', href: '#contacto' },
  ];

  return (
    <div id="inicio" className="relative bg-[#0B0B0C] overflow-x-clip border-b border-white/10">
      {/* ====================================================================
          BARRA DE NAVEGACIÓN SUPERIOR FIJA (Con menú en 3 puntos ••• y en PA)
         ==================================================================== */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0C]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5">
          {/* Izquierda: Logo PA + Nombre */}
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

          {/* Derecha: Botón Solicitar Retrato + Botón de 3 puntos (•••) */}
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

        {/* Menú Desplegable */}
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

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-sm text-center">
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
          PORTADA CON OBRA INTEGRADA DE FONDO + DIFUMINADO ARMONIOSO
         ==================================================================== */}
      <section className="relative overflow-hidden bg-[#0B0B0C]">
        {/* Escenario centrado max-w-7xl: evita que la imagen se estire al alejar el zoom o en monitores grandes */}
        <div className="relative mx-auto max-w-7xl overflow-hidden">
          {/* CAPA 1: Imagen integrada al lado derecho, anclada arriba (object-top) para no cortar rostros */}
          <div
            className="pointer-events-none select-none absolute inset-0 lg:left-[30%] overflow-hidden"
            style={{ transform: `translateY(${scrollY * 0.12}px)` }}
          >
            <img
              src={datos.imagenPortada}
              alt={datos.nombreArtistico}
              className="hero-ken-burns h-full w-full object-cover object-top grayscale contrast-125 brightness-95 opacity-45 sm:opacity-65 lg:opacity-95"
            />
          </div>

          {/* CAPA 2: Difuminado horizontal completo (negro puro a la izquierda Y también en el borde derecho) */}
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(90deg, #0B0B0C 0%, #0B0B0C 30%, rgba(11,11,12,0.88) 43%, rgba(11,11,12,0.32) 58%, rgba(11,11,12,0.05) 78%, rgba(11,11,12,0.65) 93%, #0B0B0C 100%)',
            }}
          />

          {/* CAPA 2B: Difuminado suave para celular y tablet */}
          <div className="pointer-events-none absolute inset-0 lg:hidden bg-gradient-to-b from-[#0B0B0C]/80 via-[#0B0B0C]/65 to-[#0B0B0C]" />

          {/* CAPA 3: Difuminado superior e inferior (fusión con menú y 4 sellos) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0B0B0C] via-[#0B0B0C]/40 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 sm:h-60 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/80 to-transparent" />

          {/* CAPA 4: Brillo ambiental cálido muy sutil detrás del nombre */}
          <div className="pointer-events-none absolute -left-24 top-1/4 h-80 w-80 rounded-full bg-[#D5B895]/[0.06] blur-[110px]" />

          {/* CONTENIDO EN PRIMER PLANO (TEXTOS ENCIMA + 4 SELLOS ABAJO) */}
          <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:pt-20 lg:pb-12">
            <div className="max-w-xl mx-auto lg:mx-0 space-y-4 sm:space-y-5 text-center lg:text-left">
              <div className="hero-fade-up inline-flex items-center gap-2 rounded-full border border-[#D5B895]/30 bg-black/40 backdrop-blur-sm px-3.5 py-1 text-xs uppercase tracking-[0.18em] text-[#E5CCB0]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D5B895] animate-ping" />
                Arte Original Hecho a Mano · Panamá
              </div>

              <p className="hero-fade-up hero-delay-1 font-serif text-2xl sm:text-3xl text-[#E5E0D5] drop-shadow">
                {datos.saludoHero}
              </p>

              <h1 className="hero-fade-up hero-delay-1 font-script text-5xl sm:text-6xl lg:text-[5rem] text-[#F5F2EB] leading-[1.08] drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
                {datos.nombreArtistico}
              </h1>

              <h2 className="hero-fade-up hero-delay-2 font-serif text-lg sm:text-xl lg:text-2xl text-[#E5D3BC] leading-snug max-w-md mx-auto lg:mx-0 drop-shadow">
                {datos.tituloEspecialidad}
              </h2>

              <div className="hero-fade-up hero-delay-2 h-px w-20 bg-[#D5B895]/70 mx-auto lg:mx-0" />

              <p className="hero-fade-up hero-delay-3 text-sm sm:text-base text-[#D6D0C4] max-w-md mx-auto lg:mx-0 leading-relaxed drop-shadow">
                {datos.fraseInspiradora}
              </p>

              <div className="hero-fade-up hero-delay-4 pt-3 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">
                <a
                  href="#galeria"
                  className="btn-champagne inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-sm sm:text-base font-medium min-w-[165px]"
                >
                  <span>{datos.textoBotonHero}</span>
                  <span>›</span>
                </a>
                <a
                  href="#cotizador"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D5B895]/45 bg-black/45 backdrop-blur-sm px-6 py-3 text-sm sm:text-base text-[#F5F2EB] hover:border-[#D5B895] hover:bg-black/70 transition min-w-[165px]"
                >
                  <span>Cotizar Obra</span>
                </a>
              </div>
            </div>

            {/* BARRA INFERIOR DE 4 SELLOS DE GARANTÍA */}
            <div className="mt-14 sm:mt-20 lg:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 border-t border-white/10 pt-7 sm:pt-8">
              {datos.sellosGarantia.map((sello, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center space-y-2 rounded-xl md:rounded-none border border-white/5 md:border-0 md:border-r last:border-r-0 md:border-white/10 bg-black/35 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none p-3.5 md:p-2 transition-transform duration-300 hover:-translate-y-1"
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
      </section>
    </div>
  );
}
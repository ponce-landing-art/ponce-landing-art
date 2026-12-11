/**
 * ============================================================================
 * VISTA 3: SECCIÓN "SOBRE MÍ" CON CARRUSEL DINÁMICO — PONCE.ART
 * ============================================================================
 * Muestra un carrusel automático de 3 imágenes del artista (con transición suave,
 * pausa al pasar el cursor, flechas y puntos dorados), junto a tu biografía.
 */
import React, { useState, useEffect } from 'react';
import { IconoWeb } from './IconosWeb';

export function Vista3SobreMi({ datos }) {
  // Lista de fotos (toma fotosArtista de datosWeb.js)
  const fotos = datos.fotosArtista?.length ? datos.fotosArtista : [datos.fotoArtista];
  const [indiceActual, setIndiceActual] = useState(0);
  const [pausado, setPausado] = useState(false);

  // Cambio automático cada 4 segundos (se pausa si el cursor está encima)
  useEffect(() => {
    if (fotos.length <= 1 || pausado) return;
    const temporizador = setInterval(() => {
      setIndiceActual((prev) => (prev + 1) % fotos.length);
    }, 4000);
    return () => clearInterval(temporizador);
  }, [fotos.length, pausado]);

  const irAnterior = () => {
    setIndiceActual((prev) => (prev - 1 + fotos.length) % fotos.length);
  };

  const irSiguiente = () => {
    setIndiceActual((prev) => (prev + 1) % fotos.length);
  };

  return (
    <section id="sobre-mi" className="bg-[#0E0E10] py-14 sm:py-20 border-b border-white/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center">
          {/* Columna Izquierda: Carrusel Dinámico de Fotos del Artista */}
          <div className="md:col-span-5">
            <div
              onMouseEnter={() => setPausado(true)}
              onMouseLeave={() => setPausado(false)}
              className="relative mx-auto max-w-sm md:max-w-none aspect-square overflow-hidden rounded-xl border border-[#D5B895]/30 bg-[#141416] shadow-2xl group"
            >
              {/* Imágenes con transición suave de opacidad y zoom ligero */}
              {fotos.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt={`Jelvis J. Ponce E. - Foto ${idx + 1}`}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-in-out ${idx === indiceActual
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-105 pointer-events-none'
                    }`}
                />
              ))}

              {/* Degradado inferior sutil para resaltar los puntitos */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />

              {/* Flechas laterales (aparecen suavemente al pasar el cursor) */}
              {fotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={irAnterior}
                    aria-label="Foto anterior"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[#D5B895]/40 bg-black/55 text-[#F5F2EB] opacity-80 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-[#D5B895] hover:text-[#141416] transition-all cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={irSiguiente}
                    aria-label="Siguiente foto"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[#D5B895]/40 bg-black/55 text-[#F5F2EB] opacity-80 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-[#D5B895] hover:text-[#141416] transition-all cursor-pointer"
                  >
                    ›
                  </button>

                  {/* Indicadores dorados inferiores */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
                    {fotos.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setIndiceActual(idx)}
                        aria-label={`Ver foto ${idx + 1}`}
                        className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === indiceActual
                          ? 'w-6 bg-[#D5B895]'
                          : 'w-2 bg-white/40 hover:bg-white/75'
                          }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Columna Derecha: Biografía y Detalles */}
          <div className="md:col-span-7 space-y-5 text-center md:text-left">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F2EB]">
              {datos.titulo}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[#C8C2B6]">
              {datos.biografia}
            </p>

            <div className="space-y-3 pt-2 border-t border-white/10 text-left inline-block md:block">
              {datos.detalles.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm sm:text-base">
                  <span className="text-[#D5B895] shrink-0">
                    <IconoWeb nombre={item.icono} className="w-5 h-5" />
                  </span>
                  <p className="text-[#E5E0D5]">
                    <strong className="font-semibold text-[#F5F2EB]">{item.etiqueta}</strong>{' '}
                    <span className="text-[#B8B2A6]">{item.valor}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
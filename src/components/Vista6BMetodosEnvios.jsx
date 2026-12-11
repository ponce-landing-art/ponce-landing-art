/**
 * ============================================================================
 * VISTA 6B: MÉTODOS DE PAGO Y ENVÍOS INTERNACIONALES — PONCE.ART
 * ============================================================================
 * ¿PARA QUÉ SIRVE ESTE ARCHIVO?
 * Se muestra justo debajo del Cotizador y presenta:
 *   1. Los 3 métodos de pago (Efectivo, Transferencia, Yappy) con la regla
 *      del abono del 50% para iniciar la obra y 50% al finalizar.
 *   2. Bloque de Dibujos y Envíos Internacionales a otros países.
 *
 * ¿DÓNDE SE EDITAN ESTOS TEXTOS?
 * En `src/config/datosWeb.js` -> sección `pagosYEnvios`.
 */
import React from 'react';

function IconoPago({ tipo }) {
  switch (tipo) {
    case 'efectivo':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7">
          <rect x="2" y="6" width="20" height="12" rx="2.5" />
          <circle cx="12" cy="12" r="3" />
          <path d="M6 12h.01M18 12h.01" strokeLinecap="round" strokeWidth="2.2" />
        </svg>
      );
    case 'transferencia':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7">
          <path d="M3 10h18M5 10v8m4-8v8m6-8v8m4-8v8M2 18h20M12 3l9 5H3l9-5z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'yappy':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-7 h-7">
          <path d="M7.5 14.5a4.5 4.5 0 1 1 4.2-6.1A4.5 4.5 0 1 1 16.5 15h-1.8l-1.9 2.2-.8-2.2H9.8l-2.3 2 .0-2.5z" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function Vista6BMetodosEnvios({ datos }) {
  return (
    <section id="pagos-envios" className="bg-[#0E0E10] py-16 sm:py-20 border-b border-white/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 space-y-12">
        {/* ==================================================================
            PARTE 1: MÉTODOS DE PAGO
           ================================================================== */}
        <div className="space-y-8">
          <div className="text-center space-y-2.5">
            <span className="inline-block rounded-full border border-[#D5B895]/40 bg-[#D5B895]/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-[#D5B895]">
              {datos.etiquetaSuperior}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F2EB]">
              {datos.tituloPagos}
            </h2>
            <p className="text-sm sm:text-base text-[#B8B2A6] max-w-xl mx-auto">
              {datos.subtituloPagos}
            </p>
          </div>

          {/* 3 Tarjetas: Efectivo, Transferencia, Yappy */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
            {datos.metodos.map((metodo) => (
              <div
                key={metodo.id}
                className="dark-luxury-card group rounded-2xl border border-[#D5B895]/25 p-6 text-center space-y-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#D5B895]/60 shadow-xl"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D5B895]/40 bg-[#D5B895]/10 text-[#D5B895] group-hover:bg-[#D5B895] group-hover:text-[#141416] transition-colors">
                  <IconoPago tipo={metodo.icono} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#F5F2EB]">
                  {metodo.nombre}
                </h3>
                <p className="text-xs sm:text-sm text-[#A8A298] leading-relaxed">
                  {metodo.descripcion}
                </p>
              </div>
            ))}
          </div>

          {/* Aviso destacado del abono 50% / 50% */}
          <div className="max-w-3xl mx-auto rounded-2xl border border-[#D5B895]/40 bg-gradient-to-r from-[#D5B895]/[0.06] via-[#D5B895]/[0.13] to-[#D5B895]/[0.06] px-6 py-4 text-center shadow-[0_0_30px_rgba(213,184,149,0.08)]">
            <p className="font-serif text-base sm:text-lg text-[#F5F2EB] leading-relaxed">
              ✨ {datos.politicaAbono}
            </p>
          </div>
        </div>

        {/* ==================================================================
            PARTE 2: DIBUJOS Y ENVÍOS INTERNACIONALES (A OTROS PAÍSES)
           ================================================================== */}
        <div className="max-w-4xl mx-auto rounded-2xl border border-[#D5B895]/30 bg-gradient-to-br from-[#171615] via-[#121215] to-[#0D0D0F] p-6 sm:p-8 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Icono de Globo / Envíos Mundiales */}
            <div className="md:col-span-3 flex justify-center">
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-[#D5B895]/45 bg-[#D5B895]/10 text-[#D5B895] shadow-[0_0_35px_rgba(213,184,149,0.18)]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-10 h-10 sm:w-12 sm:h-12">
                  <circle cx="12" cy="12" r="9.5" />
                  <path d="M2.5 12h19M12 2.5a14.5 14.5 0 0 1 0 19M12 2.5a14.5 14.5 0 0 0 0 19" />
                </svg>
              </div>
            </div>

            {/* Información de Encargos y Envíos al Exterior */}
            <div className="md:col-span-9 text-center md:text-left space-y-3">
              <span className="inline-block text-xs uppercase tracking-[0.2em] text-[#D5B895]">
                {datos.enviosInternacionales.etiqueta}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F2EB]">
                {datos.enviosInternacionales.titulo}
              </h3>
              <p className="text-sm sm:text-base text-[#C8C2B6] leading-relaxed">
                {datos.enviosInternacionales.descripcion}
              </p>

              {/* 3 Sellos rápidos de confianza internacional */}
              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                {datos.enviosInternacionales.destacados.map((item, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D5B895]/30 bg-black/40 px-3.5 py-1.5 text-xs text-[#E5D8C6]"
                  >
                    <span className="text-[#D5B895]">✓</span>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * ============================================================================
 * VISTA 6: COTIZADOR DINÁMICO CON DRAWER Y ENVÍO POR CORREO — PONCE.ART
 * ============================================================================
 * ¿PARA QUÉ SIRVE ESTE ARCHIVO?
 * 1. Muestra tus 4 filtros sin precios públicos en la página.
 * 2. Al tocar "Cotizar Obra Ahora", abre un Drawer lateral elegante con:
 *      - El precio exacto según tu tabla real del volante (tamaño + sujetos + color)
 *      - El resumen completo de la obra
 *      - Formulario para enviarle la cotización por correo (vía PHP en Hostinger)
 *      - Botón directo para enviar la solicitud por WhatsApp
 */
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { IconoWeb } from './IconosWeb';

export function Vista6Cotizador({ datos, contacto }) {
  // Estados de los 4 filtros seleccionados por el cliente
  const [tamanoId, setTamanoId] = useState(datos.tamanos[1]?.id || datos.tamanos[0]?.id);
  const [tecnicaId, setTecnicaId] = useState(datos.tecnicas[0]?.id);
  const [estiloId, setEstiloId] = useState(datos.estilos[1]?.id || datos.estilos[0]?.id);
  const [sujetoId, setSujetoId] = useState(datos.sujetos[0]?.id);

  // Controla la apertura del Drawer lateral
  const [drawerAbierto, setDrawerAbierto] = useState(false);

  // Estados del formulario de correo dentro del Drawer
  const [nombreCliente, setNombreCliente] = useState('');
  const [correoCliente, setCorreoCliente] = useState('');
  const [campoTrampa, setCampoTrampa] = useState(''); // Honeypot invisible anti-bots
  const [estadoEnvio, setEstadoEnvio] = useState('inactivo'); // inactivo | enviando | exito | error
  const [mensajeEstado, setMensajeEstado] = useState('');

  // Buscamos los objetos seleccionados actualmente
  const tamanoActual = datos.tamanos.find((t) => t.id === tamanoId) || datos.tamanos[0];
  const tecnicaActual = datos.tecnicas.find((t) => t.id === tecnicaId) || datos.tecnicas[0];
  const estiloActual = datos.estilos.find((e) => e.id === estiloId) || datos.estilos[0];

  // Si cambia a un tamaño más pequeño (ej. 8x11 máx 2 sujetos), ajustamos automáticamente
  const maxSujetos = tamanoActual.maxSujetos || 4;
  useEffect(() => {
    if (sujetoId > maxSujetos) {
      setSujetoId(maxSujetos);
    }
  }, [maxSujetos, sujetoId]);

  const sujetoSeguroId = Math.min(sujetoId, maxSujetos);
  const sujetoActual = datos.sujetos.find((s) => s.id === sujetoSeguroId) || datos.sujetos[0];

  // Bloquea el scroll del fondo y permite cerrar el Drawer con la tecla Escape
  useEffect(() => {
    if (!drawerAbierto) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerAbierto(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerAbierto]);

  // Cálculo exacto según tu tabla real del volante en datosWeb.js
  const precioBaseTabla =
    tamanoActual.preciosPorSujetos?.[sujetoActual.id] ?? tamanoActual.precioBase ?? 60;
  const extraTecnica = tecnicaActual.costoExtra || 0;
  const subtotal = precioBaseTabla + extraTecnica;
  const recargoEstilo = subtotal * ((estiloActual.recargoPorcentaje || 0) / 100);
  const precioEstimado = Math.round(subtotal + recargoEstilo);

  // Mensaje listo para WhatsApp
  const mensajeWhatsApp = encodeURIComponent(
    `Hola Jelvis (Ponce.Art), hice una cotización en tu página web:\n\n` +
      `• Tamaño: ${tamanoActual.nombre}\n` +
      `• Técnica: ${tecnicaActual.nombre}\n` +
      `• Nivel de detalle: ${estiloActual.nombre}\n` +
      `• Cantidad: ${sujetoActual.etiqueta}\n` +
      `• Valor aproximado: $${precioEstimado} ${datos.moneda}\n\n` +
      `Te envío mi foto de referencia para confirmar disponibilidad.`
  );

  // Abrir Drawer y reiniciar estado del formulario de correo
  const abrirDrawer = () => {
    setEstadoEnvio('inactivo');
    setMensajeEstado('');
    setDrawerAbierto(true);
  };

  // Enviar la cotización por correo usando PHP en Hostinger
  const manejarEnvioCorreo = async (e) => {
    e.preventDefault();
    if (!correoCliente.trim()) return;

    setEstadoEnvio('enviando');
    setMensajeEstado('');

    try {
      const respuesta = await fetch('./galeria/enviar-cotizacion.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: nombreCliente.trim() || 'Cliente',
          correo: correoCliente.trim(),
          tamanoId: tamanoActual.id,
          tecnicaId: tecnicaActual.id,
          estiloId: estiloActual.id,
          sujetoId: sujetoActual.id,
          website: campoTrampa,
        }),
      });

      const resultado = await respuesta.json();
      if (respuesta.ok && resultado?.ok) {
        setEstadoEnvio('exito');
        setMensajeEstado('¡Listo! Te enviamos la cotización a tu correo electrónico.');
      } else {
        throw new Error(resultado?.error || 'No se pudo enviar el correo en este momento.');
      }
    } catch (err) {
      setEstadoEnvio('error');
      setMensajeEstado(
        err.message || 'Hubo un problema al enviar el correo. Puedes solicitarla directo por WhatsApp.'
      );
    }
  };

  return (
    <section id="cotizador" className="gallery-surface py-16 sm:py-20 border-b border-white/10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Cabecera del Cotizador */}
        <div className="text-center space-y-2.5">
          <span className="inline-block rounded-full border border-[#D5B895]/40 bg-[#D5B895]/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-[#D5B895]">
            Calculadora Interactiva
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#F5F2EB]">
            {datos.titulo}
          </h2>
          <p className="text-sm sm:text-base text-[#B8B2A6] max-w-2xl mx-auto">
            {datos.subtitulo}
          </p>
        </div>

        {/* Tarjeta única con TODOS los filtros en una sola vista (SIN precios visibles afuera) */}
        <div className="mt-10 dark-luxury-card rounded-2xl border border-[#D5B895]/30 p-6 sm:p-8 shadow-2xl space-y-7">
          {/* FILTRO 1: TAMAÑO DE LA OBRA */}
          <div className="space-y-3">
            <label className="block font-serif text-lg text-[#F5F2EB]">
              1. Elige el Tamaño de la Obra:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {datos.tamanos.map((t) => {
                const seleccionado = t.id === tamanoId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTamanoId(t.id)}
                    className={`rounded-xl p-3.5 text-left border transition-all cursor-pointer ${
                      seleccionado
                        ? 'border-[#D5B895] bg-[#D5B895]/15 shadow-[0_0_20px_rgba(213,184,149,0.18)]'
                        : 'border-white/10 bg-[#121214] hover:border-[#D5B895]/40'
                    }`}
                  >
                    <div className="font-serif text-base font-semibold text-[#F5F2EB]">
                      {t.nombre}
                    </div>
                    <div className="text-xs text-[#D5B895] mt-0.5">{t.medidas}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* FILTRO 2 Y 3: TÉCNICA Y ESTILO EN LA MISMA FILA */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Filtro 2: Técnica */}
            <div className="space-y-3">
              <label className="block font-serif text-lg text-[#F5F2EB]">
                2. Técnica:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {datos.tecnicas.map((tec) => {
                  const seleccionado = tec.id === tecnicaId;
                  return (
                    <button
                      key={tec.id}
                      type="button"
                      onClick={() => setTecnicaId(tec.id)}
                      className={`rounded-xl p-3.5 text-left border transition-all cursor-pointer ${
                        seleccionado
                          ? 'border-[#D5B895] bg-[#D5B895]/15'
                          : 'border-white/10 bg-[#121214] hover:border-[#D5B895]/40'
                      }`}
                    >
                      <div className="font-serif text-base font-semibold text-[#F5F2EB]">
                        {tec.nombre}
                      </div>
                      <div className="text-xs text-[#A8A298] mt-0.5">{tec.detalle}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filtro 3: Nivel de Detalle */}
            <div className="space-y-3">
              <label className="block font-serif text-lg text-[#F5F2EB]">
                3. Nivel de Detalle:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {datos.estilos.map((est) => {
                  const seleccionado = est.id === estiloId;
                  return (
                    <button
                      key={est.id}
                      type="button"
                      onClick={() => setEstiloId(est.id)}
                      className={`rounded-xl p-3.5 text-left border transition-all cursor-pointer ${
                        seleccionado
                          ? 'border-[#D5B895] bg-[#D5B895]/15'
                          : 'border-white/10 bg-[#121214] hover:border-[#D5B895]/40'
                      }`}
                    >
                      <div className="font-serif text-base font-semibold text-[#F5F2EB]">
                        {est.nombre}
                      </div>
                      <div className="text-xs text-[#A8A298] mt-0.5">{est.detalle}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* FILTRO 4: CANTIDAD DE PERSONAS / MASCOTAS / OBJETOS */}
          <div className="space-y-3">
            <label className="block font-serif text-lg text-[#F5F2EB]">
              4. Cantidad de Personas, Mascotas u Objetos en la Obra:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {datos.sujetos.map((suj) => {
                const deshabilitado = suj.id > maxSujetos;
                const seleccionado = suj.id === sujetoSeguroId && !deshabilitado;
                return (
                  <button
                    key={suj.id}
                    type="button"
                    disabled={deshabilitado}
                    onClick={() => !deshabilitado && setSujetoId(suj.id)}
                    className={`rounded-xl p-3 text-center border transition-all ${
                      deshabilitado
                        ? 'border-white/5 bg-[#0E0E10] opacity-40 cursor-not-allowed'
                        : seleccionado
                        ? 'border-[#D5B895] bg-[#D5B895]/15 cursor-pointer'
                        : 'border-white/10 bg-[#121214] hover:border-[#D5B895]/40 cursor-pointer'
                    }`}
                  >
                    <div className="font-serif text-base font-semibold text-[#F5F2EB]">
                      {suj.etiqueta}
                    </div>
                    <div className="text-xs text-[#A8A298] mt-0.5">
                      {deshabilitado
                        ? suj.id === 3
                          ? 'Desde 11×14"'
                          : 'Solo en 12×15"'
                        : suj.descripcion}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* BOTÓN PRINCIPAL QUE ABRE EL DRAWER */}
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={abrirDrawer}
              className="btn-champagne inline-flex items-center justify-center gap-2 rounded-full px-10 py-3.5 text-sm sm:text-base font-semibold transition-transform hover:scale-105 cursor-pointer"
            >
              <IconoWeb nombre="lapiz" className="w-4 h-4" />
              <span>Cotizar Obra Ahora</span>
            </button>
          </div>
        </div>
      </div>

      {/* ====================================================================
          DRAWER LATERAL INDEPENDIENTE (Montado en document.body vía Portal)
          Cubre toda la pantalla sin quedar recortado por la sección.
         ==================================================================== */}
      {drawerAbierto &&
        createPortal(
          <div
            className="drawer-backdrop fixed inset-0 z-[999] flex justify-end bg-black/80 backdrop-blur-md"
            onClick={() => setDrawerAbierto(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Resumen de Cotización"
          >
            <aside
              onClick={(e) => e.stopPropagation()}
              className="drawer-panel relative h-[100dvh] w-full max-w-md bg-[#0E0E11] border-l border-[#D5B895]/30 shadow-[-20px_0_60px_rgba(0,0,0,0.95)] flex flex-col text-[#F5F2EB]"
            >
              {/* Línea dorada superior sutil */}
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D5B895] to-transparent shrink-0" />

              {/* Cabecera fija del Drawer */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#0E0E11]/95 px-6 py-4 shrink-0">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#D5B895]">
                    Ponce.Art · Cotización
                  </span>
                  <h3 className="font-serif text-2xl text-[#F5F2EB] leading-tight mt-0.5">
                    Resumen de tu Obra
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerAbierto(false)}
                  aria-label="Cerrar panel de cotización"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D5B895]/30 bg-white/[0.04] text-[#D5B895] hover:bg-[#D5B895] hover:text-[#141416] transition cursor-pointer shrink-0"
                >
                  ✕
                </button>
              </div>

              {/* Cuerpo desplazable independiente con scrollbar oscuro elegante */}
              <div className="drawer-scroll flex-1 overflow-y-auto px-6 py-5 space-y-4">
                {/* Bloque del Precio Estimado */}
                <div className="rounded-2xl border border-[#D5B895]/40 bg-gradient-to-b from-[#D5B895]/15 to-[#D5B895]/[0.04] px-5 py-4 text-center shadow-[0_0_30px_rgba(213,184,149,0.12)]">
                  <div className="text-[11px] uppercase tracking-[0.2em] text-[#D5B895]">
                    Valor Estimado de la Obra
                  </div>
                  <div className="font-serif text-4xl font-bold text-[#F5F2EB] mt-1">
                    ${precioEstimado}{' '}
                    <span className="text-base font-normal text-[#D5B895]">{datos.moneda}</span>
                  </div>
                  <p className="text-xs text-[#C8C2B6] mt-1.5">
                    Incluye Certificado de Autenticidad oficial firmado con código QR
                  </p>
                </div>

                {/* Detalle de las opciones elegidas */}
                <div className="rounded-xl border border-white/10 bg-[#151519] p-4 space-y-2 text-sm">
                  <div className="flex justify-between gap-3 border-b border-white/5 pb-1.5">
                    <span className="text-[#A8A298]">Tamaño</span>
                    <span className="font-medium text-[#F5F2EB] text-right">{tamanoActual.nombre}</span>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-white/5 pb-1.5">
                    <span className="text-[#A8A298]">Técnica</span>
                    <span className="font-medium text-[#F5F2EB] text-right">{tecnicaActual.nombre}</span>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-white/5 pb-1.5">
                    <span className="text-[#A8A298]">Nivel de detalle</span>
                    <span className="font-medium text-[#F5F2EB] text-right">{estiloActual.nombre}</span>
                  </div>
                  <div className="flex justify-between gap-3 border-b border-white/5 pb-1.5">
                    <span className="text-[#A8A298]">Cantidad</span>
                    <span className="font-medium text-[#F5F2EB] text-right">{sujetoActual.etiqueta}</span>
                  </div>
                  <div className="flex justify-between gap-3">
                    <span className="text-[#A8A298]">Entrega estimada</span>
                    <span className="font-medium text-[#D5B895] text-right">{tamanoActual.tiempoEstimado}</span>
                  </div>
                </div>

                {/* Aviso importante de constancia */}
                <div className="rounded-xl border border-[#D5B895]/35 bg-[#D5B895]/[0.08] p-3.5 text-xs leading-relaxed text-[#E5D8C6]">
                  <strong className="text-[#F5F2EB]">📌 Importante para confirmar tu encargo:</strong>{' '}
                  Si estás realmente interesado en realizar la obra, recuerda{' '}
                  <strong className="text-[#F5F2EB]">entregar o reenviar esta cotización directamente al dibujante</strong>{' '}
                  junto con tu fotografía de referencia para tener constancia oficial del pedido.
                </div>

                {/* Formulario para enviar la cotización al correo del cliente */}
                <form
                  onSubmit={manejarEnvioCorreo}
                  className="rounded-xl border border-[#D5B895]/25 bg-[#151519] p-4 space-y-2.5"
                >
                  <div className="flex items-center gap-2 text-sm font-medium text-[#F5F2EB]">
                    <IconoWeb nombre="correo" className="w-4 h-4 text-[#D5B895]" />
                    <span>Recibe esta cotización en tu correo</span>
                  </div>

                  {/* Campo trampa invisible (Honeypot) para bloquear bots */}
                  <input
                    type="text"
                    name="website"
                    value={campoTrampa}
                    onChange={(e) => setCampoTrampa(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <input
                    type="text"
                    maxLength={60}
                    value={nombreCliente}
                    onChange={(e) => setNombreCliente(e.target.value)}
                    placeholder="Tu nombre (opcional)"
                    className="w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 py-2 text-sm text-[#F5F2EB] placeholder-[#7F7A72] focus:border-[#D5B895] focus:outline-none"
                  />

                  <input
                    type="email"
                    required
                    maxLength={120}
                    value={correoCliente}
                    onChange={(e) => setCorreoCliente(e.target.value)}
                    placeholder="Tu correo electrónico *"
                    className="w-full rounded-lg border border-white/15 bg-[#0B0B0D] px-3.5 py-2 text-sm text-[#F5F2EB] placeholder-[#7F7A72] focus:border-[#D5B895] focus:outline-none"
                  />

                  <button
                    type="submit"
                    disabled={estadoEnvio === 'enviando'}
                    className="btn-champagne w-full inline-flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold cursor-pointer disabled:opacity-60"
                  >
                    <IconoWeb nombre="enviar" className="w-4 h-4" />
                    <span>
                      {estadoEnvio === 'enviando'
                        ? 'Enviando cotización...'
                        : 'Enviar cotización a mi correo'}
                    </span>
                  </button>

                  <p className="text-[11px] text-[#8E887E] text-center">
                    🔒 Conexión cifrada SSL · No almacenamos ni compartimos tu correo.
                  </p>

                  {estadoEnvio === 'exito' && (
                    <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
                      ✓ {mensajeEstado}
                    </p>
                  )}

                  {estadoEnvio === 'error' && (
                    <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
                      ⚠️ {mensajeEstado}
                    </p>
                  )}
                </form>

                {/* Divisor + Botón directo de WhatsApp */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-xs text-[#8E887E]">
                    <div className="h-px flex-1 bg-white/10" />
                    <span>o entrégala directo por WhatsApp</span>
                    <div className="h-px flex-1 bg-white/10" />
                  </div>

                  <a
                    href={`https://wa.me/${contacto.whatsappNumeroLink}?text=${mensajeWhatsApp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#D5B895]/45 bg-white/[0.04] py-2.5 text-sm font-medium text-[#F5F2EB] hover:border-[#D5B895] hover:bg-[#D5B895]/15 transition"
                  >
                    <IconoWeb nombre="whatsapp" className="w-4 h-4 text-[#D5B895]" />
                    <span>Solicitar este encargo por WhatsApp</span>
                  </a>
                </div>

                {/* Nota aclaratoria al pie */}
                <p className="text-[11px] leading-relaxed text-[#8E887E] italic border-t border-white/10 pt-3 pb-2">
                  {datos.notaAclaratoria}
                </p>
              </div>
            </aside>
          </div>,
          document.body
        )}
    </section>
  );
}

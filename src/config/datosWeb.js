/**
 * ============================================================================
 * ARCHIVO MAESTRO DE CONFIGURACIÓN — PONCE.ART (WEB PROFESIONAL)
 * ============================================================================
 * ¡HOLA JELVIS! Este es el ÚNICO archivo que necesitas abrir cuando quieras:
 *   1. Cambiar cualquier texto o frase de la página.
 *   2. Cambiar las fotos principales o agregar obras a la galería.
 *   3. Ajustar los precios y tamaños de tu Cotizador Dinámico.
 *   4. Actualizar tu número de WhatsApp, correo o redes sociales.
 */

export const datosWeb = {
  // ==========================================================================
  // 1. IDENTIDAD DEL ARTISTA Y BARRA DE NAVEGACIÓN (VISTA 1)
  // ==========================================================================
  artista: {
    monograma: "PA",
    marcaSuperior: "JELVIS J. PONCE E.",
    subtituloMarca: "Artista de Dibujo",
    saludoHero: "Hola, soy",
    nombreArtistico: "Jelvis J. Ponce E.",
    tituloEspecialidad: "Artista de Dibujo en Grafito especializado en Hiperrealismo",
    fraseInspiradora: "Transformo momentos, personas y emociones en obras de arte hechas a mano.",
    textoBotonHero: "Ver Galería",
    textoBotonMenu: "Solicitar un Retrato",
    // Imagen principal de la portada (guardada en public/galeria/portada/portada.jpg)
    imagenPortada: "https://ponceart.com/galeria/portada/senores.jpg",

    // Los 4 sellos debajo de la portada
    sellosGarantia: [
      { icono: "lapiz", titulo: "Retratos\nPersonalizados" },
      { icono: "cuadro", titulo: "Hiperrealismo\nen Grafito" },
      { icono: "medalla", titulo: "Piezas Únicas\ny Originales" },
      { icono: "envio", titulo: "Envíos\n(Panamá y exterior)" },
    ],
  },

  // ==========================================================================
  // 2. GALERÍA DE OBRAS (VISTA 2)
  // ==========================================================================
  // NOTA IMPORTANTE SOBRE TU ALMACÉN DE IMÁGENES:
  // - En tu PC y en Hostinger tienes las carpetas:
  //     public/galeria/retratos/
  //     public/galeria/personas/
  //     public/galeria/animales/
  //     public/galeria/cultura/
  //     public/galeria/paisajes/
  // - Cuando subas la web a Hostinger, si metes fotos nuevas en esas carpetas,
  //   se agregan automáticamente. Además, aquí abajo tienes la lista base donde
  //   puedes cambiar títulos o rutas cuando quieras.
  galeria: {
    titulo: "Galería de Obras",
    subtitulo: "Una colección de retratos y creaciones en grafito, donde cada trazo cuenta una historia.",
    categorias: ["Todo", "Retratos", "Parejas", "Animales", "Cultura", "Paisajes"],

    obras: [
      {
        id: "obra-1",
        titulo: "Amor Eterno — Retrato de Pareja",
        categoria: "Retratos",
        tecnica: "Grafito sobre papel de algodón · Hiperrealismo",
        imagen: "./galeria/retratos/retrato-pareja-principal.jpg",
      },
      {
        id: "obra-2",
        titulo: "Mirada Fiel — Golden Retriever",
        categoria: "Animales",
        tecnica: "Grafito y carboncillo · Textura de pelaje",
        imagen: "./galeria/animales/mascota-perro.jpg",
      },
      {
        id: "obra-3",
        titulo: "Inocencia — Retrato Infantil",
        categoria: "Personas",
        tecnica: "Hiperrealismo en grafito hecho a mano",
        imagen: "./galeria/personas/retrato-nina.jpg",
      },
      {
        id: "obra-4",
        titulo: "Fauna Silvestre — Iguana en Detalle",
        categoria: "Animales",
        tecnica: "Estudio hiperrealista de texturas en grafito",
        imagen: "./galeria/animales/iguana-textura.jpg",
      },
      {
        id: "obra-5",
        titulo: "Historia Viva — Panamá Viejo",
        categoria: "Paisajes",
        tecnica: "Arquitectura histórica en grafito",
        imagen: "./galeria/paisajes/panama-viejo.jpg",
      },
      {
        id: "obra-6",
        titulo: "Orgullo y Tradición — La Pollera Panameña",
        categoria: "Cultura",
        tecnica: "Hiperrealismo de orfebrería y encajes en grafito",
        imagen: "./galeria/cultura/empollerada-panama.jpg",
      },
    ],
  },

  // ==========================================================================
  // 3. SECCIÓN "SOBRE MÍ" (VISTA 3)
  // ==========================================================================
  sobreMi: {
    titulo: "Sobre mí",
    // Cambia esta foto en `public/galeria/foto-artista.jpg` por una foto tuya dibujando
    fotosArtista: ["https://ponceart.com/galeria/sobremi/j1.webp",
      "https://ponceart.com/galeria/sobremi/j2.webp",
      "https://ponceart.com/galeria/sobremi/j3.webp",],
    biografia:
      "Soy Jelvis J. Ponce E. (Ponce.Art), artista panameño apasionado por el dibujo en grafito y el hiperrealismo. A través del lápiz busco capturar la esencia, la emoción y los detalles que hacen única a cada persona y momento, entregando cada pieza con su Certificado de Autenticidad oficial.",
    detalles: [
      { icono: "lapiz", etiqueta: "Especialidad:", valor: "Dibujo en grafito (hiperrealismo)" },
      { icono: "ubicacion", etiqueta: "Ubicación:", valor: "Panamá" },
      { icono: "corazon", etiqueta: "Inspiración:", valor: "Personas, cultura y vida cotidiana" },
    ],
  },

  // ==========================================================================
  // 4. SECCIÓN "SERVICIOS" (VISTA 4)
  // ==========================================================================
  servicios: {
    titulo: "Servicios",
    subtitulo: "Elige el estilo y nivel de detalle que deseas para tu obra personalizada en grafito.",
    tarjetas: [
      {
        id: "serv-1",
        titulo: "Obra Hiperrealista",
        descripcion: "Mezcla de carboncillo y grafito. Su meta es ir más allá del realismo, creando imágenes tan precisas que parecen fotografías de alta resolución",
        imagen: "https://ponceart.com/galeria/servicios/hiperrealista.jpg",
      },
      {
        id: "serv-2",
        titulo: "Obra Realista",
        descripcion: "La idea es contar la verdad visual: lo que el ojo ve normalmente, con fidelidad pero sin obsesionarse con el detalle microscópico.",
        imagen: "https://ponceart.com/galeria/servicios/realista.jpg",
      },
    ],
  },

  // ==========================================================================
  // 5. SECCIÓN "PROCESO DE TRABAJO" (VISTA 5)
  // ==========================================================================
  proceso: {
    titulo: "Proceso de Trabajo",
    subtitulo: "Así convierto tu idea en una obra de arte:",
    pasos: [
      {
        numero: "1",
        titulo: "Solicitud",
        descripcion: "Cuéntame tu idea y envíame tu foto de referencia.",
        icono: "documento",
      },
      {
        numero: "2",
        titulo: "Boceto",
        descripcion: "Te muestro el encaje y avance inicial.",
        icono: "boceto",
      },
      {
        numero: "3",
        titulo: "Desarrollo",
        descripcion: "Trabajo el dibujo a mano con detalle y realismo.",
        icono: "lapiz",
      },
      {
        numero: "4",
        titulo: "Entrega",
        descripcion: "Recibe tu obra lista, protegida y con Certificado QR.",
        icono: "caja",
      },
    ],
  },

  // ==========================================================================
  // 6. SECCIÓN "COTIZADOR DINÁMICO EN UNA SOLA VISTA" (VISTA 6)
  // ==========================================================================
  // Aquí puedes cambiar los nombres de los tamaños y los valores en dólares ($).
  cotizador: {
    titulo: "Cotiza tu Obra Personalizada",
    subtitulo: "Selecciona las características de la obra que deseas en un solo vistazo y obtén un estimado inmediato.",
    moneda: "USD",
    notaAclaratoria:
      "* El valor mostrado es un estimado orientativo. Diferirá el precio por mascotas, objetos, estructuras, tipografías adicionales o retratos personalizados al revisar tu fotografía de referencia. Toda obra incluye Certificado de Autenticidad con QR.",

    // Filtro 1: Tamaños originales en pulgadas con tu tabla real de precios por cantidad de personas
    tamanos: [
      {
        id: "8x11",
        nombre: "8 × 11 pulgadas",
        medidas: "Recomendado: 1 a 2 personas",
        maxSujetos: 2,
        preciosPorSujetos: { 1: 60, 2: 70 },
        tiempoEstimado: "1 a 2 semanas",
      },
      {
        id: "11x14",
        nombre: "11 × 14 pulgadas",
        medidas: "Recomendado: 1 a 3 personas",
        maxSujetos: 3,
        preciosPorSujetos: { 1: 85, 2: 105, 3: 125 },
        tiempoEstimado: "2 a 3 semanas",
      },
      {
        id: "12x15",
        nombre: "12 × 15 pulgadas",
        medidas: "Recomendado: 1 a 4 personas",
        maxSujetos: 4,
        preciosPorSujetos: { 1: 90, 2: 115, 3: 125, 4: 130 },
        tiempoEstimado: "3 a 4 semanas",
      },
    ],

    // Filtro 2: Técnica (Grafito vs Color — el adicional de $35 se suma solo dentro del Drawer)
    tecnicas: [
      { id: "grafito", nombre: "Grafito (Blanco y Negro)", costoExtra: 0, detalle: "Trazos clásicos en grafito y carboncillo" },
      { id: "color", nombre: "Color Profesional", costoExtra: 35, detalle: "Lápices policromos de alta gama a color" },
    ],

    // Filtro 3: Nivel de Detalle (si deseas cobrar un % extra por Hiperrealismo, cambia recargoPorcentaje aquí)
    estilos: [
      { id: "realismo", nombre: "Realismo Artístico", recargoPorcentaje: 0, detalle: "Gran parecido, volumen y expresión natural" },
      { id: "hiperrealismo", nombre: "Hiperrealismo de Colección", recargoPorcentaje: 0, detalle: "Micro-detalle extremo en poros, luces y texturas" },
    ],

    // Filtro 4: Cantidad de Sujetos (Personas / Mascotas / Objetos principales)
    sujetos: [
      { id: 1, etiqueta: "1 Sujeto", descripcion: "1 persona, mascota u objeto" },
      { id: 2, etiqueta: "2 Sujetos", descripcion: "Pareja o 2 elementos" },
      { id: 3, etiqueta: "3 Sujetos", descripcion: "Grupo de 3 integrantes" },
      { id: 4, etiqueta: "4 Sujetos", descripcion: "Retrato familiar grupal" },
    ],
  },

  // ==========================================================================
  // 6B. SECCIÓN "MÉTODOS DE PAGO Y ENVÍOS INTERNACIONALES" (VISTA 6B)
  // ==========================================================================
  pagosYEnvios: {
    etiquetaSuperior: "Pagos y Envíos",
    tituloPagos: "Métodos de Pago",
    subtituloPagos: "Opciones cómodas y seguras para reservar y cancelar tu obra personalizada.",
    metodos: [
      {
        id: "efectivo",
        icono: "efectivo",
        nombre: "Efectivo",
        descripcion: "Pago presencial al momento de coordinar o recibir tu obra en Panamá.",
      },
      {
        id: "transferencia",
        icono: "transferencia",
        nombre: "Transferencia",
        descripcion: "Transferencias bancarias nacionales e internacionales de forma directa y segura.",
      },
      {
        id: "yappy",
        icono: "yappy",
        nombre: "Yappy",
        descripcion: "Pago rápido e instantáneo desde tu celular en todo Panamá.",
      },
    ],
    politicaAbono: "Para iniciar el arte deberás abonar el 50% y cancelas el resto cuando ya esté terminado.",
    enviosInternacionales: {
      etiqueta: "Alcance Internacional",
      titulo: "Dibujos y Envíos a Otros Países",
      descripcion:
        "¿Te encuentras fuera de Panamá? También realizamos retratos y obras por encargo para clientes en el extranjero. Cada dibujo se envía cuidadosamente protegido en embalaje especial rígido con número de seguimiento hacia América, Europa y otros destinos.",
      destacados: [
        "Encargos desde cualquier país",
        "Embalaje de alta protección",
        "Certificado de Autenticidad QR",
      ],
    },
  },

  // ==========================================================================
  // 7. SECCIÓN "CONTACTO" Y REDES OFICIALES (VISTA 7)
  // ==========================================================================
  contacto: {
    titulo: "Contacto",
    subtitulo: "¿Te gustaría un retrato personalizado?",
    whatsappMostrar: "+507 6489-5501", // <-- Pon aquí tu número visible
    whatsappNumeroLink: "50764895501", // <-- Solo números con el código 507 de Panamá
    correo: "ponce.art01@gmail.com", // <-- Pon aquí tu correo real
    instagramUsuario: "@_ponce.art",
    instagramUrl: "https://www.instagram.com/_ponce.art/",
    tiktokUsuario: "@_ponce.art",
    tiktokUrl: "https://www.tiktok.com/@_ponce.art",
    ubicacion: "Panamá",
    qrLandingUrl: "https://ponce-landing-art.github.io/ponce-landing-art/",
  },
};


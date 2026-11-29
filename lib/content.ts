/**
 * Homepage copy — Atlas v2, voice pass of 2026-11-28.
 * Relevo as a broad systems studio; the sales method is not published.
 * Direct LATAM Spanish, concrete over abstract, no anglicisms where Spanish works.
 * Rules: no clients, metrics, logos, testimonials, case studies or names.
 * Every demo states its maturity honestly.
 */

export const nav = [
  { href: "#soluciones", label: "Soluciones", folio: "04" },
  { href: "#systems-lab", label: "Systems Lab", folio: "05" },
  { href: "#metodo", label: "Método", folio: "06" },
  { href: "#estudio", label: "Estudio", folio: "07" },
] as const;

export const primaryCta = { href: "#conversacion", label: "Exploremos tu operación" } as const;

export const atlas = { title: "Atlas de operaciones", edition: "Vol. 01" } as const;

export const hero = {
  /** Lead-in that reads into the headline as one sentence. */
  eyebrow: "Co-construimos contigo",
  /*
   * "Co-construimos contigo" + voice B (people first). Working draft, pending Julio.
   * Rejected: "Que tu operación no dependa de copiar y pegar." (too small for the brand).
   */
  title: "Sistemas que trabajan para tu equipo.",
  titleLines: ["Sistemas que", "trabajan para", "tu equipo."],
  secondaryCta: { href: "#systems-lab", label: "Probar la demo" },
  figure: {
    number: "Lám. 01",
    caption: "Tu equipo, al centro",
    description:
      "Diagrama conceptual. Un equipo de tres personas está quieto en el centro; alrededor, los anillos del sistema " +
      "llevan el trabajo y se lo entregan resuelto a cada una. El equipo va cambiando: ventas, operaciones y finanzas; " +
      "e-commerce, logística y atención; compras, personas y gerencia. En cada equipo, una tarea espera la aprobación " +
      "de una persona antes de seguir. No representa una plataforma existente.",
    /*
     * Teams the figure cycles through. Each task index maps to a fixed person
     * (0,1,2,0,1,2); task 1 always waits for person 1's approval.
     */
    teams: [
      {
        people: [
          { n: "01", name: "Ventas", detail: "Recibe pedidos listos" },
          { n: "02", name: "Operaciones", detail: "Aprueba excepciones" },
          { n: "03", name: "Finanzas", detail: "Revisa, no transcribe" },
        ],
        tasks: ["Pedido", "Solicitud", "Factura", "Cotización", "Reporte", "Conciliación"],
      },
      {
        people: [
          { n: "01", name: "E-commerce", detail: "Catálogo siempre al día" },
          { n: "02", name: "Logística", detail: "Aprueba despachos" },
          { n: "03", name: "Atención", detail: "Responde con contexto" },
        ],
        tasks: ["Pedido web", "Despacho", "Reclamo", "Ficha", "Inventario", "Devolución"],
      },
      {
        people: [
          { n: "01", name: "Compras", detail: "Repone a tiempo" },
          { n: "02", name: "Personas", detail: "Aprueba sin planillas" },
          { n: "03", name: "Gerencia", detail: "Decide con datos de hoy" },
        ],
        tasks: ["Compra", "Vacaciones", "Reporte", "Proveedor", "Turno", "Presupuesto"],
      },
    ],
    legend: { team: "Tu equipo", work: "Trabajo del sistema" },
    motion: { pause: "Pausar movimiento", play: "Reanudar movimiento" },
  },
} as const;

export const problem = {
  id: "problema",
  folio: "02",
  kicker: "Lo que no se ve",
  title: ["Tu empresa funciona.", "Pero demasiado trabajo todavía depende de alguien."],
  /** Lám. 02: what people say, corrected in the margin with what is really going on. */
  heard: "¿Te suena?",
  real: "Lo que de verdad pasa",
  pairs: [
    { quote: "¿Cuál es el precio bueno?", real: "El mismo dato dice cosas distintas según dónde lo mires." },
    { quote: "Eso está en algún correo.", real: "La información está escrita para personas, no para sistemas." },
    { quote: "Lo copio del correo al sistema, todos los días.", real: "Las conexiones entre tus sistemas son personas." },
    { quote: "Nos enteramos por el reclamo.", real: "El error lo descubre el cliente, y tarde." },
  ],
} as const;

export const vision = {
  id: "vision",
  folio: "03",
  kicker: "Visión",
  title: "No necesitas convertirte en una empresa tecnológica para operar como una.",
  body: "La IA no ordena una operación desordenada: la amplifica. Por eso partimos por la base y dejamos las decisiones en tu equipo.",
  figure: {
    number: "Lám. 03",
    caption: "Arquitectura de una operación",
    description:
      "Diagrama de cuatro capas apiladas. Abajo, los datos y sistemas que ya existen: ERP, CRM, documentos y APIs. " +
      "Encima, aplicaciones y flujos. Luego, inteligencia y orquestación. Arriba, las personas, que definen objetivos y aprueban decisiones. " +
      "Diagrama conceptual, no una plataforma existente.",
    layers: [
      { code: "C4", name: "Personas", detail: "Deciden y aprueban" },
      { code: "C3", name: "Inteligencia", detail: "Analiza y propone" },
      { code: "C2", name: "Aplicaciones", detail: "Custom Apps y flujos" },
      { code: "C1", name: "Datos", detail: "ERP, CRM y documentos" },
    ],
  },
} as const;

export const solutions = {
  id: "soluciones",
  folio: "04",
  kicker: "Soluciones",
  title: "Tu empresa es única. Sus herramientas también pueden serlo.",
  body: "Cuatro formas de construir, en cuatro áreas de tu empresa.",
  note: "Ejemplos, no productos cerrados. Si algo que ya existe te sirve mejor, te lo diremos.",
  capabilities: [
    { code: "A01", name: "Automatización inteligente" },
    { code: "A02", name: "Custom Apps" },
    { code: "A03", name: "Sistemas conectados" },
    { code: "A04", name: "Inteligencia operativa" },
  ],
  domains: [
    {
      name: "Comercial",
      cells: [
        "Cotizaciones en borrador",
        "Un catálogo completo y único",
        "Pedidos directo al ERP",
        "Oportunidades sin seguimiento",
      ],
    },
    {
      name: "Operaciones",
      cells: [
        "Documentos leídos y enrutados",
        "Aprobaciones sin cadenas de correo",
        "Un dato, en todas partes",
        "Dónde se atascan los procesos",
      ],
    },
    {
      name: "Personas y equipos",
      cells: [
        "Solicitudes a quien corresponde",
        "Turnos fuera del Excel",
        "Altas en todos los sistemas",
        "Carga de trabajo visible",
      ],
    },
    {
      name: "Finanzas y administración",
      cells: [
        "Conciliación con revisión humana",
        "Gastos aprobados en un lugar",
        "Facturas del correo al contable",
        "Flujo de caja con contexto",
      ],
    },
  ],
} as const;

export const lab = {
  id: "systems-lab",
  folio: "05",
  kicker: "Systems Lab",
  title: "Así se ve una operación más inteligente.",
  body: "Demos para mostrar, no para prometer. Cada una dice en qué estado está.",
  maturity: ["Concepto", "Prototipo interactivo", "Demo probada", "Sistema en uso"],
  demo: {
    name: "Catalog Intelligence",
    maturity: 1,
    summary: "Encuentra errores en un catálogo y propone correcciones. Tú apruebas.",
    disclaimer: "Datos sintéticos · simulación sin IA, en tu navegador.",
  },
  upcoming: [
    { name: "Operación documental", maturity: 0 },
    { name: "Consola operativa", maturity: 0 },
  ],
} as const;

export const method = {
  id: "metodo",
  folio: "06",
  kicker: "Método",
  title: "Desde el problema hasta el sistema funcionando.",
  body: "Siempre sabes qué hacemos y qué te toca decidir.",
  rows: ["Hacemos", "Recibes", "Decides tú"],
  stages: [
    {
      n: "01",
      name: "Entendemos",
      cells: [
        "Seguimos un caso real de principio a fin",
        "Un mapa de tu operación",
        "Qué resolver primero",
      ],
    },
    {
      n: "02",
      name: "Diseñamos",
      cells: [
        "Alcance, permisos y cómo medir",
        "Una propuesta con alcance y plazos",
        "Qué entra y quién aprueba",
      ],
    },
    {
      n: "03",
      name: "Construimos",
      cells: [
        "Integramos por partes, con casos reales",
        "Un sistema funcionando",
        "Cuándo está listo",
      ],
    },
    {
      n: "04",
      name: "Evolucionamos",
      cells: [
        "Medimos, ajustamos y mantenemos",
        "Mejoras con uso real",
        "Hacia dónde crecer",
      ],
    },
  ],
} as const;

export const studio = {
  id: "estudio",
  folio: "07",
  kicker: "Estudio",
  title: "Una nota antes de empezar.",
  letter: [
    "Relevo viene del latín relevare: hacer ligero lo que pesa.",
    "Eso buscamos en cada sistema. Que la tecnología cargue con lo repetitivo, y tu equipo, con las decisiones.",
  ],
  signature: "— Relevo Studio",
  principles: [
    { n: "i", name: "Claridad antes que complejidad" },
    { n: "ii", name: "Evidencia antes que promesas" },
    { n: "iii", name: "Personas a cargo" },
    { n: "iv", name: "Sistemas, no decoración" },
  ],
} as const;

export const conversation = {
  id: "conversacion",
  folio: "08",
  kicker: "Conversemos",
  title: "¿Qué parte de tu operación podría funcionar mejor?",
  body: "Una frase, dos preguntas y una primera hipótesis. Sin dejar tus datos.",
  areas: ["el área comercial", "operaciones", "la gestión de personas", "finanzas y administración", "otra área"],
  teams: ["1 a 5 personas", "6 a 20 personas", "Más de 20"],
  tools: ["Excel o Sheets", "WhatsApp", "Correo", "ERP", "CRM", "Papel"],
  email: "hello@relevostudio.com",
  mailCta: "Escríbenos con esto",
  mailNote: "Se abre tu correo con este borrador. Nada se envía hasta que tú lo mandes.",
  mailSubject: "Conversemos sobre mi operación",
} as const;

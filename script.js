// WhatsApp oficial de TECGO (extraído de los flyers: 980 053 992)
const TECGO_WHATSAPP_NUMBER = "51980053992";
const PRESENCIAL_VENUE = "Colegio Santa María de Fátima (Ref.: Al costado de la Bombonera)";

const WORKSHOPS = [
  {
    id: "robotica-ev3",
    title: "Robótica con LEGO EV3",
    selectValue: "Robótica con EV3 (Presencial)",
    category: "tech-ia",
    modalities: ["presencial"],
    modalityLabel: "Presencial",
    modalityBadgeClass: "badge--gold",
    ageRange: "6 a 15 años",
    startDate: "11 de enero",
    tagline: "¡Diseña, construye y programa tus propios robots reales!",
    image: "Taller de Robótica EV3 con Inscripciones.png",
    venue: PRESENCIAL_VENUE,
    bullets: [
      "Armado mecánico y sensores con kits LEGO Mindstorms EV3",
      "Programación lógica de movimientos y retos autónomos",
      "Grupos divididos por edad: 6 a 8 años y 9 a 15 años"
    ],
    schedules: [
      "Grupo 1 (6 a 8 años): Lunes y Miércoles · 10:00 a.m. a 11:00 a.m.",
      "Grupo 2 (6 a 8 años): Martes y Jueves · 10:00 a.m. a 11:00 a.m.",
      "Grupo 3 (9 a 15 años): Lunes y Miércoles · 11:00 a.m. a 12:00 m."
    ],
    description:
      "Taller presencial en el Colegio Santa María de Fátima donde niños y adolescentes diseñan, ensamblan y programan robots funcionales con tecnología EV3."
  },
  {
    id: "impresion-3d",
    title: "Taller de Impresión 3D",
    selectValue: "Impresión 3D (Presencial)",
    category: "maker",
    modalities: ["presencial"],
    modalityLabel: "Presencial",
    modalityBadgeClass: "badge--gold",
    ageRange: "8 años en adelante",
    startDate: "Lunes 11 de enero",
    tagline: "¡Diseña y crea tus propios modelos 3D del computador a la realidad!",
    image: "Taller de Impresión 3D con Contacto.png",
    venue: PRESENCIAL_VENUE,
    bullets: [
      "Modelado tridimensional pensado para niños y adolescentes",
      "Preparación de archivos y configuración de impresoras 3D",
      "Fabricación de piezas, figuras, engranajes y prototipos"
    ],
    schedules: [
      "Lunes y Miércoles · 9:00 a.m. a 10:00 a.m. (Inicio: Lunes 11 de Enero)"
    ],
    description:
      "Aprende a diseñar objetos en 3D desde cero e imprimirlos físicamente en nuestro laboratorio presencial del Colegio Santa María de Fátima."
  },
  {
    id: "electronica-presencial",
    title: "Electrónica Kids (Presencial)",
    selectValue: "Electrónica Kids - Presencial (Incluye Kit)",
    category: "tech-ia",
    modalities: ["presencial"],
    modalityLabel: "Presencial · Incluye Kit",
    modalityBadgeClass: "badge--gold",
    ageRange: "8 años en adelante",
    startDate: "11 de enero",
    tagline: "¡Aprende, experimenta y crea tus propios circuitos con tu Kit incluido!",
    image: "Volante neón de Electrónica Kids con contactos.png",
    venue: PRESENCIAL_VENUE,
    bullets: [
      "Incluye su Kit de Electrónica completo para practicar",
      "Armado de circuitos reales en protoboard con LEDs y resistencias",
      "Uso seguro de componentes y multímetro paso a paso"
    ],
    schedules: [
      "Horario presencial: 12:00 m. a 1:00 p.m. (Inicio: 11 de enero)"
    ],
    description:
      "Taller presencial práctico donde cada estudiante recibe su Kit de Electrónica para armar circuitos luminosos, alarmas y proyectos funcionales."
  },
  {
    id: "arquitectura-presencial",
    title: "Arquitectura Kids (Presencial)",
    selectValue: "Arquitectura Kids (Presencial)",
    category: "maker",
    modalities: ["presencial"],
    modalityLabel: "Presencial",
    modalityBadgeClass: "badge--gold",
    ageRange: "7 años en adelante",
    startDate: "12 de enero",
    tagline: "¡Diseña, modela y construye tus propias ideas y maquetas!",
    image: "Flyer Arquitectura Kids con inscripciones.png",
    venue: PRESENCIAL_VENUE,
    bullets: [
      "Diseño de planos y distribución creativa de espacios",
      "Construcción de maquetas arquitectónicas físicas",
      "Introducción al modelado espacial desde los 7 años"
    ],
    schedules: [
      "Martes y Jueves · 11:00 a.m. a 12:00 m. (Inicio: 12 de Enero)"
    ],
    description:
      "Versión presencial en el Colegio Santa María de Fátima enfocada en diseñar espacios, interpretar planos y construir maquetas reales en equipo."
  },
  {
    id: "escultura-yeso",
    title: "Escultura con Yeso",
    selectValue: "Escultura con Yeso (Presencial)",
    category: "arte-mente",
    modalities: ["presencial"],
    modalityLabel: "Presencial",
    modalityBadgeClass: "badge--pink",
    ageRange: "7 años en adelante",
    startDate: "12 de enero",
    tagline: "¡Crea, moldea y pinta tus propias esculturas en yeso!",
    image: "Taller de Escultura con Yeso_ ¡Inscríbete!.png",
    venue: PRESENCIAL_VENUE,
    bullets: [
      "Técnicas de vaciado y desmoldado seguro en yeso",
      "Creación de figuras, animales y personajes tridimensionales",
      "Acabado artístico, color y pintura creativa"
    ],
    schedules: [
      "Martes y Jueves · 12:00 m. a 1:00 p.m. (Inicio: 12 de Enero)"
    ],
    description:
      "Un taller presencial artístico y sensorial donde niños desde los 7 años crean sus propias piezas en yeso y las personalizan con pintura."
  },
  {
    id: "abaco-rubik",
    title: "Ábaco Japonés y Cubo Rubik",
    selectValue: "Ábaco Japonés y Cubo Rubik (Presencial)",
    category: "arte-mente",
    modalities: ["presencial"],
    modalityLabel: "Presencial",
    modalityBadgeClass: "badge--violet",
    ageRange: "7 años en adelante",
    startDate: "Martes 12 de enero",
    tagline: "Agiliza tu cálculo mental, mejora tu concentración y lógica.",
    image: "Taller de Ábaco y Cubo Rubik Neon (1).png",
    venue: PRESENCIAL_VENUE,
    bullets: [
      "Cálculo mental veloz mediante Ábaco Japonés (Soroban)",
      "Resolución paso a paso del Cubo Rubik y algoritmos visuales",
      "Fortalece la atención, memoria y razonamiento lógico"
    ],
    schedules: [
      "Martes y Jueves · 9:00 a.m. a 10:00 a.m. (Inicio: Martes 12 de Enero)"
    ],
    description:
      "Entrenamiento cognitivo integral en sede presencial para potenciar las habilidades matemáticas, espaciales y de concentración desde los 7 años."
  },
  {
    id: "carpinteria-laser",
    title: "Carpintería Digital: Corte y Láser CO2",
    selectValue: "Carpintería Digital: Máquinas de Corte y Láser CO2 (Presencial)",
    category: "maker",
    modalities: ["presencial"],
    modalityLabel: "Presencial FabLab",
    modalityBadgeClass: "badge--gold",
    ageRange: "9 años en adelante",
    startDate: "Consultar turnos",
    tagline: "Diseño vectorial y fabricación de piezas con máquina láser CO2.",
    icon: "⚡",
    artGradient: "linear-gradient(135deg, #4c1d95, #be185d)",
    artSub: "Máquinas de Corte · Láser CO2 · Ensambles en madera",
    venue: PRESENCIAL_VENUE,
    bullets: [
      "Vectorización y diseño digital para corte y grabado láser",
      "Carpintería digital: maquetas, cajas, encastres y letreros",
      "Operación asistida y segura bajo supervisión constante"
    ],
    schedules: [
      "Presencial en laboratorio Maker TECGO (consultar disponibilidad de turno)"
    ],
    description:
      "Combinamos carpintería y fabricación digital usando máquinas de corte y láser CO2 para convertir diseños digitales en objetos de madera y acrílico."
  },
  {
    id: "electronica-virtual",
    title: "Electrónica Kids (Virtual + Kit)",
    selectValue: "Electrónica Kids - Virtual (Incluye Kit)",
    category: "tech-ia",
    modalities: ["virtual"],
    modalityLabel: "Virtual · Incluye Kit",
    modalityBadgeClass: "badge--cyan",
    ageRange: "8 años en adelante",
    startDate: "11 de enero",
    tagline: "¡Construye, experimenta y aprende electrónica desde casa con tu Kit!",
    image: "Taller de Electrónica Kids TECGo.png",
    bullets: [
      "Incluye Kit de Electrónica físico para experimentar en vivo",
      "Aprende conceptos básicos de electricidad y componentes",
      "Realiza proyectos funcionales desarrollando pensamiento lógico"
    ],
    schedules: [
      "Grupo 1: Lunes y Miércoles · 4:00 p.m. a 5:00 p.m.",
      "Grupo 2: Martes y Jueves · 5:00 p.m. a 6:00 p.m."
    ],
    description:
      "Clases virtuales en vivo guiadas por un instructor donde los chicos arman circuitos reales en su propio Kit de Electrónica TECGO desde casa."
  },
  {
    id: "arquitectura-virtual",
    title: "Arquitectura Kids (Virtual)",
    selectValue: "Arquitectura Kids (Virtual)",
    category: "maker",
    modalities: ["virtual"],
    modalityLabel: "Virtual",
    modalityBadgeClass: "badge--cyan",
    ageRange: "Grupo 1: 8-10 · Grupo 2: 11+",
    startDate: "11 de enero",
    tagline: "¡Diseña espacios, crea maquetas y explora la arquitectura en vivo!",
    image: "Taller de Arquitectura Kids.png",
    bullets: [
      "Diseña espacios habitables y lee planos básicos",
      "Crea maquetas creativas guiadas en clase en vivo",
      "Grupos diferenciados: 8 a 10 años y 11 años en adelante"
    ],
    schedules: [
      "Grupo 1 (8 a 10 años): Lunes y Miércoles · 5:00 p.m. a 6:00 p.m.",
      "Grupo 2 (11 años en adelante): Martes y Jueves · 4:00 p.m. a 5:00 p.m."
    ],
    description:
      "Modalidad virtual de Arquitectura Kids organizada en dos grupos de edad para desarrollar visión espacial, diseño de planos y maquetismo."
  },
  {
    id: "ia-escolares",
    title: "Inteligencia Artificial para Escolares",
    selectValue: "Inteligencia Artificial para Escolares (Virtual)",
    category: "tech-ia",
    modalities: ["virtual"],
    modalityLabel: "Virtual",
    modalityBadgeClass: "badge--cyan",
    ageRange: "8 años en adelante",
    startDate: "11 de enero",
    tagline: "¡Aprende a usar la IA de forma creativa, segura y productiva!",
    image: "Taller de Inteligencia Artificial para Escolares.png",
    bullets: [
      "Crea música y genera videos con herramientas de IA",
      "Diseña miniaturas y edita contenido escolar o creativo",
      "Uso ético, seguro y productivo de la Inteligencia Artificial"
    ],
    schedules: [
      "Grupo 1: Lunes y Miércoles · 6:00 p.m. a 7:00 p.m.",
      "Grupo 2: Martes y Jueves · 6:00 p.m. a 7:00 p.m."
    ],
    description:
      "Taller virtual orientado a escolares desde los 8 años para dominar herramientas modernas de IA en creación multimedia y apoyo académico responsable."
  },
  {
    id: "robotica-virtual",
    title: "Robótica Creativa en Tinkercad",
    selectValue: "Robótica Creativa en Tinkercad (Virtual)",
    category: "tech-ia",
    modalities: ["virtual"],
    modalityLabel: "Virtual",
    modalityBadgeClass: "badge--cyan",
    ageRange: "8 años en adelante",
    startDate: "12 de enero",
    tagline: "¡Diseña, programa y simula tus propios robots en Tinkercad!",
    image: "Taller TECGO_ Robótica Creativa Virtual.png",
    bullets: [
      "Diseña proyectos robóticos y circuitos virtuales",
      "Programa su funcionamiento paso a paso",
      "Simula en tiempo real usando Tinkercad desde el navegador"
    ],
    schedules: [
      "Martes y Jueves · 7:00 p.m. a 8:00 p.m. (Inicio: 12 de enero)"
    ],
    description:
      "Ideal para aprender robótica y programación sin necesidad de hardware previo, simulando placas, sensores y robots completos en Tinkercad."
  },
  {
    id: "youtuber-kids",
    title: "YouTuber Kids IA en Acción",
    selectValue: "YouTuber Kids IA (Virtual)",
    category: "tech-ia",
    modalities: ["virtual"],
    modalityLabel: "Virtual",
    modalityBadgeClass: "badge--violet",
    ageRange: "8 años en adelante",
    startDate: "11 de enero",
    tagline: "Crea música con IA, edita videos, diseña miniaturas y lanza tu canal.",
    image: "Taller YouTuber Kids IA en acción.png",
    bullets: [
      "Crea música con IA y genera/edita videos dinámicos",
      "Diseña miniaturas (Thumbnails), banners y logos propios",
      "Estructura y lanza tu canal de YouTube de manera segura"
    ],
    schedules: [
      "Lunes y Miércoles · 7:00 p.m. a 8:00 p.m. (Inicio: 11 de enero)"
    ],
    description:
      "Taller virtual de creación digital y comunicación audiovisual potenciada por IA para que los chicos produzcan contenido de calidad."
  }
];

const ALL_SCHEDULES = [
  // Presenciales (Mañanas)
  {
    modality: "presencial",
    dayGroup: "lun-mie",
    dayLabel: "Lunes y Miércoles",
    time: "9:00 a.m. a 10:00 a.m.",
    title: "Impresión 3D",
    age: "8 años en adelante",
    startDate: "Lunes 11 de enero",
    venue: "Colegio Santa María de Fátima",
    workshopId: "impresion-3d"
  },
  {
    modality: "presencial",
    dayGroup: "mar-jue",
    dayLabel: "Martes y Jueves",
    time: "9:00 a.m. a 10:00 a.m.",
    title: "Ábaco Japonés y Cubo Rubik",
    age: "7 años en adelante",
    startDate: "Martes 12 de enero",
    venue: "Colegio Santa María de Fátima",
    workshopId: "abaco-rubik"
  },
  {
    modality: "presencial",
    dayGroup: "lun-mie",
    dayLabel: "Lunes y Miércoles",
    time: "10:00 a.m. a 11:00 a.m.",
    title: "Robótica con EV3 — Grupo 1",
    age: "6 a 8 años",
    startDate: "11 de enero",
    venue: "Colegio Santa María de Fátima",
    workshopId: "robotica-ev3"
  },
  {
    modality: "presencial",
    dayGroup: "mar-jue",
    dayLabel: "Martes y Jueves",
    time: "10:00 a.m. a 11:00 a.m.",
    title: "Robótica con EV3 — Grupo 2",
    age: "6 a 8 años",
    startDate: "11 de enero",
    venue: "Colegio Santa María de Fátima",
    workshopId: "robotica-ev3"
  },
  {
    modality: "presencial",
    dayGroup: "lun-mie",
    dayLabel: "Lunes y Miércoles",
    time: "11:00 a.m. a 12:00 m.",
    title: "Robótica con EV3 — Grupo 3",
    age: "9 a 15 años",
    startDate: "11 de enero",
    venue: "Colegio Santa María de Fátima",
    workshopId: "robotica-ev3"
  },
  {
    modality: "presencial",
    dayGroup: "mar-jue",
    dayLabel: "Martes y Jueves",
    time: "11:00 a.m. a 12:00 m.",
    title: "Arquitectura Kids (Presencial)",
    age: "7 años en adelante",
    startDate: "12 de enero",
    venue: "Colegio Santa María de Fátima",
    workshopId: "arquitectura-presencial"
  },
  {
    modality: "presencial",
    dayGroup: "all-days",
    dayLabel: "Turno Mediodía",
    time: "12:00 m. a 1:00 p.m.",
    title: "Electrónica Kids (Presencial + Kit)",
    age: "8 años en adelante",
    startDate: "11 de enero",
    venue: "Colegio Santa María de Fátima",
    workshopId: "electronica-presencial"
  },
  {
    modality: "presencial",
    dayGroup: "mar-jue",
    dayLabel: "Martes y Jueves",
    time: "12:00 m. a 1:00 p.m.",
    title: "Escultura con Yeso",
    age: "7 años en adelante",
    startDate: "12 de enero",
    venue: "Colegio Santa María de Fátima",
    workshopId: "escultura-yeso"
  },
  // Virtuales (Tardes)
  {
    modality: "virtual",
    dayGroup: "lun-mie",
    dayLabel: "Lunes y Miércoles",
    time: "4:00 p.m. a 5:00 p.m.",
    title: "Electrónica Kids (Virtual + Kit) — Grupo 1",
    age: "8 años en adelante",
    startDate: "11 de enero",
    venue: "En vivo Online",
    workshopId: "electronica-virtual"
  },
  {
    modality: "virtual",
    dayGroup: "mar-jue",
    dayLabel: "Martes y Jueves",
    time: "4:00 p.m. a 5:00 p.m.",
    title: "Arquitectura Kids (Virtual) — Grupo 2",
    age: "11 años en adelante",
    startDate: "11 de enero",
    venue: "En vivo Online",
    workshopId: "arquitectura-virtual"
  },
  {
    modality: "virtual",
    dayGroup: "lun-mie",
    dayLabel: "Lunes y Miércoles",
    time: "5:00 p.m. a 6:00 p.m.",
    title: "Arquitectura Kids (Virtual) — Grupo 1",
    age: "8 a 10 años",
    startDate: "11 de enero",
    venue: "En vivo Online",
    workshopId: "arquitectura-virtual"
  },
  {
    modality: "virtual",
    dayGroup: "mar-jue",
    dayLabel: "Martes y Jueves",
    time: "5:00 p.m. a 6:00 p.m.",
    title: "Electrónica Kids (Virtual + Kit) — Grupo 2",
    age: "8 años en adelante",
    startDate: "11 de enero",
    venue: "En vivo Online",
    workshopId: "electronica-virtual"
  },
  {
    modality: "virtual",
    dayGroup: "lun-mie",
    dayLabel: "Lunes y Miércoles",
    time: "6:00 p.m. a 7:00 p.m.",
    title: "IA para Escolares — Grupo 1",
    age: "8 años en adelante",
    startDate: "11 de enero",
    venue: "En vivo Online",
    workshopId: "ia-escolares"
  },
  {
    modality: "virtual",
    dayGroup: "mar-jue",
    dayLabel: "Martes y Jueves",
    time: "6:00 p.m. a 7:00 p.m.",
    title: "IA para Escolares — Grupo 2",
    age: "8 años en adelante",
    startDate: "11 de enero",
    venue: "En vivo Online",
    workshopId: "ia-escolares"
  },
  {
    modality: "virtual",
    dayGroup: "lun-mie",
    dayLabel: "Lunes y Miércoles",
    time: "7:00 p.m. a 8:00 p.m.",
    title: "YouTuber Kids IA",
    age: "8 años en adelante",
    startDate: "11 de enero",
    venue: "En vivo Online",
    workshopId: "youtuber-kids"
  },
  {
    modality: "virtual",
    dayGroup: "mar-jue",
    dayLabel: "Martes y Jueves",
    time: "7:00 p.m. a 8:00 p.m.",
    title: "Robótica en Tinkercad",
    age: "8 años en adelante",
    startDate: "12 de enero",
    venue: "En vivo Online",
    workshopId: "robotica-virtual"
  }
];

const OFFICIAL_FLYERS = [
  {
    src: "Taller de Robótica EV3 con Inscripciones.png",
    title: "Robótica con EV3",
    subtitle: "Presencial · Inicio 11 de enero",
    modality: "presencial"
  },
  {
    src: "Taller de Impresión 3D con Contacto.png",
    title: "Impresión 3D",
    subtitle: "Presencial · Inicio 11 de enero",
    modality: "presencial"
  },
  {
    src: "Volante neón de Electrónica Kids con contactos.png",
    title: "Electrónica Kids (Incluye Kit)",
    subtitle: "Presencial · Inicio 11 de enero",
    modality: "presencial"
  },
  {
    src: "Flyer Arquitectura Kids con inscripciones.png",
    title: "Arquitectura Kids",
    subtitle: "Presencial · Inicio 12 de enero",
    modality: "presencial"
  },
  {
    src: "Taller de Escultura con Yeso_ ¡Inscríbete!.png",
    title: "Escultura con Yeso",
    subtitle: "Presencial · Inicio 12 de enero",
    modality: "presencial"
  },
  {
    src: "Taller de Ábaco y Cubo Rubik Neon (1).png",
    title: "Ábaco Japonés y Cubo Rubik",
    subtitle: "Presencial · Inicio 12 de enero",
    modality: "presencial"
  },
  {
    src: "Taller de Electrónica Kids TECGo.png",
    title: "Electrónica Kids (Incluye Kit)",
    subtitle: "Virtual · Inicio 11 de enero",
    modality: "virtual"
  },
  {
    src: "Taller de Arquitectura Kids.png",
    title: "Arquitectura Kids",
    subtitle: "Virtual · Inicio 11 de enero",
    modality: "virtual"
  },
  {
    src: "Taller de Inteligencia Artificial para Escolares.png",
    title: "Inteligencia Artificial para Escolares",
    subtitle: "Virtual · Inicio 11 de enero",
    modality: "virtual"
  },
  {
    src: "Taller TECGO_ Robótica Creativa Virtual.png",
    title: "Robótica en Tinkercad",
    subtitle: "Virtual · Inicio 12 de enero",
    modality: "virtual"
  },
  {
    src: "Taller YouTuber Kids IA en acción.png",
    title: "YouTuber Kids IA",
    subtitle: "Virtual · Inicio 11 de enero",
    modality: "virtual"
  }
];

const workshopsGrid = document.getElementById("workshopsGrid");
const scheduleGrid = document.getElementById("scheduleGrid");
const flyersGrid = document.getElementById("flyersGrid");
const workshopModal = document.getElementById("workshopModal");
const workshopModalBody = document.getElementById("workshopModalBody");
const flyerLightbox = document.getElementById("flyerLightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");

function renderWorkshops(filter = "all") {
  const filtered = WORKSHOPS.filter((w) => {
    if (filter === "all") return true;
    if (filter === "virtual" || filter === "presencial") {
      return w.modalities.includes(filter);
    }
    return w.category === filter;
  });

  workshopsGrid.innerHTML = filtered
    .map((w) => {
      const mediaHtml = w.image
        ? `<img src="${w.image}" alt="${w.title}" loading="lazy" />`
        : `<div class="workshop-card__art" style="background: ${w.artGradient}">
             <span class="workshop-card__art-emoji">${w.icon}</span>
             <span class="workshop-card__art-label">${w.title}</span>
             <span class="workshop-card__art-sub">${w.artSub}</span>
           </div>`;

      return `
        <article class="workshop-card">
          <div class="workshop-card__media">
            ${mediaHtml}
            <div class="workshop-card__badges">
              <span class="badge ${w.modalityBadgeClass}">${w.modalityLabel}</span>
              <span class="badge badge--violet">${w.ageRange}</span>
            </div>
          </div>
          <div class="workshop-card__body">
            <div class="workshop-card__meta">
              <span>Inicio: ${w.startDate}</span>
            </div>
            <h3>${w.title}</h3>
            <p class="workshop-card__tagline">${w.tagline}</p>
            <ul class="workshop-card__bullets">
              ${w.bullets.map((b) => `<li>${b}</li>`).join("")}
            </ul>
            <div class="workshop-card__footer">
              <button type="button" class="btn btn--secondary btn--sm" data-open-workshop="${w.id}">
                Ver detalle
              </button>
              <button type="button" class="btn btn--primary btn--sm" data-select-workshop="${w.id}">
                Inscribirme
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderSchedules(filter = "all") {
  const filtered = ALL_SCHEDULES.filter((item) => {
    if (filter === "all") return true;
    if (filter === "presencial" || filter === "virtual") {
      return item.modality === filter;
    }
    return item.dayGroup === filter;
  });

  scheduleGrid.innerHTML = filtered
    .map((item) => {
      const cardClass =
        item.modality === "presencial"
          ? "schedule-card schedule-card--presencial"
          : "schedule-card schedule-card--virtual";
      const modalityBadge =
        item.modality === "presencial"
          ? `<span class="badge badge--gold">Presencial · Mañana</span>`
          : `<span class="badge badge--cyan">Virtual · Tarde</span>`;

      return `
        <article class="${cardClass}">
          <div class="schedule-card__top">
            ${modalityBadge}
            <span class="badge badge--violet">${item.dayLabel}</span>
            <span class="badge badge--pink">Inicio: ${item.startDate}</span>
          </div>
          <h3>${item.title}</h3>
          <div class="schedule-card__meta">
            <span><strong>Horario:</strong> ${item.time}</span>
            <span><strong>Edad:</strong> ${item.age}</span>
            <span><strong>Sede:</strong> ${item.venue}</span>
          </div>
          <div class="schedule-card__actions">
            <button type="button" class="btn btn--secondary btn--sm" data-open-workshop="${item.workshopId}">
              Ver contenido
            </button>
            <button type="button" class="btn btn--primary btn--sm" data-select-workshop="${item.workshopId}" data-schedule-note="${item.dayLabel} (${item.time})">
              Separar horario
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderFlyers(filter = "all") {
  const filtered = OFFICIAL_FLYERS.filter((f) => {
    if (filter === "all") return true;
    return f.modality === filter;
  });

  flyersGrid.innerHTML = filtered
    .map((f) => {
      const badgeClass = f.modality === "presencial" ? "badge--gold" : "badge--cyan";
      const badgeLabel = f.modality === "presencial" ? "Presencial" : "Virtual";
      return `
        <figure class="flyer-item" data-lightbox-src="${f.src}" data-lightbox-title="${f.title} — ${f.subtitle}">
          <img src="${f.src}" alt="Flyer ${f.title}" loading="lazy" />
          <figcaption>
            <span class="badge ${badgeClass}">${badgeLabel}</span>
            <strong>${f.title}</strong>
            <span>${f.subtitle}</span>
          </figcaption>
        </figure>
      `;
    })
    .join("");
}

function openWorkshopModal(workshopId) {
  const workshop = WORKSHOPS.find((w) => w.id === workshopId);
  if (!workshop) return;

  const mediaBlock = workshop.image
    ? `<div class="modal-workshop__media"><img src="${workshop.image}" alt="${workshop.title}" /></div>`
    : `<div class="modal-workshop__media">
         <div class="workshop-card__art" style="background: ${workshop.artGradient}; min-height: 300px;">
           <span class="workshop-card__art-emoji">${workshop.icon}</span>
           <span class="workshop-card__art-label">${workshop.title}</span>
           <span class="workshop-card__art-sub">${workshop.artSub}</span>
         </div>
       </div>`;

  const venueHtml = workshop.venue
    ? `<p style="font-size:0.9rem; margin:0.5rem 0 0;"><strong>📍 Sede:</strong> ${workshop.venue}</p>`
    : "";

  workshopModalBody.innerHTML = `
    <div class="modal-workshop">
      ${mediaBlock}
      <div>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.75rem;">
          <span class="badge ${workshop.modalityBadgeClass}">${workshop.modalityLabel}</span>
          <span class="badge badge--violet">${workshop.ageRange}</span>
          <span class="badge badge--gold">Inicio: ${workshop.startDate}</span>
        </div>
        <h2 id="modalTitle">${workshop.title}</h2>
        <p style="color: var(--text-muted);">${workshop.description}</p>

        <h4 style="margin-top:1rem;">¿Qué aprenderán en este taller?</h4>
        <ul class="check-list">
          ${workshop.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>

        <div class="modal-workshop__schedule-box">
          <h4>Horarios, Sede y Modalidad</h4>
          <ul class="modal-workshop__schedule-list">
            ${workshop.schedules.map((s) => `<li>• ${s}</li>`).join("")}
          </ul>
          ${venueHtml}
        </div>

        <button type="button" class="btn btn--gold btn--lg btn--full" data-select-workshop="${workshop.id}" data-close-after="true">
          Reservar vacante en este taller
        </button>
      </div>
    </div>
  `;

  workshopModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function openLightbox(src, title) {
  lightboxImg.src = src;
  lightboxImg.alt = title;
  lightboxTitle.textContent = title;
  flyerLightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.hidden = true;
  if (workshopModal.hidden && flyerLightbox.hidden) {
    document.body.style.overflow = "";
  }
}

function prefillEnrollment(workshopId, scheduleNote = "") {
  const workshop = WORKSHOPS.find((w) => w.id === workshopId);
  const workshopSelect = document.getElementById("workshopSelect");
  const modalitySelect = document.getElementById("modalitySelect");
  const notesInput = document.getElementById("notesInput");

  if (workshop && workshopSelect) {
    workshopSelect.value = workshop.selectValue;
    if (modalitySelect) {
      modalitySelect.value = workshop.modalities.includes("presencial")
        ? "Presencial (Colegio Santa María de Fátima)"
        : "Virtual (En vivo)";
    }
  }

  if (scheduleNote && notesInput) {
    notesInput.value = `Horario de interés: ${scheduleNote}`;
  }

  document.getElementById("inscripcion").scrollIntoView({ behavior: "smooth" });
}

document.addEventListener("click", (event) => {
  const filterBtn = event.target.closest("[data-filter]");
  if (filterBtn) {
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("active"));
    filterBtn.classList.add("active");
    renderWorkshops(filterBtn.dataset.filter);
    return;
  }

  const scheduleBtn = event.target.closest("[data-schedule-filter]");
  if (scheduleBtn) {
    document.querySelectorAll("[data-schedule-filter]").forEach((b) => b.classList.remove("active"));
    scheduleBtn.classList.add("active");
    renderSchedules(scheduleBtn.dataset.scheduleFilter);
    return;
  }

  const jumpScheduleBtn = event.target.closest("[data-jump-schedule]");
  if (jumpScheduleBtn) {
    const targetModality = jumpScheduleBtn.dataset.jumpSchedule;
    document.querySelectorAll("[data-schedule-filter]").forEach((b) => {
      b.classList.toggle("active", b.dataset.scheduleFilter === targetModality);
    });
    renderSchedules(targetModality);
    return;
  }

  const flyerFilterBtn = event.target.closest("[data-flyer-filter]");
  if (flyerFilterBtn) {
    document.querySelectorAll("[data-flyer-filter]").forEach((b) => b.classList.remove("active"));
    flyerFilterBtn.classList.add("active");
    renderFlyers(flyerFilterBtn.dataset.flyerFilter);
    return;
  }

  const openWorkshopBtn = event.target.closest("[data-open-workshop], [data-workshop-id]");
  if (openWorkshopBtn) {
    const id = openWorkshopBtn.dataset.openWorkshop || openWorkshopBtn.dataset.workshopId;
    openWorkshopModal(id);
    return;
  }

  const selectWorkshopBtn = event.target.closest("[data-select-workshop]");
  if (selectWorkshopBtn) {
    if (selectWorkshopBtn.dataset.closeAfter === "true") {
      closeModal("workshopModal");
    }
    prefillEnrollment(selectWorkshopBtn.dataset.selectWorkshop, selectWorkshopBtn.dataset.scheduleNote || "");
    return;
  }

  const flyerItem = event.target.closest("[data-lightbox-src]");
  if (flyerItem) {
    openLightbox(flyerItem.dataset.lightboxSrc, flyerItem.dataset.lightboxTitle);
    return;
  }

  const closeTarget = event.target.closest("[data-close-modal]");
  if (closeTarget) {
    closeModal(closeTarget.dataset.closeModal);
    return;
  }

  const faqBtn = event.target.closest(".faq-question");
  if (faqBtn) {
    const item = faqBtn.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    faqBtn.setAttribute("aria-expanded", String(isOpen));
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal("workshopModal");
    closeModal("flyerLightbox");
  }
});

const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const enrollmentForm = document.getElementById("enrollmentForm");
const formResult = document.getElementById("formResult");
const formSummaryText = document.getElementById("formSummaryText");
const copySummaryBtn = document.getElementById("copySummaryBtn");
const whatsappBtn = document.getElementById("whatsappBtn");

if (enrollmentForm) {
  enrollmentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const parentName = document.getElementById("parentName").value.trim();
    const studentName = document.getElementById("studentName").value.trim();
    const studentAge = document.getElementById("studentAge").value.trim();
    const modality = document.getElementById("modalitySelect").value;
    const workshop = document.getElementById("workshopSelect").value;
    const notes = document.getElementById("notesInput").value.trim();

    const summaryLines = [
      "Hola TECGO, deseo solicitar información / reservar vacante:",
      `• Apoderado: ${parentName}`,
      `• Estudiante: ${studentName} (${studentAge} años)`,
      `• Taller de interés: ${workshop}`,
      `• Modalidad: ${modality}`
    ];

    if (notes) {
      summaryLines.push(`• Horario / Nota: ${notes}`);
    }

    const message = summaryLines.join("\n");
    formSummaryText.textContent = message;

    const encodedMsg = encodeURIComponent(message);
    whatsappBtn.href = `https://wa.me/${TECGO_WHATSAPP_NUMBER}?text=${encodedMsg}`;
    formResult.hidden = false;
    formResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

if (copySummaryBtn) {
  copySummaryBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(formSummaryText.textContent);
      copySummaryBtn.textContent = "¡Copiado!";
      setTimeout(() => {
        copySummaryBtn.textContent = "Copiar mensaje";
      }, 2000);
    } catch {
      copySummaryBtn.textContent = "Selecciona y copia manualmente";
    }
  });
}

const yearEl = document.getElementById("currentYear");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

renderWorkshops("all");
renderSchedules("all");
renderFlyers("all");

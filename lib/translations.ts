export type Lang = "es" | "en";

type Feature = { icon: string; title: string; desc: string };
type ArchBlock = { title: string; desc: string; points: string[] };

type Dict = {
  nav: { badge: string };
  hero: {
    titleLine1: string;
    titleLine2: string;
    lead: string;
    pills: string[];
    langPill: string;
    downloadBtn: string;
    downloadTag: string;
    downloadTitle: string;
    storeSmall: string;
    storeSoon: string;
    storeTitle: string;
    webPageBtn: string;
    nutricionBtn: string;
  };
  shots: { caption: string; items: string[] };
  demo: {
    title: string;
    subtitle: string;
    weight: string;
    set: (n: number) => string;
    nextLabel: string;
    up: (w: string, newW: string, min: number) => string;
    reps: (w: string) => string;
    short: (w: string, min: number) => string;
    note: string;
  };
  features: { title: string; sub: string; items: Feature[] };
  arch: { title: string; sub: string; blocks: ArchBlock[] };
  stack: { title: string };
  footer: { credit: string; copyright: string; linkedin: string; code: string };
  nutricion: {
    nav: { badge: string };
    hero: {
      titleLine1: string;
      titleLine2: string;
      lead: string;
      pills: string[];
      downloadBtn: string;
      downloadTitle: string;
      webPageBtn: string;
      gymBtn: string;
    };
    shots: { caption: string; items: string[] };
    demo: {
      title: string;
      subtitle: string;
      weightLabel: string;
      goalLabel: string;
      sessionLabel: string;
      goals: { perder: string; mantener: string; ganar: string };
      sessions: { descanso: string; casa: string; gym: string };
      resultLabel: string;
      kcal: string;
      prot: string;
      carbs: string;
      fats: string;
      summaryGym: (kcal: number, carbs: number) => string;
      summaryCasa: (kcal: number, carbs: number) => string;
      summaryRest: string;
      note: string;
    };
    features: { title: string; sub: string; items: Feature[] };
    arch: { title: string; sub: string; blocks: ArchBlock[] };
  };
};

export const translations: Record<Lang, Dict> = {
  es: {
    nav: { badge: "Beta · v0.58.8" },
    hero: {
      titleLine1: "Entrena con tus amigos,",
      titleLine2: "compite contra ti mismo.",
      lead: "Ecosistema fitness offline-first: Relevo Gym (sesiones en vivo, modo En casa, comunidad y ranking verificable por vídeo, 6 modelos de progresión) conectado a Relevo Nutrición (comidas, agua y macros ajustados por entreno y sueño).",
      pills: ["👥 Entreno en vivo", "🥗 Relevo Nutrición", "🏆 Comunidad y Ranking", "🏠 Modo En casa", "🧠 Campana Kronno", "📴 Sin internet"],
      langPill: "🌐 ES / EN",
      downloadBtn: "📲 Descargar Relevo Gym",
      downloadTag: "ANDROID",
      downloadTitle: "Descarga directa (APK) mientras llega a la Play Store",
      storeSmall: "Disponible en",
      storeSoon: "PRÓXIMAMENTE",
      storeTitle: "Pronto estará publicada en Google Play",
      webPageBtn: "🌐 Web Relevo Gym",
      nutricionBtn: "🥗 Relevo Nutrición",
    },
    shots: {
      caption: "Capturas reales de Relevo Gym, generadas en un test de Flutter.",
      items: [
        "Hoy",
        "Serie de tanteo",
        "Resumen y puntos",
        "Grupo en vivo",
        "Mi equipo",
        "Liga",
        "Progreso y tu año",
        "Los músculos",
        "Campana Kronno",
        "Modo En casa",
        "Comunidad · Salas",
        "Comunidad · Ranking",
      ],
    },
    demo: {
      title: "Prueba el motor de progresión",
      subtitle: "Progresión doble · rango 8–12 reps",
      weight: "Peso (kg)",
      set: (n) => `Serie ${n} · reps`,
      nextLabel: "Próxima sesión",
      up: (w, newW, min) =>
        `Completaste las 3 series al tope del rango con ${w} kg: hoy sube a ${newW} kg y vuelve a ${min} reps.`,
      reps: (w) => `Sigue con ${w} kg y suma una rep en cada serie hasta llegar a 12 en todas.`,
      short: (w, min) =>
        `Te quedaste por debajo de ${min} reps: repite ${w} kg y busca completar el rango antes de subir.`,
      note: "Versión simplificada para la demo. La app tiene 6 modelos, baja el peso un 10 % tras 3 sesiones sin cumplir y redondea al equipo de tu gimnasio.",
    },
    features: {
      title: "Qué incluye",
      sub: "Pensada para los amigos que entrenan juntos, sin dejar de lado a cada persona.",
      items: [
        {
          icon: "👥",
          title: "Entreno en vivo",
          desc: "Una persona crea la sesión y los demás entran con un código, en el mismo gimnasio o en distintos. La app lleva los turnos en la máquina, el ritmo de cada quien o un circuito intercalado.",
        },
        {
          icon: "⚖️",
          title: "Competencia justa",
          desc: "Los Puntos de Relevo premian entrenar, cumplir series, romper récords y ser constante. El peso no da puntos: quien carga 40 kg compite de igual a igual con quien carga 140.",
        },
        {
          icon: "🏛️",
          title: "Comunidad y Ranking verificable",
          desc: "Salas por gimnasio, torneo y global con fotos con zoom, ❤️ y rutinas en un toque. Ranking con buscador de ejercicios, vídeo integrado y aprobación en dos niveles (Gym y Global).",
        },
        {
          icon: "🏠",
          title: "Gym, En casa y Rutinas",
          desc: "Cambia entre gimnasio y En casa sin mover la rotación de tu rutina, arma biseries planificadas, guarda un historial de tus rutinas anteriores e importa desde Hevy o Strong por CSV.",
        },
        {
          icon: "🌙",
          title: "Descanso fijo, descarga y pausa",
          desc: "Elige tus días habituales de descanso fijo, activa días ligeros o una pausa justificada para proteger tu racha y la antorcha, con alertas de molestia reciente.",
        },
        {
          icon: "📈",
          title: "Motor de progresión",
          desc: "6 modelos (lineal, doble, ondulante, por bloques, triple y densidad) que calculan la próxima sesión y explican cada decisión en lenguaje normal.",
        },
        {
          icon: "🧠",
          title: "Campana Kronno con filtros",
          desc: "Las alertas de estancamiento, consejos de rutina, sueño y series llegan a una campana con filtros (Todas, Alertas, Rutina, Sueño, Ejercicios) y 60 estudios citados sin saturar las pantallas.",
        },
        {
          icon: "🥗",
          title: "Relevo Nutrición (v1.4.0)",
          desc: "App hermana conectada en ambos sentidos: Plan diario estilo Fitia con ciclado de carbohidratos, voz, escáner OpenFoodFacts, tendencia peso vs. calorías, widget Android y combos compartidos en Comunidad.",
        },
        {
          icon: "🎟️",
          title: "AdMob discreto y Pase único",
          desc: "Hoy y Entreno permanecen 100 % libres de anuncios; incluye banners discretos, vídeo recompensado (24 h) y Pase único sin publicidad en ambas apps.",
        },
        {
          icon: "🌙",
          title: "Día ligero, descarga y pausa",
          desc: "¿Cansado o con una lesión o viaje? Elige un día ligero (baja peso y series) o activa una pausa justificada para proteger tu racha y la antorcha.",
        },
        {
          icon: "🎯",
          title: "Primer día sin adivinar",
          desc: "La primera serie es de tanteo y con ella se calcula el peso del resto.",
        },
        {
          icon: "🎙️",
          title: "Dicta tu serie y anota detalles",
          desc: "Di “20 kilos 12 repeticiones” y la serie se escribe sola; además puedes guardar notas privadas en cada serie para tu historial y CSV.",
        },
        {
          icon: "🫀",
          title: "Mapa muscular y sueño",
          desc: "Tu semana pintada en el cuerpo al ir cerrando ejercicios, y un registro del sueño que mira cuánto y también cuándo duermes.",
        },
        {
          icon: "📴",
          title: "Funciona sin internet",
          desc: "Todo se guarda en el teléfono y se sincroniza cuando vuelve la conexión, también en segundo plano.",
        },
      ],
    },
    arch: {
      title: "Cómo está hecha",
      sub: "App Flutter offline-first, backend en Node.js con TypeScript y PostgreSQL.",
      blocks: [
        {
          title: "App móvil",
          desc: "Flutter y Dart, con todo guardado primero en el teléfono.",
          points: [
            "SQLite con una cola de sincronización en la misma transacción",
            "Motor de progresión en Dart puro, cubierto con pruebas",
            "Notificaciones, widget de Android, video_player y caché rápida",
          ],
        },
        {
          title: "Sincronización",
          desc: "Ningún cambio se pierde aunque no haya conexión.",
          points: [
            "Subida de cambios y bajada incremental por versión",
            "Gana el cambio más reciente; borrados lógicos",
            "Reintentos con espera creciente hasta 15 min",
          ],
        },
        {
          title: "Backend y Ecosistema",
          desc: "API REST, medios, nutrición, comunidad y tiempo real.",
          points: [
            "Node.js, TypeScript y Express con cuentas JWT compartidas",
            "Socket.IO para en vivo; puente de entrenamiento y nutrición (/api/ecosistema/*)",
            "PostgreSQL, verificación doble (/panel) y control centralizado de anuncios/licencias",
          ],
        },
      ],
    },
    stack: { title: "Tecnologías" },
    footer: {
      credit: "Desarrollado por Airan Bracamonte",
      copyright: "© 2026 Airan Bracamonte. Relevo™ — Todos los derechos reservados.",
      linkedin: "LinkedIn",
      code: "🐙 Ver README en GitHub →",
    },
    nutricion: {
      nav: { badge: "Nuevo · v1.4.0" },
      hero: {
        titleLine1: "Come según entrenas,",
        titleLine2: "sin adivinar tus macros.",
        lead: "Compañera nutricional offline-first conectada en ambos sentidos con Relevo Gym: registro por voz, escáner OpenFoodFacts, Plan estilo Fitia con ciclado de carbohidratos, tendencia peso vs. calorías, widget Android y combos en Comunidad.",
        pills: ["🎙️ Registro por voz", "📷 Escáner barras", "✨ Plan + Ciclado", "📈 Peso vs. kcal", "🧩 Widget Android", "🤝 Combos Comunidad"],
        downloadBtn: "📲 Descargar Relevo Nutrición",
        downloadTitle: "Descarga directa (APK v1.4.0) mientras llega a la Play Store",
        webPageBtn: "🌐 Web Relevo Alimentación",
        gymBtn: "🏋️ Relevo Gym",
      },
      shots: {
        caption: "Capturas reales de Relevo Nutrición, generadas en un test de Flutter.",
        items: ["Hoy · Macros y agua", "Plan · Menú y compras", "Catálogo Latam / USDA", "Kronno · Nube y avisos"],
      },
      demo: {
        title: "Prueba el motor nutricional",
        subtitle: "Mifflin-St Jeor + ajuste en vivo desde Relevo Gym",
        weightLabel: "Tu peso corporal",
        goalLabel: "Objetivo",
        sessionLabel: "Entreno detectado hoy",
        goals: { perder: "Definición", mantener: "Mantener", ganar: "Volumen" },
        sessions: { descanso: "Descanso", casa: "En casa", gym: "Gym (6+ series)" },
        resultLabel: "Meta calculada para hoy",
        kcal: "Calorías",
        prot: "Proteína",
        carbs: "Carbohidratos",
        fats: "Grasas",
        summaryGym: (kcal, carbs) =>
          `Relevo Gym detectó una sesión intensa (6+ series): Kronno suma +${kcal} kcal (+${carbs} g de carbohidratos) para sostener recuperación y rendimiento.`,
        summaryCasa: (kcal, carbs) =>
          `Relevo Gym detectó entreno En casa: suma +${kcal} kcal (+${carbs} g de carbohidratos) sobre tu meta base sin descuidar proteína.`,
        summaryRest: "Día de descanso o pausa justificada: mantiene tu meta base exacta de proteína, grasas y carbohidratos.",
        note: "Fórmula idéntica a calcularMetaSugerida + calcularMetaDelDia en app/nutricion (Mifflin-St Jeor + ISSN 1.8–2.1 g/kg).",
      },
      features: {
        title: "Qué incluye Relevo Nutrición",
        sub: "Diseñada para complementar cada entrenamiento en Relevo Gym con datos reales y cero fricción.",
        items: [
          {
            icon: "🎯",
            title: "Calculadora de metas (Mifflin-St Jeor)",
            desc: "Estima tu TMB, calorías según objetivo (definición, mantenimiento o volumen) y proteína óptima entre 1.8 y 2.1 g/kg (ISSN / Morton et al.).",
          },
          {
            icon: "🥑",
            title: "41+ alimentos Latam y USDA",
            desc: "Catálogo curado con referencias USDA FoodData Central e INN Venezuela / INCAP LATINFOODS (arepa, caraotas, plátano, aguacate, carnes, huevos) más alimentos propios.",
          },
          {
            icon: "⚖️",
            title: "Porciones 0.5×–3× y combos",
            desc: "Ajusta la porción antes de registrar y guarda tus desayunos, almuerzos o meriendas frecuentes como combos de 1 toque.",
          },
          {
            icon: "💧",
            title: "Hidratación e historial semanal",
            desc: "Contador rápido de vasos de agua (+250 ml / +500 ml) y comparativa de los últimos 7 días entre calorías consumidas, meta y cumplimiento.",
          },
          {
            icon: "🧠",
            title: "Kronno conectado a tu entreno",
            desc: "Lee si hoy entrenaste en el gym (+140 a +220 kcal), En casa (+100 kcal) o pausaste en Relevo Gym, y sugiere platos que cuadran con los gramos que te faltan.",
          },
          {
            icon: "📚",
            title: "Fuentes científicas transparentes",
            desc: "Cada fórmula y tabla muestra dentro de la app sus referencias oficiales (USDA, INN/INCAP, Mifflin-St Jeor 1990 y ISSN).",
          },
          {
            icon: "🎟️",
            title: "AdMob y Pase único sin anuncios",
            desc: "Comparte cuenta con Relevo Gym: si ya activaste el Pase sin anuncios o desbloqueaste 24 h por vídeo, aplica también en Nutrición.",
          },
          {
            icon: "🔗",
            title: "Puente API /api/ecosistema/*",
            desc: "Un mismo usuario JWT sincroniza perfil nutricional, registros del día y licencia entre ambas aplicaciones.",
          },
          {
            icon: "📴",
            title: "Offline-first en el teléfono",
            desc: "Metas, combos, agua y comidas propias se guardan localmente primero y se respaldan en la nube al tener red.",
          },
        ],
      },
      arch: {
        title: "Cómo está hecha",
        sub: "Cliente Flutter independiente conectado al mismo backend Node.js/TypeScript y PostgreSQL de Relevo.",
        blocks: [
          {
            title: "App Flutter propia",
            desc: "Mismo lenguaje visual oscuro/esmeralda (#2FD46B) con persistencia local inmediata.",
            points: [
              "Caché local de meta, combos, agua y platos propios",
              "Motor Kronno Nutrición y calculadora cubiertos con tests",
              "Anillo calórico y gráficas por comida (desayuno, almuerzo, cena, snack)",
            ],
          },
          {
            title: "Fuentes y rigor nutricional",
            desc: "Valores normalizados por 100 g o porción estándar documentada.",
            points: [
              "USDA FoodData Central + tablas INN Venezuela / INCAP",
              "Ecuación Mifflin-St Jeor (1990) + rango proteico ISSN (2018)",
              "Hoja dedicada de fuentes verificables dentro de la app",
            ],
          },
          {
            title: "Backend compartido",
            desc: "Mismo servidor, base de datos y autenticación que Relevo Gym.",
            points: [
              "Cuenta JWT única entre Relevo Gym y Relevo Nutrición",
              "Endpoints /api/ecosistema/nutricion y sincronización diaria",
              "Control centralizado de Pase sin anuncios y banner AdMob",
            ],
          },
        ],
      },
    },
  },
  en: {
    nav: { badge: "Beta · v0.58.8" },
    hero: {
      titleLine1: "Train with your friends,",
      titleLine2: "compete against yourself.",
      lead: "Offline-first fitness ecosystem: Relevo Gym (live workouts, Home mode, video-verified rankings, 6 progression models) paired with Relevo Nutrición (meals, hydration & macros synced with training and sleep).",
      pills: ["👥 Live workouts", "🥗 Relevo Nutrición", "🏆 Community & Rankings", "🏠 Home mode", "🧠 Kronno Bell", "📴 Works offline"],
      langPill: "🌐 ES / EN",
      downloadBtn: "📲 Download Relevo Gym",
      downloadTag: "ANDROID",
      downloadTitle: "Direct download (APK) until it reaches the Play Store",
      storeSmall: "Get it on",
      storeSoon: "COMING SOON",
      storeTitle: "Coming soon to Google Play",
      webPageBtn: "🌐 Relevo Gym Site",
      nutricionBtn: "🥗 Relevo Nutrición",
    },
    shots: {
      caption: "Real screenshots of Relevo Gym, generated in a Flutter test.",
      items: [
        "Today",
        "Test set",
        "Summary and points",
        "Live group",
        "My team",
        "League",
        "Progress and your year",
        "The muscles",
        "Kronno Bell",
        "Home mode",
        "Community · Channels",
        "Community · Rankings",
      ],
    },
    demo: {
      title: "Try the progression engine",
      subtitle: "Double progression · 8–12 rep range",
      weight: "Weight (kg)",
      set: (n) => `Set ${n} · reps`,
      nextLabel: "Next session",
      up: (w, newW, min) =>
        `You hit the top of the range on all 3 sets with ${w} kg: today go up to ${newW} kg and back to ${min} reps.`,
      reps: (w) => `Stay at ${w} kg and add one rep per set until you reach 12 on all of them.`,
      short: (w, min) => `You fell below ${min} reps: repeat ${w} kg and complete the range before going up.`,
      note: "Simplified version for the demo. The app has 6 models, drops the weight 10% after 3 missed sessions and rounds to your gym's equipment.",
    },
    features: {
      title: "What's inside",
      sub: "Built for friends who train together, without leaving anyone behind.",
      items: [
        {
          icon: "👥",
          title: "Live workouts",
          desc: "One person starts the session and the others join with a code, at the same gym or at different ones. The app handles turns on the machine, each person's own pace or an alternating circuit.",
        },
        {
          icon: "⚖️",
          title: "Fair competition",
          desc: "Relevo Points reward training, completing sets, breaking records and consistency. Weight earns no points: someone lifting 40 kg competes on equal terms with someone lifting 140.",
        },
        {
          icon: "🏛️",
          title: "Community & Video Rankings",
          desc: "Public channels by gym, tournament and global with zoomable photos, likes and 1-tap routines. Quick exercise search, in-app video playback, and dual-tier approval (Gym + Global).",
        },
        {
          icon: "🏠",
          title: "Gym, Home & Routines",
          desc: "Switch between Gym and Home without shifting your gym rotation, plan supersets, keep a routine history to switch back anytime, and import CSVs from Hevy or Strong.",
        },
        {
          icon: "🌙",
          title: "Fixed rest, deload & pause",
          desc: "Set recurring weekly rest days, use light days or an excused pause to protect your streak and team torch, with recent discomfort reminders.",
        },
        {
          icon: "📈",
          title: "Progression engine",
          desc: "6 models (linear, double, undulating, block, triple and density) that plan the next session and explain each decision in plain language.",
        },
        {
          icon: "🧠",
          title: "Kronno Bell with Filters",
          desc: "Stagnation alerts, routine feedback, sleep insights and set reviews flow into a filterable bell inbox (All, Alerts, Routine, Sleep, Exercises), backed by 60 cited studies.",
        },
        {
          icon: "🥗",
          title: "Relevo Nutrición (v1.4.0)",
          desc: "Bidirectional companion app: Fitia-style meal plan with carb cycling, voice logging, OpenFoodFacts barcode scanner, weight vs. calorie trend chart, Android home widget and shared combos in Community.",
        },
        {
          icon: "🎟️",
          title: "AdMob & Unified Ad-Free Pass",
          desc: "Today and Workout stay 100% ad-free; non-intrusive banners, 24h rewarded unlock and a single Ad-Free Pass across both apps.",
        },
        {
          icon: "🌙",
          title: "Light day, deload and pause",
          desc: "Tired, injured or traveling? Pick a light day (lower weight and sets) or start an excused pause to protect your streak and the torch.",
        },
        {
          icon: "🎯",
          title: "No guessing on day one",
          desc: "The first set is a test set, and it is used to work out the weight for the rest.",
        },
        {
          icon: "🎙️",
          title: "Dictate your set and add notes",
          desc: "Say “20 kilos 12 reps” and the set fills itself in, plus optional private notes per set saved to your history and CSV.",
        },
        {
          icon: "🫀",
          title: "Muscle map and sleep",
          desc: "Your week painted on the body live as you finish each exercise, plus a sleep log that checks both how long and when you sleep.",
        },
        {
          icon: "📴",
          title: "Works offline",
          desc: "Everything is saved on the phone and syncs when the connection is back, also in the background.",
        },
      ],
    },
    arch: {
      title: "How it's built",
      sub: "An offline-first Flutter app with a Node.js, TypeScript and PostgreSQL backend.",
      blocks: [
        {
          title: "Mobile app",
          desc: "Flutter and Dart, with everything saved on the phone first.",
          points: [
            "SQLite with a sync queue written in the same transaction",
            "Progression engine in pure Dart, covered by tests",
            "Notifications, Android widget, in-app video player & memory cache",
          ],
        },
        {
          title: "Sync",
          desc: "No change is lost, even without a connection.",
          points: [
            "Change upload and incremental download by version",
            "Most recent change wins; soft deletes",
            "Retries with growing waits up to 15 min",
          ],
        },
        {
          title: "Backend & Ecosystem",
          desc: "REST API, media, nutrition, community and real time.",
          points: [
            "Node.js, TypeScript and Express with shared JWT accounts",
            "Socket.IO for live sessions; training-nutrition bridge (/api/ecosistema/*)",
            "PostgreSQL, dual-tier verification (/panel) and centralized license/ad control",
          ],
        },
      ],
    },
    stack: { title: "Technologies" },
    footer: {
      credit: "Built by Airan Bracamonte",
      copyright: "© 2026 Airan Bracamonte. Relevo™ — All rights reserved.",
      linkedin: "LinkedIn",
      code: "🐙 View README on GitHub →",
    },
    nutricion: {
      nav: { badge: "New · v1.4.0" },
      hero: {
        titleLine1: "Eat for how you train,",
        titleLine2: "no macro guesswork.",
        lead: "Offline-first nutrition companion bidirectionally synced with Relevo Gym: voice meal logging, OpenFoodFacts barcode scanner, Fitia-style carb-cycling Plan, weight vs. calorie trend, Android widget & shared Community combos.",
        pills: ["🎙️ Voice Logging", "📷 Barcode Scanner", "✨ Plan + Cycling", "📈 Weight vs. kcal", "🧩 Android Widget", "🤝 Shared Combos"],
        downloadBtn: "📲 Download Relevo Nutrición",
        downloadTitle: "Direct APK download (v1.4.0) before Google Play release",
        webPageBtn: "🌐 Relevo Alimentación Site",
        gymBtn: "🏋️ Relevo Gym",
      },
      shots: {
        caption: "Real screenshots of Relevo Nutrición, generated in a Flutter test.",
        items: ["Today · Macros & water", "Plan · Meals & shopping", "Latam / USDA catalog", "Kronno · Cloud & alerts"],
      },
      demo: {
        title: "Try the nutrition engine",
        subtitle: "Mifflin-St Jeor + live Relevo Gym adjustment",
        weightLabel: "Body weight",
        goalLabel: "Goal",
        sessionLabel: "Workout detected today",
        goals: { perder: "Cut", mantener: "Maintain", ganar: "Bulk" },
        sessions: { descanso: "Rest day", casa: "Home workout", gym: "Gym (6+ sets)" },
        resultLabel: "Daily target",
        kcal: "Calories",
        prot: "Protein",
        carbs: "Carbs",
        fats: "Fats",
        summaryGym: (kcal, carbs) =>
          `Relevo Gym detected an intense gym session (6+ sets): Kronno adds +${kcal} kcal (+${carbs} g carbs) for recovery and performance.`,
        summaryCasa: (kcal, carbs) =>
          `Relevo Gym detected a Home workout: adds +${kcal} kcal (+${carbs} g carbs) over your baseline target.`,
        summaryRest: "Rest day or excused pause: keeps your exact baseline calories, protein, carbs and fats.",
        note: "Same math as calcularMetaSugerida + calcularMetaDelDia in app/nutricion (Mifflin-St Jeor + ISSN 1.8–2.1 g/kg).",
      },
      features: {
        title: "What's inside Relevo Nutrición",
        sub: "Built to pair seamlessly with every training block in Relevo Gym.",
        items: [
          {
            icon: "🎯",
            title: "Goal Calculator (Mifflin-St Jeor)",
            desc: "Estimates BMR, daily calories by goal (cut, maintain or bulk) and optimal protein at 1.8–2.1 g/kg (ISSN / Morton et al.).",
          },
          {
            icon: "🥑",
            title: "41+ Latam & USDA Foods",
            desc: "Curated database citing USDA FoodData Central and INN Venezuela / INCAP LATINFOODS, plus unlimited custom foods.",
          },
          {
            icon: "⚖️",
            title: "0.5×–3× Portions & Combos",
            desc: "Scale serving sizes before logging and save recurring meals as 1-tap combos.",
          },
          {
            icon: "💧",
            title: "Hydration & 7-Day History",
            desc: "Quick water logging (+250 ml / +500 ml) and a 7-day compliance view comparing intake against daily targets.",
          },
          {
            icon: "🧠",
            title: "Workout-Synced Kronno",
            desc: "Reads gym (+140 to +220 kcal), Home (+100 kcal) or pause status from Relevo Gym and suggests dishes matching remaining macros.",
          },
          {
            icon: "📚",
            title: "Transparent Scientific Sources",
            desc: "Every equation and food group cites its official reference inside the app (USDA, INN/INCAP, Mifflin-St Jeor 1990, ISSN).",
          },
          {
            icon: "🎟️",
            title: "AdMob & Unified Ad-Free Pass",
            desc: "Shares your Relevo account: one ad-free pass or 24h rewarded unlock removes banners across both apps.",
          },
          {
            icon: "🔗",
            title: "API Bridge /api/ecosistema/*",
            desc: "Single JWT account syncs targets, daily logs and pass state between training and nutrition.",
          },
          {
            icon: "📴",
            title: "Offline-First Storage",
            desc: "Goals, combos, water and custom foods persist locally first and sync seamlessly when online.",
          },
        ],
      },
      arch: {
        title: "How it's built",
        sub: "Dedicated Flutter client backed by the shared Relevo Node.js/TypeScript and PostgreSQL API.",
        blocks: [
          {
            title: "Dedicated Flutter Client",
            desc: "Dark emerald UI (#2FD46B) with instant local-first persistence.",
            points: [
              "Local storage for targets, combos, water and custom foods",
              "Kronno Nutrition engine and goal math verified with unit tests",
              "Caloric ring, category filters and meal breakdown UI",
            ],
          },
          {
            title: "Nutritional Rigor & Sources",
            desc: "Standardized values per 100 g or documented serving.",
            points: [
              "USDA FoodData Central + INN Venezuela / INCAP tables",
              "Mifflin-St Jeor (1990) equation + ISSN protein range (2018)",
              "In-app verifiable sources sheet",
            ],
          },
          {
            title: "Shared Backend",
            desc: "One server, database and auth layer powering both apps.",
            points: [
              "Unified JWT accounts across Relevo Gym and Relevo Nutrición",
              "Ecosystem bridge endpoints (/api/ecosistema/nutricion)",
              "Centralized Ad-Free Pass & AdMob banner control",
            ],
          },
        ],
      },
    },
  },
};

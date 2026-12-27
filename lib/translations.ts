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
};

export const translations: Record<Lang, Dict> = {
  es: {
    nav: { badge: "Beta · v0.58.6" },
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
      caption: "Capturas reales de la app, generadas en un test de Flutter.",
      items: [
        "Hoy",
        "Serie de tanteo",
        "Resumen y puntos",
        "Grupo en vivo",
        "Mi equipo",
        "Liga",
        "Progreso y tu año",
        "Los músculos",
        "Nutrición · Hoy",
        "Nutrición · Alimentos",
        "Nutrición · Kronno",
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
          title: "Relevo Nutrición (v1.1.1)",
          desc: "App hermana conectada a tu cuenta: ajusta calorías según tu entreno y sueño, ofrece calculadora de metas, 41+ alimentos Latam (USDA/INCAP), agua, combos e ideas de menú Kronno.",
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
  },
  en: {
    nav: { badge: "Beta · v0.58.6" },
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
      caption: "Real screenshots of the app, generated in a Flutter test.",
      items: [
        "Today",
        "Test set",
        "Summary and points",
        "Live group",
        "My team",
        "League",
        "Progress and your year",
        "The muscles",
        "Nutrition · Today",
        "Nutrition · Foods",
        "Nutrition · Kronno",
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
          title: "Relevo Nutrición (v1.1.1)",
          desc: "Companion app synced to your account: adjusts calories by workout & sleep, includes macro calculator, 41+ Latam/USDA foods (INCAP/USDA), hydration, combos & Kronno menu ideas.",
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
  },
};

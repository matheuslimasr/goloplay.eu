export type Language = 'es' | 'en' | 'pt';

export interface Translations {
  // Hero Section
  bestApp: string;
  liveThe: string;
  football: string;
  live: string;
  heroDescription: string;
  download: string;
  users: string;
  
  // Features Section
  everythingYouNeed: string;
  need: string;
  featuresDescription: string;
  liveResults: string;
  liveResultsDesc: string;
  notifications: string;
  notificationsDesc: string;
  allLeagues: string;
  allLeaguesDesc: string;
  statistics: string;
  statisticsDesc: string;
  noAds: string;
  noAdsDesc: string;
  offlineMode: string;
  offlineModeDesc: string;
  
  // Tutorial Section
  tutorialTitle: string;
  tutorialSubtitle: string;
  tutorialDescription: string;
  step1: string;
  step2: string;
  step3: string;
  
  // Live Matches Section
  liveNow: string;
  liveNowSubtitle: string;
  liveNowDescription: string;
  availableLeagues: string;
  andMore: string;
  
  // CTA Section
  readyTo: string;
  start: string;
  ctaDescription: string;
  downloadFree: string;
  
  // Footer
  allRightsReserved: string;
  
  // Toast messages
  downloadStarted: string;
  apkNotAvailable: string;
}

export const translations: Record<Language, Translations> = {
  es: {
    // Hero Section
    bestApp: "⚽ La mejor app de fútbol",
    liveThe: "VIVE EL",
    football: "FÚTBOL",
    live: "EN VIVO",
    heroDescription: "Resultados en tiempo real, estadísticas detalladas, notificaciones de goles y mucho más.",
    download: "Descargar",
    users: "+500K usuarios",
    
    // Features Section
    everythingYouNeed: "TODO LO QUE",
    need: "NECESITAS",
    featuresDescription: "Una experiencia completa para los verdaderos fanáticos del fútbol",
    liveResults: "RESULTADOS EN VIVO",
    liveResultsDesc: "Sigue todos los partidos en tiempo real con actualizaciones instantáneas de goles, tarjetas y más.",
    notifications: "NOTIFICACIONES",
    notificationsDesc: "Recibe alertas personalizadas de tus equipos favoritos: goles, inicio de partido y resultados finales.",
    allLeagues: "TODAS LAS LIGAS",
    allLeaguesDesc: "Liga MX, La Liga, Premier League, Champions League y más de 500 competiciones mundiales.",
    statistics: "ESTADÍSTICAS",
    statisticsDesc: "Datos detallados de jugadores, equipos y partidos. Formaciones, posesión y mucho más.",
    noAds: "SIN ANUNCIOS",
    noAdsDesc: "Disfruta de una experiencia limpia y sin interrupciones. Solo fútbol, nada más.",
    offlineMode: "MODO OFFLINE",
    offlineModeDesc: "Consulta resultados y estadísticas guardadas incluso sin conexión a internet.",
    
    // Tutorial Section
    tutorialTitle: "CÓMO",
    tutorialSubtitle: "INSTALAR",
    tutorialDescription: "Mira el tutorial paso a paso para instalar la app en tu dispositivo Android",
    step1: "Descarga el archivo desde nuestro sitio",
    step2: "Activa la instalación de fuentes desconocidas en ajustes",
    step3: "Abre el archivo e instala la app ¡Listo!",
    
    // Live Matches Section
    liveNow: "PARTIDOS",
    liveNowSubtitle: "EN VIVO",
    liveNowDescription: "Sigue todos los partidos en tiempo real con resultados actualizados al instante",
    availableLeagues: "LIGAS DISPONIBLES",
    andMore: "+ 500 competiciones de todo el mundo",
    
    // CTA Section
    readyTo: "¿LISTO PARA",
    start: "EMPEZAR",
    ctaDescription: "Descarga la app ahora y únete a más de 500,000 aficionados",
    downloadFree: "Descargar Gratis",
    
    // Footer
    allRightsReserved: "Todos los derechos reservados.",
    
    // Toast messages
    downloadStarted: "Descarga iniciada",
    apkNotAvailable: "El archivo no está disponible aún",
  },
  
  en: {
    // Hero Section
    bestApp: "⚽ The best football app",
    liveThe: "EXPERIENCE",
    football: "FOOTBALL",
    live: "LIVE",
    heroDescription: "Real-time results, detailed statistics, goal notifications and much more.",
    download: "Download",
    users: "+500K users",
    
    // Features Section
    everythingYouNeed: "EVERYTHING YOU",
    need: "NEED",
    featuresDescription: "A complete experience for true football fans",
    liveResults: "LIVE RESULTS",
    liveResultsDesc: "Follow all matches in real time with instant updates on goals, cards and more.",
    notifications: "NOTIFICATIONS",
    notificationsDesc: "Receive personalized alerts for your favorite teams: goals, kickoff and final results.",
    allLeagues: "ALL LEAGUES",
    allLeaguesDesc: "Liga MX, La Liga, Premier League, Champions League and over 500 worldwide competitions.",
    statistics: "STATISTICS",
    statisticsDesc: "Detailed data on players, teams and matches. Formations, possession and much more.",
    noAds: "NO ADS",
    noAdsDesc: "Enjoy a clean, uninterrupted experience. Just football, nothing else.",
    offlineMode: "OFFLINE MODE",
    offlineModeDesc: "Check saved results and statistics even without an internet connection.",
    
    // Tutorial Section
    tutorialTitle: "HOW TO",
    tutorialSubtitle: "INSTALL",
    tutorialDescription: "Watch the step-by-step tutorial to install the app on your Android device",
    step1: "Download the file from our site",
    step2: "Enable installation from unknown sources in settings",
    step3: "Open the file and install the app. Done!",
    
    // Live Matches Section
    liveNow: "LIVE",
    liveNowSubtitle: "MATCHES",
    liveNowDescription: "Follow all matches in real time with instantly updated results",
    availableLeagues: "AVAILABLE LEAGUES",
    andMore: "+ 500 competitions worldwide",
    
    // CTA Section
    readyTo: "READY TO",
    start: "START",
    ctaDescription: "Download the app now and join over 500,000 fans",
    downloadFree: "Download Free",
    
    // Footer
    allRightsReserved: "All rights reserved.",
    
    // Toast messages
    downloadStarted: "Download started",
    apkNotAvailable: "File is not available yet",
  },
  
  pt: {
    // Hero Section
    bestApp: "⚽ O melhor app de futebol",
    liveThe: "VIVA O",
    football: "FUTEBOL",
    live: "AO VIVO",
    heroDescription: "Resultados em tempo real, estatísticas detalhadas, notificações de gols e muito mais.",
    download: "Baixar",
    users: "+500K usuários",
    
    // Features Section
    everythingYouNeed: "TUDO O QUE VOCÊ",
    need: "PRECISA",
    featuresDescription: "Uma experiência completa para os verdadeiros fãs de futebol",
    liveResults: "RESULTADOS AO VIVO",
    liveResultsDesc: "Acompanhe todos os jogos em tempo real com atualizações instantâneas de gols, cartões e mais.",
    notifications: "NOTIFICAÇÕES",
    notificationsDesc: "Receba alertas personalizados dos seus times favoritos: gols, início de jogo e resultados finais.",
    allLeagues: "TODAS AS LIGAS",
    allLeaguesDesc: "Brasileirão, La Liga, Premier League, Champions League e mais de 500 competições mundiais.",
    statistics: "ESTATÍSTICAS",
    statisticsDesc: "Dados detalhados de jogadores, times e partidas. Escalações, posse de bola e muito mais.",
    noAds: "SEM ANÚNCIOS",
    noAdsDesc: "Aproveite uma experiência limpa e sem interrupções. Só futebol, nada mais.",
    offlineMode: "MODO OFFLINE",
    offlineModeDesc: "Consulte resultados e estatísticas salvas mesmo sem conexão com a internet.",
    
    // Tutorial Section
    tutorialTitle: "COMO",
    tutorialSubtitle: "INSTALAR",
    tutorialDescription: "Assista ao tutorial passo a passo para instalar o app no seu dispositivo Android",
    step1: "Baixe o arquivo do nosso site",
    step2: "Ative a instalação de fontes desconhecidas nas configurações",
    step3: "Abra o arquivo e instale o app. Pronto!",
    
    // Live Matches Section
    liveNow: "JOGOS",
    liveNowSubtitle: "AO VIVO",
    liveNowDescription: "Acompanhe todos os jogos em tempo real com resultados atualizados instantaneamente",
    availableLeagues: "LIGAS DISPONÍVEIS",
    andMore: "+ 500 competições de todo o mundo",
    
    // CTA Section
    readyTo: "PRONTO PARA",
    start: "COMEÇAR",
    ctaDescription: "Baixe o app agora e junte-se a mais de 500.000 fãs",
    downloadFree: "Baixar Grátis",
    
    // Footer
    allRightsReserved: "Todos os direitos reservados.",
    
    // Toast messages
    downloadStarted: "Download iniciado",
    apkNotAvailable: "O arquivo ainda não está disponível",
  },
};

export const getTranslations = (lang: Language): Translations => {
  return translations[lang] || translations.es;
};

export const languageNames: Record<Language, string> = {
  es: "Español",
  en: "English",
  pt: "Português",
};

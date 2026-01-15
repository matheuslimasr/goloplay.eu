import { Circle, Timer, Trophy } from "lucide-react";

interface LiveMatchesSectionProps {
  translations: {
    liveNow: string;
    liveNowSubtitle: string;
    liveNowDescription: string;
    availableLeagues: string;
    andMore: string;
  };
}

const LiveMatchesSection = ({ translations: t }: LiveMatchesSectionProps) => {
  // Mock live matches data
  const liveMatches = [
    {
      id: 1,
      homeTeam: "Porto",
      awayTeam: "Benfica",
      homeScore: 2,
      awayScore: 1,
      minute: 67,
      league: "Liga Portugal",
      homeFlag: "🔵",
      awayFlag: "🔴",
    },
    {
      id: 2,
      homeTeam: "Real Madrid",
      awayTeam: "Barcelona",
      homeScore: 1,
      awayScore: 1,
      minute: 45,
      league: "La Liga",
      homeFlag: "⚪",
      awayFlag: "🔵🔴",
    },
  ];

  // Popular leagues
  const leagues = [
    { name: "Liga Portugal", emoji: "🇵🇹", color: "from-green-600 to-red-600" },
    { name: "Premier League", emoji: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", color: "from-purple-600 to-purple-800" },
    { name: "La Liga", emoji: "🇪🇸", color: "from-red-600 to-yellow-500" },
    { name: "Serie A", emoji: "🇮🇹", color: "from-green-600 to-blue-600" },
    { name: "Bundesliga", emoji: "🇩🇪", color: "from-black to-red-600" },
    { name: "Ligue 1", emoji: "🇫🇷", color: "from-blue-600 to-red-600" },
    { name: "Champions League", emoji: "⭐", color: "from-blue-800 to-blue-950" },
    { name: "Brasileirão", emoji: "🇧🇷", color: "from-green-500 to-yellow-400" },
  ];

  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-dark" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-portugal opacity-50" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-portugal opacity-50" />
      
      {/* Glow effects */}
      <div className="absolute top-1/4 left-1/6 w-[100px] sm:w-[180px] md:w-[280px] h-[100px] sm:h-[180px] md:h-[280px] bg-primary/15 rounded-full blur-[60px] sm:blur-[80px]" />
      <div className="absolute bottom-1/4 right-1/6 w-[120px] sm:w-[200px] md:w-[300px] h-[120px] sm:h-[200px] md:h-[300px] bg-secondary/15 rounded-full blur-[70px] sm:blur-[90px]" />
      
      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-6 sm:mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/20 border border-secondary/30 mb-4">
            <Circle className="w-2 h-2 fill-secondary text-secondary animate-pulse" />
            <span className="text-secondary text-[10px] sm:text-xs font-semibold uppercase tracking-wider">Live</span>
          </div>
          
          <h2 className="font-display text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-foreground mb-2 sm:mb-3 md:mb-4">
            {t.liveNow} <span className="text-gradient-red">{t.liveNowSubtitle}</span>
          </h2>
          <p className="text-muted-foreground text-[11px] sm:text-xs md:text-sm lg:text-base max-w-2xl mx-auto px-1">
            {t.liveNowDescription}
          </p>
        </div>

        {/* Live Matches Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10 md:mb-12">
          {liveMatches.map((match) => (
            <div 
              key={match.id}
              className="group relative bg-card/60 backdrop-blur-sm border border-border/50 rounded-lg sm:rounded-xl p-3 sm:p-4 hover:border-secondary/50 hover:shadow-glow-red transition-all duration-300"
            >
              {/* Live indicator */}
              <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex items-center gap-1.5">
                <Circle className="w-1.5 h-1.5 sm:w-2 sm:h-2 fill-secondary text-secondary animate-pulse" />
                <span className="text-secondary text-[9px] sm:text-[10px] font-bold uppercase">AO VIVO</span>
              </div>
              
              {/* League */}
              <div className="text-muted-foreground text-[9px] sm:text-[10px] md:text-xs mb-2 sm:mb-3">
                {match.league}
              </div>
              
              {/* Match content */}
              <div className="flex items-center justify-between gap-2">
                {/* Home team */}
                <div className="flex-1 text-center">
                  <div className="text-lg sm:text-xl md:text-2xl mb-1">{match.homeFlag}</div>
                  <div className="text-foreground font-display text-xs sm:text-sm md:text-base truncate">{match.homeTeam}</div>
                </div>
                
                {/* Score */}
                <div className="flex-shrink-0 flex flex-col items-center px-2 sm:px-4">
                  <div className="flex items-center gap-1 sm:gap-2 font-display text-xl sm:text-2xl md:text-3xl text-foreground">
                    <span className={match.homeScore > match.awayScore ? 'text-primary' : ''}>{match.homeScore}</span>
                    <span className="text-muted-foreground text-sm sm:text-base">-</span>
                    <span className={match.awayScore > match.homeScore ? 'text-primary' : ''}>{match.awayScore}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Timer className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-secondary" />
                    <span className="text-secondary text-[10px] sm:text-xs font-medium">{match.minute}'</span>
                  </div>
                </div>
                
                {/* Away team */}
                <div className="flex-1 text-center">
                  <div className="text-lg sm:text-xl md:text-2xl mb-1">{match.awayFlag}</div>
                  <div className="text-foreground font-display text-xs sm:text-sm md:text-base truncate">{match.awayTeam}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Available Leagues */}
        <div className="text-center mb-4 sm:mb-6">
          <h3 className="font-display text-sm sm:text-base md:text-lg lg:text-xl text-foreground flex items-center justify-center gap-2">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
            {t.availableLeagues}
          </h3>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {leagues.map((league, index) => (
            <div 
              key={index}
              className="group relative bg-card/40 backdrop-blur-sm border border-border/50 rounded-lg sm:rounded-xl p-2.5 sm:p-3 md:p-4 hover:border-accent/50 hover:shadow-glow-gold transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-md sm:rounded-lg bg-gradient-to-br ${league.color} flex items-center justify-center text-sm sm:text-base md:text-lg`}>
                  {league.emoji}
                </div>
                <span className="text-foreground text-[10px] sm:text-xs md:text-sm font-medium leading-tight">{league.name}</span>
              </div>
            </div>
          ))}
        </div>
        
        <p className="text-center text-muted-foreground text-[10px] sm:text-xs mt-4 sm:mt-6">
          {t.andMore}
        </p>
      </div>
    </section>
  );
};

export default LiveMatchesSection;

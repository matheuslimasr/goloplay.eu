import { Download, Star, Play, Flame, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  siteName: string;
  heroImage: string;
  translations: {
    bestApp: string;
    liveThe: string;
    football: string;
    live: string;
    heroDescription: string;
    download: string;
    users: string;
  };
  onDownloadClick: () => void;
  handledButton: () => void;
}

const HeroSection = ({ siteName, heroImage, translations: t, onDownloadClick, handledButton }: HeroSectionProps) => {
  return (
    <section className="relative min-h-[100svh] overflow-hidden flex items-center">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10" />
      
      {/* Dynamic Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />
      
      {/* Portugal Flag Gradient Line - Top */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-portugal" />
      
      {/* Animated Glow Orbs */}
      <div className="absolute top-[10%] left-[5%] w-[200px] sm:w-[300px] md:w-[400px] h-[200px] sm:h-[300px] md:h-[400px] bg-primary/30 rounded-full blur-[80px] sm:blur-[120px] animate-pulse" />
      <div className="absolute top-[20%] right-[10%] w-[150px] sm:w-[250px] md:w-[350px] h-[150px] sm:h-[250px] md:h-[350px] bg-secondary/25 rounded-full blur-[70px] sm:blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute bottom-[15%] left-[15%] w-[180px] sm:w-[280px] md:w-[380px] h-[180px] sm:h-[280px] md:h-[380px] bg-accent/20 rounded-full blur-[75px] sm:blur-[110px] animate-pulse" style={{ animationDelay: '2s' }} />
      
      {/* Floating Elements */}
      <div className="absolute top-[15%] right-[20%] hidden md:flex items-center gap-2 px-3 py-2 bg-card/40 backdrop-blur-sm border border-primary/30 rounded-full animate-float">
        <Flame className="w-4 h-4 text-secondary" />
        <span className="text-xs font-medium text-foreground">Trending</span>
      </div>
      <div className="absolute bottom-[25%] left-[10%] hidden lg:flex items-center gap-2 px-3 py-2 bg-card/40 backdrop-blur-sm border border-accent/30 rounded-full animate-float" style={{ animationDelay: '1s' }}>
        <Zap className="w-4 h-4 text-accent" />
        <span className="text-xs font-medium text-foreground">Rápido</span>
      </div>
      
      {/* Content */}
      <div className="relative container mx-auto px-4 py-8 sm:py-0 z-10">
        <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-12">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/40 mb-4 sm:mb-6 animate-slide-up">
              <span className="text-lg">⚽</span>
              <span className="text-primary font-semibold text-[10px] sm:text-xs md:text-sm uppercase tracking-wider">{t.bestApp}</span>
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-secondary rounded-full animate-pulse" />
            </div>
            
            {/* Main Title */}
            <h1 className="animate-slide-up font-display leading-[0.9] mb-4 sm:mb-6" style={{ animationDelay: '0.1s' }}>
              <span className="block text-foreground text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
                {t.liveThe}
              </span>
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl">
                <span className="text-gradient-portugal drop-shadow-lg">{t.football}</span>
              </span>
              <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl mt-1">
                <span className="relative">
                  <span className="text-gradient-red">{t.live}</span>
                  <span className="absolute -top-1 -right-2 sm:-right-3 md:-right-4">
                    <span className="flex h-2 w-2 sm:h-3 sm:w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 sm:h-3 sm:w-3 bg-secondary"></span>
                    </span>
                  </span>
                </span>
              </span>
            </h1>
            
            {/* Description */}
            <p className="animate-slide-up text-muted-foreground text-sm sm:text-base md:text-lg max-w-md mx-auto lg:mx-0 mb-6 sm:mb-8 leading-relaxed" style={{ animationDelay: '0.2s' }}>
              {t.heroDescription}
            </p>
            
            {/* CTA Buttons */}
            <div className="animate-slide-up flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-6 sm:mb-8" style={{ animationDelay: '0.3s' }}>
              <Button 
                size="lg" 
                className="group relative overflow-hidden bg-gradient-to-r from-secondary to-secondary/80 hover:from-secondary/90 hover:to-secondary/70 text-white border-0 h-12 sm:h-14 px-6 sm:px-8 text-sm sm:text-base font-semibold shadow-glow-red transition-all duration-300 hover:scale-105" 
                onClick={handledButton}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                  {t.download}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </Button>
            </div>
            
            {/* Social Proof */}
            <div className="animate-slide-up flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6" style={{ animationDelay: '0.4s' }}>
              {/* Users */}
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div 
                      key={i} 
                      className={`w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full border-2 border-background shadow-md ${
                        i === 1 ? 'bg-gradient-to-br from-green-500 to-green-700' : 
                        i === 2 ? 'bg-gradient-to-br from-red-500 to-red-700' : 
                        i === 3 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600' : 
                        i === 4 ? 'bg-gradient-to-br from-blue-500 to-blue-700' :
                        'bg-gradient-to-br from-purple-500 to-purple-700'
                      }`} 
                    />
                  ))}
                </div>
                <div className="text-left">
                  <span className="block text-foreground font-bold text-sm sm:text-base">+500K</span>
                  <span className="block text-muted-foreground text-[10px] sm:text-xs">usuários</span>
                </div>
              </div>
              
              {/* Divider */}
              <div className="w-px h-10 bg-border/50 hidden sm:block" />
              
              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-accent text-accent drop-shadow-sm" />
                  ))}
                </div>
                <div className="text-left">
                  <span className="block text-foreground font-bold text-sm sm:text-base">4.9</span>
                  <span className="block text-muted-foreground text-[10px] sm:text-xs">rating</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Phone Mockup */}
          <div className="flex-1 order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative animate-float">
              {/* Multi-layer glow */}
              <div className="absolute -inset-8 sm:-inset-12 md:-inset-16 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px] opacity-60" />
              <div className="absolute -inset-4 sm:-inset-6 md:-inset-8 bg-gradient-portugal rounded-full blur-[40px] sm:blur-[50px] md:blur-[60px] opacity-30" />
              
              {/* Decorative ring */}
              <div className="absolute -inset-3 sm:-inset-4 md:-inset-6 border-2 border-dashed border-primary/20 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
              
              {/* Phone container */}
              <div className="relative">
                {/* Live badge on phone */}
                <div className="absolute -top-2 -right-2 sm:-top-3 sm:-right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 bg-secondary rounded-full shadow-glow-red animate-pulse">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full" />
                  <span className="text-white font-bold text-[10px] sm:text-xs uppercase">Live</span>
                </div>
                
                <img 
                  src={heroImage} 
                  alt={`${siteName} app`} 
                  className="relative w-36 sm:w-44 md:w-52 lg:w-60 xl:w-64 drop-shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
                
                {/* Score notification */}
                <div className="absolute -left-4 sm:-left-8 md:-left-12 top-1/3 bg-card/90 backdrop-blur-md border border-border/50 rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-card animate-slide-up" style={{ animationDelay: '0.5s' }}>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="flex flex-col items-center">
                      <span className="text-lg sm:text-xl">🇵🇹</span>
                      <span className="text-[8px] sm:text-[10px] text-muted-foreground">POR</span>
                    </div>
                    <div className="text-center">
                      <span className="font-display text-base sm:text-lg md:text-xl text-foreground">2 - 1</span>
                      <span className="block text-[8px] sm:text-[10px] text-secondary font-medium">45'</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-lg sm:text-xl">🇪🇸</span>
                      <span className="text-[8px] sm:text-[10px] text-muted-foreground">ESP</span>
                    </div>
                  </div>
                </div>
                
                {/* Goal notification */}
                <div className="absolute -right-2 sm:-right-6 md:-right-10 bottom-1/4 bg-gradient-to-r from-primary to-primary/80 rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-glow-green animate-slide-up" style={{ animationDelay: '0.7s' }}>
                  <div className="flex items-center gap-2">
                    <span className="text-lg sm:text-xl">⚽</span>
                    <div>
                      <span className="block text-white font-bold text-xs sm:text-sm">GOL!</span>
                      <span className="block text-white/80 text-[8px] sm:text-[10px]">Ronaldo 45'</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 bg-gradient-to-t from-background to-transparent" />
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 animate-bounce z-20">
        <div className="flex flex-col items-center gap-1">
          <span className="text-muted-foreground text-[10px] sm:text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 sm:w-6 sm:h-10 rounded-full border-2 border-primary/50 flex justify-center pt-1.5 sm:pt-2">
            <div className="w-1 h-2 sm:w-1.5 sm:h-3 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

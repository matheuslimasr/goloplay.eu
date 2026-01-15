import { useEffect, useState, useMemo, useRef } from "react";
import { Download, Zap, Trophy, Bell, Shield, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import phoneMockup from "@/assets/phone-mockup.png";
import { initAnalytics, trackDownloadClick, cleanupAnalytics } from "@/lib/analytics";
import { toast } from "sonner";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import { getTranslations, Language } from "@/lib/translations";
import VideoTutorialSection from "@/components/VideoTutorialSection";
import LiveMatchesSection from "@/components/LiveMatchesSection";
import HeroSection from "@/components/HeroSection";

interface ApkConfig {
  file_url: string;
  file_name: string;
  version: string | null;
}

const Index = () => {

  const bottomRef = useRef(null);
  const [scrollY, setScrollY] = useState(0);

  const [apkConfig, setApkConfig] = useState<ApkConfig | null>(null);
  const { config: siteConfig } = useSiteConfig();
  
  const lang: Language = siteConfig?.site_language || 'es';
  const t = useMemo(() => getTranslations(lang), [lang]);

  useEffect(() => {
    initAnalytics();
    fetchApkConfig();
    
    return () => {
      cleanupAnalytics();
    };
  }, []);

  // Dynamic head management
  useEffect(() => {
    if (!siteConfig) return;

    // Update title
    document.title = `${siteConfig.site_name} - ${t.bestApp}`;

    // Update meta tags
    const updateMeta = (name: string, content: string | null, property = false) => {
      if (!content) return;
      const attr = property ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attr, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    updateMeta('description', siteConfig.site_description);
    updateMeta('keywords', siteConfig.site_keywords);
    updateMeta('author', siteConfig.site_name);
    
    // Open Graph
    updateMeta('og:title', siteConfig.og_title || siteConfig.site_name, true);
    updateMeta('og:description', siteConfig.og_description || siteConfig.site_description, true);
    updateMeta('og:image', siteConfig.og_image, true);
    updateMeta('og:type', 'website', true);
    
    // Twitter
    updateMeta('twitter:card', siteConfig.twitter_card);
    updateMeta('twitter:site', siteConfig.twitter_site);
    updateMeta('twitter:image', siteConfig.twitter_image);

    // Canonical URL
    if (siteConfig.canonical_url) {
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = siteConfig.canonical_url;
    }

    // Update html lang attribute
    document.documentElement.lang = lang;

    // Custom head code
    if (siteConfig.custom_head_code) {
      const existingCustom = document.getElementById('custom-head-code');
      if (existingCustom) existingCustom.remove();
      
      const customDiv = document.createElement('div');
      customDiv.id = 'custom-head-code';
      customDiv.innerHTML = siteConfig.custom_head_code;
      
      // Move scripts and other elements to head
      Array.from(customDiv.children).forEach(child => {
        document.head.appendChild(child.cloneNode(true));
      });
    }
  }, [siteConfig, t, lang]);

  const fetchApkConfig = async () => {
    try {
      const { data } = await supabase
        .from("apk_config")
        .select("file_url, file_name, version")
        .order("uploaded_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (data) {
        setApkConfig(data);
      }
    } catch (err) {
      console.error("Error fetching APK config:", err);
    }
  };

  const handleDownloadClick = () => {
    trackDownloadClick();
    
    if (apkConfig?.file_url) {
      const link = document.createElement('a');
      link.href = apkConfig.file_url;
      link.download = apkConfig.file_name || 'goleadasapp.app';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success(t.downloadStarted);
    } else {
      toast.error(t.apkNotAvailable);
    }
  };

  const siteName = siteConfig?.site_name || 'GoleadasApp';
  const heroImage = siteConfig?.hero_image_url || phoneMockup;

  const features = [
    {
      icon: Zap,
      title: t.liveResults,
      description: t.liveResultsDesc,
      color: 'green'
    },
    {
      icon: Bell,
      title: t.notifications,
      description: t.notificationsDesc,
      color: 'red'
    },
    {
      icon: Trophy,
      title: t.allLeagues,
      description: t.allLeaguesDesc,
      color: 'gold'
    },
    {
      icon: Star,
      title: t.statistics,
      description: t.statisticsDesc,
      color: 'green'
    },
    {
      icon: Shield,
      title: t.noAds,
      description: t.noAdsDesc,
      color: 'red'
    },
    {
      icon: Download,
      title: t.offlineMode,
      description: t.offlineModeDesc,
      color: 'gold'
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'green':
        return {
          bg: 'bg-gradient-primary',
          shadow: 'hover:shadow-glow-green',
          border: 'hover:border-primary/50'
        };
      case 'red':
        return {
          bg: 'bg-gradient-red',
          shadow: 'hover:shadow-glow-red',
          border: 'hover:border-secondary/50'
        };
      case 'gold':
        return {
          bg: 'bg-gradient-gold',
          shadow: 'hover:shadow-glow-gold',
          border: 'hover:border-accent/50'
        };
      default:
        return {
          bg: 'bg-gradient-primary',
          shadow: 'hover:shadow-glow-green',
          border: 'hover:border-primary/50'
        };
    }
  };

  // ###########################################################################
  function isWebView() {
    const ua = navigator.userAgent || navigator.vendor || window.opera;
    const lcaseUA = ua.toLowerCase();

    // Detecta WebView genérico (Android ou iOS)
    const isAndroidWebView = /\bwv\b/.test(lcaseUA) || /version\/[\d.]+.*chrome/.test(lcaseUA);
    const isiOSWebView = /(iphone|ipod|ipad).*applewebkit(?!.*safari)/i.test(lcaseUA);

    // Detecta apps específicos
    const isFacebook = /fbav|fban|fbios|fb_iab|facebook/i.test(lcaseUA);
    const isInstagram = /instagram/i.test(lcaseUA);
    const isTikTok = /tiktok/i.test(lcaseUA);

    // Se for webview ou um desses apps, retorna verdadeiro
    const result = isAndroidWebView || isiOSWebView || isFacebook || isInstagram || isTikTok;

    return {
      isWebView: result,
      source: isFacebook ? 'facebook' :
              isInstagram ? 'instagram' :
              isTikTok ? 'tiktok' :
              (isAndroidWebView || isiOSWebView ? 'generic_webview' : 'browser')
    };
  }

  function openInBrowser() {
    const url = window.location.href; // ou coloque seu link fixo
    const isAndroid = /android/i.test(navigator.userAgent);
    const isiOS = /iphone|ipod|ipad/i.test(navigator.userAgent);

    if (isAndroid) {
      // Tenta abrir diretamente no Chrome
      window.location.href = `intent://${url.replace(/^https?:\/\//, '')}#Intent;scheme=https;package=com.android.chrome;end;`;
    } else if (isiOS) {
      // Em iOS, o melhor é apenas abrir o link padrão
      window.open(url, '_blank');
    } else {
      // fallback
      window.open(url, '_blank');
    }
  }

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  // #########################################################################

  async function handledButton(){
    const detect = isWebView();
    if (detect.isWebView) {
      openInBrowser();
    } else {
      scrollToBottom();
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY); // Pega a posição atual do scroll vertical
    };

    window.addEventListener("scroll", handleScroll);

    // Limpa o evento ao desmontar o componente
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Hero Section */}
      <HeroSection 
        siteName={siteName}
        heroImage={heroImage}
        
        handledButton={handledButton}

        translations={{
          bestApp: t.bestApp,
          liveThe: t.liveThe,
          football: t.football,
          live: t.live,
          heroDescription: t.heroDescription,
          download: t.download,
          users: t.users,
        }}
        onDownloadClick={handleDownloadClick}
      />


      {/* Features Section */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 relative">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-hero opacity-50" />
        
        <div className="container mx-auto px-3 sm:px-4 relative z-10">
          <div className="text-center mb-6 sm:mb-8 md:mb-12 lg:mb-16">
            <h2 className="font-display text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-foreground mb-2 sm:mb-3 md:mb-4">
              {t.everythingYouNeed} <span className="text-gradient-portugal">{t.need}</span>
            </h2>
            <p className="text-muted-foreground text-[11px] sm:text-xs md:text-sm lg:text-base max-w-2xl mx-auto px-1">
              {t.featuresDescription}
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3 md:gap-4 lg:gap-6">
            {features.map((feature, index) => {
              const colorClasses = getColorClasses(feature.color);
              return (
                <div 
                  key={index}
                  className={`group p-3 sm:p-4 md:p-5 lg:p-6 rounded-lg sm:rounded-xl md:rounded-2xl bg-card/60 backdrop-blur-sm border border-border/50 ${colorClasses.border} ${colorClasses.shadow} transition-all duration-300 hover:-translate-y-1`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-md sm:rounded-lg md:rounded-xl ${colorClasses.bg} flex items-center justify-center mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-white" />
                  </div>
                  <h3 className="font-display text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-foreground mb-1 sm:mb-1.5 md:mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-[10px] sm:text-xs md:text-sm lg:text-base leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Matches Section */}
      <LiveMatchesSection 
        translations={{
          liveNow: t.liveNow,
          liveNowSubtitle: t.liveNowSubtitle,
          liveNowDescription: t.liveNowDescription,
          availableLeagues: t.availableLeagues,
          andMore: t.andMore,
        }}
      />

      {/* Video Tutorial Section */}
      <VideoTutorialSection 
        bottomRef={bottomRef}
        videoUrl={siteConfig?.tutorial_video_url || null}
        translations={{
          tutorialTitle: t.tutorialTitle,
          tutorialSubtitle: t.tutorialSubtitle,
          tutorialDescription: t.tutorialDescription,
          step1: t.step1,
          step2: t.step2,
          step3: t.step3,
        }}
      />
      
      {/* CTA Section */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        
        {/* Multiple glow orbs */}
        <div className="absolute top-1/3 left-1/4 w-[120px] sm:w-[200px] md:w-[300px] lg:w-[400px] h-[120px] sm:h-[200px] md:h-[300px] lg:h-[400px] bg-primary/15 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[100px] sm:w-[180px] md:w-[280px] lg:w-[350px] h-[100px] sm:h-[180px] md:h-[280px] lg:h-[350px] bg-secondary/12 rounded-full blur-[50px] sm:blur-[70px] md:blur-[90px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110px] sm:w-[190px] md:w-[290px] lg:w-[380px] h-[110px] sm:h-[190px] md:h-[290px] lg:h-[380px] bg-accent/10 rounded-full blur-[55px] sm:blur-[75px] md:blur-[95px]" />
        
        <div className="container mx-auto px-3 sm:px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Portugal flag colored bar */}
            <div className="w-16 sm:w-20 md:w-24 h-0.5 sm:h-1 bg-gradient-portugal mx-auto mb-4 sm:mb-6 md:mb-8 rounded-full" />
            
            <h2 className="font-display text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-foreground mb-3 sm:mb-4 md:mb-6">
              {t.readyTo} <span className="text-gradient-gold">{t.start}</span>?
            </h2>
            <p className="text-muted-foreground text-[11px] sm:text-xs md:text-sm lg:text-base mb-4 sm:mb-6 md:mb-8 px-1 sm:px-2">
              {t.ctaDescription}
            </p>
            <Button 
              size="default" 
              className="text-xs sm:text-sm md:text-base h-9 sm:h-10 md:h-11 px-4 sm:px-5 md:px-6 bg-gradient-gold hover:opacity-90 text-accent-foreground border-0 shadow-glow-gold" 
              onClick={handleDownloadClick}
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" />
              {t.downloadFree}
            </Button>
          </div>
        </div>
      </section>

      <div style={{
        backgroundColor: "hsl(224, 100%, 55%)",
        width: '100%',
        height: "auto",
        position: "fixed",
        bottom: 0,
        left:0,
        right: 0,
        display: scrollY >= 1839 ? "flex" : "none",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
        zIndex:2000
      }}>
        <Button variant="gold" size="lg" className="text-sm sm:text-base" onClick={handleDownloadClick}>
          <Download className="w-4 h-4 sm:w-5 sm:h-5" />
          {t.downloadFree}
        </Button>
      </div>


      {/* Footer */}
      <footer className="py-4 sm:py-6 md:py-8 border-t border-border/50 relative">
        {/* Portugal gradient line at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-portugal" />
        
        <div className="container mx-auto px-3 sm:px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 md:gap-4">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-md sm:rounded-lg bg-gradient-primary flex items-center justify-center">
                <Trophy className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-base sm:text-lg md:text-xl lg:text-2xl text-foreground">{siteName.toUpperCase()}</span>
            </div>
            <p className="text-muted-foreground text-[10px] sm:text-xs md:text-sm">
              © 2024 {siteName}. {t.allRightsReserved}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
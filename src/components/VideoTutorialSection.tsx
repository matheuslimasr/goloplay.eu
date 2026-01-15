import { Play, Monitor, Smartphone, CheckCircle } from "lucide-react";
import { useState } from "react";

interface VideoTutorialSectionProps {
  videoUrl: string | null;
  translations: {
    tutorialTitle: string;
    tutorialSubtitle: string;
    tutorialDescription: string;
    step1: string;
    step2: string;
    step3: string;
  };
  bottomRef: any
}

import videoIframe from "@/assets/videoasset.mp4"

const VideoTutorialSection = ({ videoUrl, translations: t, bottomRef }: VideoTutorialSectionProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Extract video ID for YouTube/Vimeo embeds
  const getEmbedUrl = (url: string) => {
    // YouTube
    const ytMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    if (ytMatch) {
      return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`;
    }
    
    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
    }
    
    // Direct video URL
    return url;
  };

  const isDirectVideo = (url: string) => {
    return url.endsWith('.mp4') || url.endsWith('.webm') || url.endsWith('.ogg');
  };

  if (!videoUrl) return null;

  const steps = [
    { icon: Smartphone, text: t.step1 },
    { icon: Monitor, text: t.step2 },
    { icon: CheckCircle, text: t.step3 },
  ];

  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-20 relative overflow-hidden" ref={bottomRef}>
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-hero opacity-30" />
      <div className="absolute top-1/2 left-1/4 w-[150px] sm:w-[250px] md:w-[350px] h-[150px] sm:h-[250px] md:h-[350px] bg-primary/10 rounded-full blur-[80px] sm:blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[120px] sm:w-[200px] md:w-[300px] h-[120px] sm:h-[200px] md:h-[300px] bg-secondary/10 rounded-full blur-[60px] sm:blur-[80px]" />
      
      <div className="container mx-auto px-3 sm:px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-6 sm:mb-8 md:mb-12">
          <div className="w-16 sm:w-20 md:w-24 h-0.5 sm:h-1 bg-gradient-portugal mx-auto mb-4 sm:mb-6 rounded-full" />
          <h2 className="font-display text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-foreground mb-2 sm:mb-3 md:mb-4">
            {t.tutorialTitle} <span className="text-gradient-primary">{t.tutorialSubtitle}</span>
          </h2>
          <p className="text-muted-foreground text-[11px] sm:text-xs md:text-sm lg:text-base max-w-2xl mx-auto px-1">
            {t.tutorialDescription}
          </p>
        </div>
        
        {/* Video player - centered and larger */}
        <div className="max-w-5xl mx-auto flex justify-center items-center">


            <video 
              src={videoIframe} 
              autoPlay 
              controls 
              className="w-[600px] h-auto"
            />


        </div>
      </div>
    </section>
  );
};

export default VideoTutorialSection;

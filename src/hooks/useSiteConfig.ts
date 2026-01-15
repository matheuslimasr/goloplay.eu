import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Language } from "@/lib/translations";

export interface SiteConfig {
  id: string;
  site_name: string;
  site_description: string | null;
  site_keywords: string | null;
  canonical_url: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
  twitter_card: string | null;
  twitter_site: string | null;
  twitter_image: string | null;
  custom_head_code: string | null;
  hero_image_url: string | null;
  tutorial_video_url: string | null;
  site_language: Language;
}

export const useSiteConfig = () => {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        const { data, error } = await supabase
          .from("site_config")
          .select("*")
          .limit(1)
          .maybeSingle();

        if (error) throw error;
        setConfig(data as SiteConfig | null);
      } catch (err) {
        console.error("Error fetching site config:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchConfig();
  }, []);

  return { config, isLoading };
};
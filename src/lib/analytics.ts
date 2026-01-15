import { supabase } from "@/integrations/supabase/client";

const SESSION_KEY = 'analytics_session_id';

const generateSessionId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

const getSessionId = (): string => {
  let sessionId = sessionStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = generateSessionId();
    sessionStorage.setItem(SESSION_KEY, sessionId);
  }
  return sessionId;
};

let startTime: number = Date.now();
let analyticsId: string | null = null;
let updateInterval: ReturnType<typeof setInterval> | null = null;

export const initAnalytics = async () => {
  const sessionId = getSessionId();
  startTime = Date.now();

  try {
    const { data, error } = await supabase
      .from('site_analytics')
      .insert({
        session_id: sessionId,
        user_agent: navigator.userAgent,
        referrer: document.referrer || null,
        page_url: window.location.href,
      })
      .select('id')
      .single();

    if (data && !error) {
      analyticsId = data.id;
      
      // Start periodic updates
      if (updateInterval) clearInterval(updateInterval);
      updateInterval = setInterval(() => {
        updateTimeOnSite();
      }, 30000);

      // Update on page unload
      window.addEventListener('beforeunload', handleBeforeUnload);
    }
  } catch (err) {
    console.error('Error initializing analytics:', err);
  }
};

const handleBeforeUnload = () => {
  updateTimeOnSite();
};

export const trackDownloadClick = async () => {
  if (!analyticsId) return;

  try {
    await supabase
      .from('site_analytics')
      .update({ clicked_download: true })
      .eq('id', analyticsId);
  } catch (err) {
    console.error('Error tracking download click:', err);
  }
};

export const updateTimeOnSite = async () => {
  if (!analyticsId) return;

  const timeOnSite = Math.floor((Date.now() - startTime) / 1000);

  try {
    await supabase
      .from('site_analytics')
      .update({ 
        time_on_site_seconds: timeOnSite,
        left_at: new Date().toISOString()
      })
      .eq('id', analyticsId);
  } catch (err) {
    console.error('Error updating time on site:', err);
  }
};

export const cleanupAnalytics = () => {
  if (updateInterval) {
    clearInterval(updateInterval);
    updateInterval = null;
  }
  window.removeEventListener('beforeunload', handleBeforeUnload);
};

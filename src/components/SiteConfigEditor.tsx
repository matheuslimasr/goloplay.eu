import { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Settings, Save, Code, Globe, Image, Upload, Trash2, Languages, Video } from "lucide-react";
import { toast } from "sonner";
import { Language, languageNames } from "@/lib/translations";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SiteConfig {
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

const SiteConfigEditor = () => {
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchConfig();
  }, []);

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
      toast.error("Error al cargar configuración");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!config) return;
    
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from("site_config")
        .update({
          site_name: config.site_name,
          site_description: config.site_description,
          site_keywords: config.site_keywords,
          canonical_url: config.canonical_url,
          custom_head_code: config.custom_head_code,
          hero_image_url: config.hero_image_url,
          tutorial_video_url: config.tutorial_video_url,
          site_language: config.site_language,
          updated_at: new Date().toISOString(),
        })
        .eq("id", config.id);

      if (error) throw error;
      toast.success("Configuración guardada correctamente");
    } catch (err) {
      console.error("Error saving config:", err);
      toast.error("Error al guardar configuración");
    } finally {
      setIsSaving(false);
    }
  };

  const updateField = (field: keyof SiteConfig, value: string) => {
    if (!config) return;
    setConfig({ ...config, [field]: value });
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !config) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error("Por favor selecciona una imagen válida");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("La imagen debe ser menor a 5MB");
      return;
    }

    setIsUploading(true);
    try {
      const fileName = `hero-${Date.now()}.${file.name.split('.').pop()}`;
      
      const { error: uploadError } = await supabase.storage
        .from('site-images')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage
        .from('site-images')
        .getPublicUrl(fileName);

      setConfig({ ...config, hero_image_url: urlData.publicUrl });
      toast.success("Imagen subida correctamente");
    } catch (err) {
      console.error("Error uploading image:", err);
      toast.error("Error al subir la imagen");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemoveImage = async () => {
    if (!config) return;
    setConfig({ ...config, hero_image_url: null });
    toast.success("Imagen eliminada. Guarda para aplicar los cambios.");
  };

  if (isLoading) {
    return (
      <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6">
        <div className="animate-pulse flex items-center gap-3">
          <div className="w-10 h-10 bg-muted rounded-xl" />
          <div className="h-6 w-48 bg-muted rounded" />
        </div>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6">
        <p className="text-muted-foreground">No hay configuración disponible</p>
      </div>
    );
  }

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden">
      <div className="p-4 border-b border-border/50 flex items-center justify-between">
        <h2 className="font-display text-xl text-foreground flex items-center gap-2">
          <Settings className="w-5 h-5 text-primary" />
          CONFIGURACIÓN DEL SITIO
        </h2>
        <Button variant="gold" size="sm" onClick={handleSave} disabled={isSaving}>
          <Save className="w-4 h-4" />
          {isSaving ? "Guardando..." : "Guardar"}
        </Button>
      </div>

      <div className="p-6 space-y-6">
        {/* Language Selection */}
        <div className="space-y-4">
          <h3 className="font-display text-lg text-foreground flex items-center gap-2">
            <Languages className="w-4 h-4 text-primary" />
            Idioma del Sitio
          </h3>
          <p className="text-sm text-muted-foreground">
            Selecciona el idioma en que se mostrará todo el contenido del sitio.
          </p>
          
          <div className="max-w-xs">
            <Select
              value={config.site_language}
              onValueChange={(value: Language) => setConfig({ ...config, site_language: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar idioma" />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(languageNames) as Language[]).map((lang) => (
                  <SelectItem key={lang} value={lang}>
                    {languageNames[lang]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Basic Info */}
        <div className="space-y-4 pt-4 border-t border-border/50">
          <h3 className="font-display text-lg text-foreground flex items-center gap-2">
            <Globe className="w-4 h-4 text-primary" />
            Información Básica
          </h3>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="site_name">Nombre del Sitio</Label>
              <Input
                id="site_name"
                value={config.site_name}
                onChange={(e) => updateField("site_name", e.target.value)}
                placeholder="GoleadasApp"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="canonical_url">URL Canónica</Label>
              <Input
                id="canonical_url"
                value={config.canonical_url || ""}
                onChange={(e) => updateField("canonical_url", e.target.value)}
                placeholder="https://goleadasapp.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="site_description">Descripción (Meta Description)</Label>
            <Textarea
              id="site_description"
              value={config.site_description || ""}
              onChange={(e) => updateField("site_description", e.target.value)}
              placeholder="Descripción del sitio para SEO..."
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="site_keywords">Palabras Clave (Keywords)</Label>
            <Input
              id="site_keywords"
              value={config.site_keywords || ""}
              onChange={(e) => updateField("site_keywords", e.target.value)}
              placeholder="fútbol, app, resultados en vivo..."
            />
          </div>
        </div>

        {/* Hero Image */}
        <div className="space-y-4 pt-4 border-t border-border/50">
          <h3 className="font-display text-lg text-foreground flex items-center gap-2">
            <Image className="w-4 h-4 text-primary" />
            Imagen Hero (Mockup)
          </h3>
          <p className="text-sm text-muted-foreground">
            Esta imagen aparece al lado del título en la página principal.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            {config.hero_image_url ? (
              <div className="relative group">
                <img 
                  src={config.hero_image_url} 
                  alt="Hero preview" 
                  className="w-32 h-32 object-contain rounded-xl border border-border bg-muted/20"
                />
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute -top-2 -right-2 w-8 h-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={handleRemoveImage}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="w-32 h-32 rounded-xl border-2 border-dashed border-border flex items-center justify-center bg-muted/20">
                <Image className="w-8 h-8 text-muted-foreground" />
              </div>
            )}
            
            <div className="flex-1 space-y-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Button
                variant="glass"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
              >
                <Upload className="w-4 h-4" />
                {isUploading ? "Subiendo..." : "Subir Imagen"}
              </Button>
              <p className="text-xs text-muted-foreground">
                PNG, JPG o WebP. Máximo 5MB. Recomendado: fondo transparente.
              </p>
            </div>
          </div>
        </div>

        {/* Tutorial Video */}
        <div className="space-y-4 pt-4 border-t border-border/50">
          <h3 className="font-display text-lg text-foreground flex items-center gap-2">
            <Video className="w-4 h-4 text-primary" />
            Vídeo Tutorial
          </h3>
          <p className="text-sm text-muted-foreground">
            URL do vídeo tutorial de instalação. Suporta YouTube, Vimeo ou link direto para MP4.
          </p>
          
          <div className="space-y-2">
            <Label htmlFor="tutorial_video_url">URL do Vídeo</Label>
            <Input
              id="tutorial_video_url"
              value={config.tutorial_video_url || ""}
              onChange={(e) => updateField("tutorial_video_url", e.target.value)}
              placeholder="https://youtube.com/watch?v=... ou https://vimeo.com/..."
            />
          </div>
          
          {config.tutorial_video_url && (
            <div className="mt-3 p-3 bg-muted/20 rounded-lg border border-border/50">
              <p className="text-xs text-muted-foreground mb-2">Pré-visualização:</p>
              <div className="aspect-video rounded-lg overflow-hidden bg-card">
                {config.tutorial_video_url.includes('youtube') || config.tutorial_video_url.includes('youtu.be') ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${config.tutorial_video_url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/)?.[1] || ''}`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : config.tutorial_video_url.includes('vimeo') ? (
                  <iframe
                    src={`https://player.vimeo.com/video/${config.tutorial_video_url.match(/vimeo\.com\/(\d+)/)?.[1] || ''}`}
                    className="w-full h-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <video src={config.tutorial_video_url} controls className="w-full h-full object-cover" />
                )}
              </div>
            </div>
          )}
        </div>

        {/* Custom Head Code */}
        <div className="space-y-4 pt-4 border-t border-border/50">
          <h3 className="font-display text-lg text-foreground flex items-center gap-2">
            <Code className="w-4 h-4 text-primary" />
            Código Personalizado (Head)
          </h3>
          <p className="text-sm text-muted-foreground">
            Añade scripts, meta tags o cualquier código HTML para el &lt;head&gt; del sitio.
          </p>
          
          <div className="space-y-2">
            <Textarea
              id="custom_head_code"
              value={config.custom_head_code || ""}
              onChange={(e) => updateField("custom_head_code", e.target.value)}
              placeholder="<!-- Tu código aquí -->\n<script>...</script>\n<meta name='...' content='...' />"
              rows={6}
              className="font-mono text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteConfigEditor;
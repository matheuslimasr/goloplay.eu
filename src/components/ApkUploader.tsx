import { useState, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, File, Check, X, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface ApkConfig {
  id: string;
  file_name: string;
  file_url: string;
  file_size_bytes: number | null;
  version: string | null;
  uploaded_at: string;
}

interface ApkUploaderProps {
  currentApk: ApkConfig | null;
  onUploadComplete: () => void;
}

const ApkUploader = ({ currentApk, onUploadComplete }: ApkUploaderProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number | null): string => {
    if (!bytes) return "0 MB";
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(2)} MB`;
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.name.endsWith('.apk')) {
        toast.error("Por favor selecciona un archivo válido");
        return;
      }
      setSelectedFile(file);
    }
  };

  const simulateProgress = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress > 90) {
        progress = 90;
        clearInterval(interval);
      }
      setUploadProgress(Math.min(progress, 90));
    }, 200);
    return interval;
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    setUploadProgress(0);

    const progressInterval = simulateProgress();

    try {
      const fileName = `futbolapp-${Date.now()}.apk`;

      // Upload to storage
      const { error: uploadError } = await supabase.storage
        .from('apk-files')
        .upload(fileName, selectedFile, {
          cacheControl: '3600',
          upsert: true
        });

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('apk-files')
        .getPublicUrl(fileName);

      // Delete old APK config if exists
      if (currentApk) {
        await supabase.from('apk_config').delete().eq('id', currentApk.id);
        
        // Try to delete old file from storage
        const oldFileName = currentApk.file_url.split('/').pop();
        if (oldFileName) {
          await supabase.storage.from('apk-files').remove([oldFileName]);
        }
      }

      // Save new APK config
      const { error: insertError } = await supabase
        .from('apk_config')
        .insert({
          file_name: selectedFile.name,
          file_url: urlData.publicUrl,
          file_size_bytes: selectedFile.size,
          version: extractVersion(selectedFile.name)
        });

      if (insertError) throw insertError;

      clearInterval(progressInterval);
      setUploadProgress(100);

      setTimeout(() => {
        toast.success("Archivo subido correctamente");
        setSelectedFile(null);
        setIsUploading(false);
        setUploadProgress(0);
        onUploadComplete();
      }, 500);

    } catch (error) {
      clearInterval(progressInterval);
      console.error("Upload error:", error);
      toast.error("Error al subir el archivo");
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const extractVersion = (fileName: string): string => {
    const match = fileName.match(/v?(\d+\.\d+\.?\d*)/i);
    return match ? match[1] : "1.0.0";
  };

  const handleDelete = async () => {
    if (!currentApk) return;

    try {
      const fileName = currentApk.file_url.split('/').pop();
      if (fileName) {
        await supabase.storage.from('apk-files').remove([fileName]);
      }
      await supabase.from('apk_config').delete().eq('id', currentApk.id);
      toast.success("Archivo eliminado");
      onUploadComplete();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Error al eliminar");
    }
  };

  return (
    <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6">
      <h2 className="font-display text-xl text-foreground flex items-center gap-2 mb-4">
        <Upload className="w-5 h-5 text-primary" />
        GESTIÓN DE ARCHIVOS
      </h2>

      {/* Current APK Info */}
      {currentApk && (
        <div className="mb-6 p-4 rounded-xl bg-muted/30 border border-border/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <File className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-foreground font-medium">{currentApk.file_name}</p>
                <p className="text-muted-foreground text-sm">
                  {formatFileSize(currentApk.file_size_bytes)} • v{currentApk.version}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={handleDelete} className="text-destructive hover:text-destructive">
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-muted-foreground text-xs mt-2">
            Subido: {new Date(currentApk.uploaded_at).toLocaleString("es-ES")}
          </p>
        </div>
      )}

      {/* Upload Section */}
      <div className="space-y-4">
        <input
          ref={fileInputRef}
          type="file"
          accept=".apk"
          onChange={handleFileSelect}
          className="hidden"
        />

        {!selectedFile ? (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-border/50 rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
          >
            <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-foreground font-medium">Haz clic para seleccionar un archivo</p>
            <p className="text-muted-foreground text-sm mt-1">o arrastra y suelta aquí</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/30 border border-primary/30">
              <File className="w-8 h-8 text-primary" />
              <div className="flex-1">
                <p className="text-foreground font-medium">{selectedFile.name}</p>
                <p className="text-muted-foreground text-sm">{formatFileSize(selectedFile.size)}</p>
              </div>
              {!isUploading && (
                <Button variant="ghost" size="icon" onClick={() => setSelectedFile(null)}>
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>

            {isUploading && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subiendo...</span>
                  <span className="text-primary font-medium">{Math.round(uploadProgress)}%</span>
                </div>
                <Progress value={uploadProgress} className="h-3" />
              </div>
            )}

            <div className="flex gap-3">
              <Button
                variant="hero"
                className="flex-1"
                onClick={handleUpload}
                disabled={isUploading}
              >
                {isUploading ? (
                  "Subiendo..."
                ) : uploadProgress === 100 ? (
                  <>
                    <Check className="w-4 h-4" />
                    Completado
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Subir Archivo
                  </>
                )}
              </Button>
              {!isUploading && (
                <Button variant="glass" onClick={() => setSelectedFile(null)}>
                  Cancelar
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApkUploader;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ApkUploader from "@/components/ApkUploader";
import SiteConfigEditor from "@/components/SiteConfigEditor";
import { toast } from "sonner";
import {
  Users, 
  Download, 
  Clock, 
  TrendingUp, 
  LogOut, 
  RefreshCw,
  MousePointerClick,
  Eye,
  Settings,
  Package,
  BarChart3,
  Trash2
} from "lucide-react";

interface AnalyticsData {
  id: string;
  session_id: string;
  user_agent: string | null;
  referrer: string | null;
  page_url: string | null;
  clicked_download: boolean | null;
  time_on_site_seconds: number | null;
  entered_at: string;
  left_at: string | null;
}

interface ApkConfig {
  id: string;
  file_name: string;
  file_url: string;
  file_size_bytes: number | null;
  version: string | null;
  uploaded_at: string;
}

interface Stats {
  totalVisitors: number;
  totalDownloadClicks: number;
  averageTimeOnSite: number;
  clickRate: number;
}

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState<AnalyticsData[]>([]);
  const [currentApk, setCurrentApk] = useState<ApkConfig | null>(null);
  const [stats, setStats] = useState<Stats>({
    totalVisitors: 0,
    totalDownloadClicks: 0,
    averageTimeOnSite: 0,
    clickRate: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem("admin_authenticated");
    if (!isAuthenticated) {
      navigate("/admin");
      return;
    }
    fetchData();

    // Subscribe to realtime updates
    const channel = supabase
      .channel('analytics-realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'site_analytics'
        },
        (payload) => {
          console.log('Realtime update:', payload);
          if (payload.eventType === 'INSERT') {
            setAnalytics((prev) => {
              const newData = [payload.new as AnalyticsData, ...prev];
              calculateStats(newData);
              return newData;
            });
          } else if (payload.eventType === 'UPDATE') {
            setAnalytics((prev) => {
              const newData = prev.map((item) =>
                item.id === (payload.new as AnalyticsData).id ? (payload.new as AnalyticsData) : item
              );
              calculateStats(newData);
              return newData;
            });
          } else if (payload.eventType === 'DELETE') {
            setAnalytics((prev) => {
              const newData = prev.filter((item) => item.id !== (payload.old as AnalyticsData).id);
              calculateStats(newData);
              return newData;
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [navigate]);

  const fetchData = async () => {
    setIsLoading(true);
    await Promise.all([fetchAnalytics(), fetchApkConfig()]);
    setIsLoading(false);
  };

  const fetchAnalytics = async () => {
    try {
      const { data, error } = await supabase
        .from("site_analytics")
        .select("*")
        .order("entered_at", { ascending: false });

      if (error) throw error;

      if (data) {
        setAnalytics(data);
        calculateStats(data);
      }
    } catch (err) {
      console.error("Error fetching analytics:", err);
    }
  };

  const fetchApkConfig = async () => {
    try {
      const { data, error } = await supabase
        .from("apk_config")
        .select("*")
        .order("uploaded_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) throw error;
      setCurrentApk(data);
    } catch (err) {
      console.error("Error fetching APK config:", err);
    }
  };

  const calculateStats = (data: AnalyticsData[]) => {
    const totalVisitors = data.length;
    const totalDownloadClicks = data.filter((d) => d.clicked_download).length;
    const totalTime = data.reduce((acc, d) => acc + (d.time_on_site_seconds || 0), 0);
    const averageTimeOnSite = totalVisitors > 0 ? Math.round(totalTime / totalVisitors) : 0;
    const clickRate = totalVisitors > 0 ? Math.round((totalDownloadClicks / totalVisitors) * 100) : 0;

    setStats({
      totalVisitors,
      totalDownloadClicks,
      averageTimeOnSite,
      clickRate,
    });
  };

  const handleLogout = () => {
    sessionStorage.removeItem("admin_authenticated");
    navigate("/admin");
  };

  const handleClearAnalytics = async () => {
    const confirmed = window.confirm(
      "¿Estás seguro de que quieres eliminar todo el historial de visitantes? Esta acción no se puede deshacer."
    );
    
    if (!confirmed) return;
    
    try {
      const { error } = await supabase
        .from("site_analytics")
        .delete()
        .neq("id", "00000000-0000-0000-0000-000000000000"); // Delete all records
      
      if (error) throw error;
      
      setAnalytics([]);
      setStats({
        totalVisitors: 0,
        totalDownloadClicks: 0,
        averageTimeOnSite: 0,
        clickRate: 0,
      });
      toast.success("Historial de visitantes eliminado correctamente");
    } catch (err) {
      console.error("Error clearing analytics:", err);
      toast.error("Error al eliminar el historial");
    }
  };

  const formatTime = (seconds: number | null): string => {
    if (!seconds) return "0s";
    if (seconds < 60) return `${seconds}s`;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getDeviceType = (userAgent: string | null): string => {
    if (!userAgent) return "Desconocido";
    if (/mobile/i.test(userAgent)) return "📱 Móvil";
    if (/tablet/i.test(userAgent)) return "📱 Tablet";
    return "💻 Desktop";
  };

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/30 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="font-display text-xl sm:text-2xl text-foreground">
            PANEL <span className="text-gradient-primary">ADMIN</span>
          </h1>
          <div className="flex items-center gap-2 sm:gap-3">
            <Button variant="glass" size="sm" onClick={fetchData} disabled={isLoading}>
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Actualizar</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Salir</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 sm:py-8">
        <Tabs defaultValue="analytics" className="w-full">
          <TabsList className="w-full flex flex-wrap justify-start gap-1 bg-card/50 border border-border/50 p-1 rounded-xl mb-6">
            <TabsTrigger 
              value="analytics" 
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Analytics</span>
            </TabsTrigger>
            <TabsTrigger 
              value="apk" 
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Package className="w-4 h-4" />
              <span className="hidden sm:inline">App</span>
            </TabsTrigger>
            <TabsTrigger 
              value="config" 
              className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Configuración</span>
            </TabsTrigger>
          </TabsList>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <StatCard
                icon={Users}
                label="Total Visitantes"
                value={stats.totalVisitors.toString()}
                color="primary"
              />
              <StatCard
                icon={MousePointerClick}
                label="Clics Descargar"
                value={stats.totalDownloadClicks.toString()}
                color="secondary"
              />
              <StatCard
                icon={Clock}
                label="Tiempo Promedio"
                value={formatTime(stats.averageTimeOnSite)}
                color="primary"
              />
              <StatCard
                icon={TrendingUp}
                label="Conversión"
                value={`${stats.clickRate}%`}
                color="secondary"
              />
            </div>

            {/* Analytics Table */}
            <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-border/50 flex items-center justify-between">
                <h2 className="font-display text-lg sm:text-xl text-foreground flex items-center gap-2">
                  <Eye className="w-5 h-5 text-primary" />
                  HISTORIAL DE VISITANTES
                </h2>
                {analytics.length > 0 && (
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    onClick={handleClearAnalytics}
                    className="flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Limpiar Todo</span>
                  </Button>
                )}
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/50 bg-muted/30">
                      <th className="text-left p-3 sm:p-4 text-muted-foreground font-medium">Fecha</th>
                      <th className="text-left p-3 sm:p-4 text-muted-foreground font-medium hidden sm:table-cell">Dispositivo</th>
                      <th className="text-left p-3 sm:p-4 text-muted-foreground font-medium">Tiempo</th>
                      <th className="text-left p-3 sm:p-4 text-muted-foreground font-medium">Descarga</th>
                      <th className="text-left p-3 sm:p-4 text-muted-foreground font-medium hidden md:table-cell">Referencia</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-muted-foreground">
                          No hay datos de visitantes aún
                        </td>
                      </tr>
                    ) : (
                      analytics.map((item) => (
                        <tr key={item.id} className="border-b border-border/30 hover:bg-muted/20 transition-colors">
                          <td className="p-3 sm:p-4 text-foreground text-xs sm:text-sm">{formatDate(item.entered_at)}</td>
                          <td className="p-3 sm:p-4 text-foreground hidden sm:table-cell">{getDeviceType(item.user_agent)}</td>
                          <td className="p-3 sm:p-4 text-foreground">{formatTime(item.time_on_site_seconds)}</td>
                          <td className="p-3 sm:p-4">
                            {item.clicked_download ? (
                              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/20 text-primary text-xs sm:text-sm">
                                <Download className="w-3 h-3" /> Sí
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2 py-1 rounded-full bg-muted text-muted-foreground text-xs sm:text-sm">
                                No
                              </span>
                            )}
                          </td>
                          <td className="p-3 sm:p-4 text-muted-foreground text-xs sm:text-sm truncate max-w-[200px] hidden md:table-cell">
                            {item.referrer || "Directo"}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* APK Tab */}
          <TabsContent value="apk">
            <ApkUploader currentApk={currentApk} onUploadComplete={fetchApkConfig} />
          </TabsContent>

          {/* Config Tab */}
          <TabsContent value="config">
            <SiteConfigEditor />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  color: "primary" | "secondary";
}

const StatCard = ({ icon: Icon, label, value, color }: StatCardProps) => (
  <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-4 sm:p-6 hover:border-primary/30 transition-colors">
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${
        color === "primary" ? "bg-gradient-primary" : "bg-gradient-gold"
      }`}>
        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${color === "primary" ? "text-primary-foreground" : "text-secondary-foreground"}`} />
      </div>
      <div>
        <p className="text-muted-foreground text-xs sm:text-sm">{label}</p>
        <p className="font-display text-2xl sm:text-3xl text-foreground">{value}</p>
      </div>
    </div>
  </div>
);

export default AdminDashboard;
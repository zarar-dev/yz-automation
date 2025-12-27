import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lock, Rocket, LayoutDashboard, Users, MessageSquare, Phone, Settings, LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { useQuery } from "@tanstack/react-query";
import aiAvatar from "@assets/generated_images/futuristic_ai_assistant_avatar_icon.png";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

function AdminLayout({ children, activeTab, setActiveTab }: { children: React.ReactNode, activeTab: string, setActiveTab: (t: string) => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "leads", label: "Leads", icon: <Users className="w-4 h-4" /> },
    { id: "calls", label: "Call Logs", icon: <Phone className="w-4 h-4" /> },
    { id: "transcripts", label: "Transcripts", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-card">
      <div className="p-6 border-b border-white/5">
        <a href="/" className="flex items-center gap-2 font-display font-bold text-lg tracking-tight">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Rocket className="w-5 h-5 text-primary-foreground" />
          </div>
          YZ Admin
        </a>
      </div>
      <div className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        {sidebarItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveTab(item.id);
              setIsMobileMenuOpen(false);
            }}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors text-left",
              activeTab === item.id 
                ? "bg-primary/10 text-primary" 
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
            )}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-white/5 mb-4">
          <img src={aiAvatar} alt="Admin" className="w-8 h-8 rounded-full" />
          <div className="text-xs">
            <p className="font-medium text-foreground">Admin User</p>
            <p className="text-muted-foreground">admin@yz.ai</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground mb-2" asChild>
          <a href="/">
            <Rocket className="w-4 h-4 mr-2" /> View Website
          </a>
        </Button>
        <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" onClick={() => window.location.reload()}>
          <LogOut className="w-4 h-4 mr-2" /> Logout
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-card/50 sticky top-0 z-40 backdrop-blur-md">
        <a href="/" className="flex items-center gap-2 font-display font-bold text-lg tracking-tight">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Rocket className="w-5 h-5 text-primary-foreground" />
          </div>
          YZ Admin
        </a>
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-muted-foreground">
              <Menu className="w-6 h-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 bg-card border-r border-white/5">
            <SidebarContent />
          </SheetContent>
        </Sheet>
      </header>

      {/* Desktop Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-card/50 hidden md:flex flex-col sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { data: leads = [] } = useQuery<any[]>({
    queryKey: ["/api/leads"],
    refetchInterval: 30000,
  });

  const { data: transcripts = [], isLoading, error: queryError } = useQuery<any[]>({
    queryKey: ["/api/retell/calls"],
    refetchInterval: 30000,
  });

  const dashboardStats = useMemo(() => {
    if (!transcripts || transcripts.length === 0) {
      return {
        totalCalls: 0,
        successfulCalls: 0,
        avgDuration: "0m 0s",
        uniqueNumbers: 0,
      };
    }
    const totalCalls = transcripts.length;
    const successfulCalls = transcripts.filter((c: any) => c.call_analysis?.call_successful).length;
    const totalDurationSec = transcripts.reduce((acc: number, c: any) => acc + (c.call_cost?.total_duration_seconds || 0), 0);
    const avgDurationSec = totalCalls > 0 ? Math.round(totalDurationSec / totalCalls) : 0;
    const avgMin = Math.floor(avgDurationSec / 60);
    const avgSec = avgDurationSec % 60;
    const uniqueNumbers = new Set(transcripts.map((c: any) => c.from_number || c.to_number)).size;
    return {
      totalCalls,
      successfulCalls,
      avgDuration: `${avgMin}m ${avgSec}s`,
      uniqueNumbers,
    };
  }, [transcripts]);

  const chartData = useMemo(() => {
    if (!transcripts || transcripts.length === 0) return [];
    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const callsByDay: Record<string, number> = {};
    dayNames.forEach(d => callsByDay[d] = 0);
    transcripts.forEach((call: any) => {
      if (call.start_timestamp) {
        const day = dayNames[new Date(call.start_timestamp).getDay()];
        callsByDay[day]++;
      }
    });
    return dayNames.map(name => ({ name, calls: callsByDay[name] }));
  }, [transcripts]);

  const recentActivity = useMemo(() => {
    if (!transcripts || transcripts.length === 0) return [];
    const sorted = [...transcripts].sort((a: any, b: any) => {
      const aTime = a.start_timestamp ? new Date(a.start_timestamp).getTime() : 0;
      const bTime = b.start_timestamp ? new Date(b.start_timestamp).getTime() : 0;
      return bTime - aTime;
    });
    return sorted.slice(0, 5).map((call: any) => {
      const timeAgo = call.start_timestamp ? getTimeAgo(new Date(call.start_timestamp)) : "Unknown";
      const action = call.call_analysis?.call_successful ? "completed call" : "call ended";
      const phone = call.from_number?.slice(-4) || "Unknown";
      return { user: `Caller ...${phone}`, action, time: timeAgo };
    });
  }, [transcripts]);

  function getTimeAgo(date: Date) {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  }

  const handleLogin = () => {
    if (email === "admin@yz.ai" && password === "admin123") {
      setIsAuthenticated(true);
    } else {
      setError("Invalid credentials. Try admin@yz.ai / admin123");
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold mb-2">Dashboard Overview</h1>
              <p className="text-sm md:text-base text-muted-foreground">Welcome back, here's what's happening today.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {[
                { label: "Total Leads", value: leads.length.toString() },
                { label: "Calls Handled", value: dashboardStats.totalCalls.toString() },
                { label: "Successful Calls", value: dashboardStats.successfulCalls.toString() },
                { label: "Avg. Duration", value: dashboardStats.avgDuration },
              ].map((stat, i) => (
                <Card key={i} className="bg-card border-white/10">
                  <CardContent className="p-4 md:p-6">
                    <p className="text-[10px] md:text-sm text-muted-foreground font-medium mb-1 truncate">{stat.label}</p>
                    <div className="flex items-end justify-between">
                      <h3 className="text-xl md:text-3xl font-bold font-display">{stat.value}</h3>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              <Card className="lg:col-span-2 bg-card border-white/10">
                <CardHeader className="p-4 md:p-6">
                  <CardTitle className="text-lg md:text-xl">Lead Generation & Call Volume</CardTitle>
                </CardHeader>
                <CardContent className="h-[250px] md:h-[300px] p-2 md:p-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'rgba(255,255,255,0.1)', fontSize: '12px' }} />
                      <Area type="monotone" dataKey="calls" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorLeads)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card className="bg-card border-white/10">
                <CardHeader className="p-4 md:p-6">
                  <CardTitle className="text-lg md:text-xl">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent className="p-4 md:p-6">
                  <div className="space-y-4">
                    {recentActivity.length === 0 ? (
                      <p className="text-sm text-muted-foreground">No recent activity</p>
                    ) : recentActivity.map((item, i) => (
                      <div key={i} className="flex items-center gap-3 border-b border-white/5 last:border-0 pb-3 last:pb-0">
                        <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                        <div className="text-sm">
                          <p className="font-medium">{item.user} <span className="text-muted-foreground font-normal">{item.action}</span></p>
                          <p className="text-xs text-muted-foreground">{item.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      case "leads":
        return (
          <Card className="bg-card border-white/10">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-xl md:text-2xl">Manage Leads</CardTitle>
              <CardDescription className="text-sm">View and qualify your incoming business opportunities.</CardDescription>
            </CardHeader>
            <CardContent className="p-2 md:p-6">
              <div className="space-y-3">
                {leads.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Users className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No leads found yet.</p>
                  </div>
                ) : (
                  leads.map((lead: any) => (
                    <div key={lead.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5 gap-4">
                      <div className="min-w-0">
                        <p className="font-bold truncate">{lead.name}</p>
                        <p className="text-sm text-muted-foreground truncate">{lead.email}</p>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <span className={cn(
                          "text-xs px-2 py-1 rounded whitespace-nowrap",
                          lead.status === "Qualified" ? "bg-green-500/10 text-green-500" : 
                          lead.status === "Booked" ? "bg-blue-500/10 text-blue-500" : "bg-yellow-500/10 text-yellow-500"
                        )}>
                          {lead.status}
                        </span>
                        <Button variant="outline" size="sm" className="h-8">View</Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        );
      case "calls":
        return (
          <Card className="bg-card border-white/10">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-xl md:text-2xl">Call Logs</CardTitle>
              <CardDescription className="text-sm">Complete history of AI agent interactions.</CardDescription>
            </CardHeader>
            <CardContent className="p-2 md:p-6">
              <div className="space-y-3">
                {isLoading ? (
                  <div className="text-center py-12">
                    <p className="animate-pulse text-muted-foreground">Loading calls...</p>
                  </div>
                ) : queryError ? (
                  <div className="text-center py-12 text-destructive">
                    <p>Error loading calls: {(queryError as any).message}</p>
                  </div>
                ) : transcripts.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Phone className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No call logs found in your Retell account.</p>
                  </div>
                ) : (
                  transcripts.map((call: any) => (
                    <div key={call.call_id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5 gap-4">
                      <div>
                        <p className="font-bold">Call #{call.call_id?.slice(-6)}</p>
                        <p className="text-xs text-muted-foreground">{new Date(call.start_timestamp).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        <span className="text-xs text-muted-foreground">{call.call_cost?.total_duration_seconds ? Math.round(call.call_cost.total_duration_seconds / 60) : 0} min</span>
                        {call.recording_url && (
                          <a href={call.recording_url} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="sm" className="h-8">Listen</Button>
                          </a>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        );
      case "transcripts":
        return (
          <Card className="bg-card border-white/10">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-xl md:text-2xl">Transcripts</CardTitle>
              <CardDescription className="text-sm">Full AI conversation history and sentiment analysis.</CardDescription>
            </CardHeader>
            <CardContent className="p-2 md:p-6">
              <div className="space-y-4">
                {isLoading ? (
                  <div className="text-center py-12">
                    <p className="animate-pulse text-muted-foreground">Loading transcripts...</p>
                  </div>
                ) : queryError ? (
                  <div className="text-center py-12 text-destructive">
                    <p>Error loading transcripts: {(queryError as any).message}</p>
                  </div>
                ) : transcripts.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No transcripts available in your Retell account.</p>
                  </div>
                ) : (
                  transcripts.map((call: any) => (
                    <div key={call.call_id} className="p-4 rounded-lg bg-white/5 border border-white/5">
                      <div className="flex justify-between items-start mb-3 gap-2">
                        <div className="min-w-0">
                          <p className="font-bold">Call #{call.call_id?.slice(-6)}</p>
                          <p className="text-[10px] md:text-xs text-muted-foreground">{new Date(call.start_timestamp).toLocaleString()}</p>
                        </div>
                        <span className={cn(
                          "text-[10px] px-2 py-1 rounded whitespace-nowrap",
                          call.call_analysis?.user_sentiment === "Positive" ? "bg-green-500/10 text-green-500" :
                          call.call_analysis?.user_sentiment === "Negative" ? "bg-red-500/10 text-red-500" : "bg-primary/20 text-primary"
                        )}>
                          {call.call_analysis?.user_sentiment || 'Neutral'}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-3 sm:line-clamp-none">{call.call_analysis?.call_summary || 'No summary available'}</p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] md:text-xs text-muted-foreground">
                        <span>Duration: {call.call_cost?.total_duration_seconds ? Math.round(call.call_cost.total_duration_seconds / 60) : 0} min</span>
                        <span>Direction: {call.direction || 'N/A'}</span>
                        {call.call_analysis?.call_successful !== undefined && (
                          <span className={call.call_analysis.call_successful ? "text-green-500" : "text-yellow-500"}>
                            {call.call_analysis.call_successful ? "Successful" : "Incomplete"}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        );
      case "settings":
        return (
          <Card className="bg-card border-white/10">
            <CardHeader className="p-4 md:p-6">
              <CardTitle className="text-xl md:text-2xl">Account Settings</CardTitle>
              <CardDescription className="text-sm">Configure your agency preferences and AI personality.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 p-4 md:p-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Agency Name</label>
                <Input defaultValue="YZ Automation" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">AI Persona</label>
                <Input defaultValue="Professional Assistant" className="bg-white/5 border-white/10" />
              </div>
              <Button className="w-full sm:w-auto">Save Changes</Button>
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-white/10">
          <CardHeader className="text-center">
            <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mx-auto mb-4 text-primary">
              <Lock className="w-6 h-6" />
            </div>
            <CardTitle className="font-display text-2xl">Admin Login</CardTitle>
            <CardDescription>Enter your credentials to access the dashboard</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Email</label>
              <Input 
                type="email" 
                placeholder="admin@yz.ai" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-muted-foreground">Password</label>
              <Input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error && <p className="text-xs text-destructive text-center">{error}</p>}
            <Button className="w-full font-display" onClick={handleLogin}>
              Login
            </Button>
            <p className="text-[10px] text-center text-muted-foreground opacity-50">
              Hint: admin@yz.ai / admin123
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <AdminLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </AdminLayout>
  );
}

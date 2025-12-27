import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lock, Rocket, LayoutDashboard, Users, MessageSquare, Phone, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import aiAvatar from "@assets/generated_images/futuristic_ai_assistant_avatar_icon.png";

const chartData = [
  { name: "Mon", leads: 40, calls: 24 },
  { name: "Tue", leads: 30, calls: 13 },
  { name: "Wed", leads: 20, calls: 58 },
  { name: "Thu", leads: 27, calls: 39 },
  { name: "Fri", leads: 18, calls: 48 },
  { name: "Sat", leads: 23, calls: 38 },
  { name: "Sun", leads: 34, calls: 43 },
];

function AdminLayout({ children, activeTab, setActiveTab }: { children: React.ReactNode, activeTab: string, setActiveTab: (t: string) => void }) {
  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "leads", label: "Leads", icon: <Users className="w-4 h-4" /> },
    { id: "calls", label: "Call Logs", icon: <Phone className="w-4 h-4" /> },
    { id: "transcripts", label: "Transcripts", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      <aside className="w-64 border-r border-white/5 bg-card/50 hidden md:flex flex-col">
        <div className="p-6 border-b border-white/5">
          <Link href="/">
            <a className="flex items-center gap-2 font-display font-bold text-lg tracking-tight">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Rocket className="w-5 h-5 text-primary-foreground" />
              </div>
              YZ Admin
            </a>
          </Link>
        </div>
        <div className="flex-1 py-6 px-4 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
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
          <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" onClick={() => window.location.reload()}>
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-y-auto">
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
  });

  const { data: transcripts = [], isLoading, error: queryError } = useQuery<any[]>({
    queryKey: ["/api/retell/calls"],
  });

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
              <h1 className="text-3xl font-display font-bold mb-2">Dashboard Overview</h1>
              <p className="text-muted-foreground">Welcome back, here's what's happening today.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[
                { label: "Total Leads", value: "1,284", change: "+12%", trend: "up" },
                { label: "Calls Handled", value: "843", change: "+5%", trend: "up" },
                { label: "Booked Appts", value: "126", change: "+24%", trend: "up" },
                { label: "Avg. Duration", value: "4m 12s", change: "-2%", trend: "down" },
              ].map((stat, i) => (
                <Card key={i} className="bg-card border-white/10">
                  <CardContent className="p-6">
                    <p className="text-sm text-muted-foreground font-medium mb-1">{stat.label}</p>
                    <div className="flex items-end justify-between">
                      <h3 className="text-3xl font-bold font-display">{stat.value}</h3>
                      <span className={cn("text-xs font-bold px-2 py-1 rounded bg-white/5", stat.trend === "up" ? "text-green-400" : "text-red-400")}>
                        {stat.change}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="md:col-span-2 bg-card border-white/10">
                <CardHeader>
                  <CardTitle>Lead Generation & Call Volume</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'rgba(255,255,255,0.1)' }} />
                      <Area type="monotone" dataKey="leads" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorLeads)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
              <Card className="bg-card border-white/10">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { user: "New Lead", action: "filled form", time: "2 min ago" },
                      { user: "AI Agent", action: "booked call", time: "15 min ago" },
                      { user: "System", action: "synced CRM", time: "1 hr ago" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 border-b border-white/5 last:border-0 pb-3 last:pb-0">
                        <div className="w-2 h-2 rounded-full bg-primary" />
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
            <CardHeader>
              <CardTitle>Manage Leads</CardTitle>
              <CardDescription>View and qualify your incoming business opportunities.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leads.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Users className="w-12 h-12 mx-auto mb-4 opacity-20" />
                    <p>No leads found yet.</p>
                  </div>
                ) : (
                  leads.map((lead: any) => (
                    <div key={lead.id} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5">
                      <div>
                        <p className="font-bold">{lead.name}</p>
                        <p className="text-sm text-muted-foreground">{lead.email}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={cn(
                          "text-xs px-2 py-1 rounded",
                          lead.status === "Qualified" ? "bg-green-500/10 text-green-500" : 
                          lead.status === "Booked" ? "bg-blue-500/10 text-blue-500" : "bg-yellow-500/10 text-yellow-500"
                        )}>
                          {lead.status}
                        </span>
                        <Button variant="outline" size="sm">View</Button>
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
            <CardHeader>
              <CardTitle>Call Logs</CardTitle>
              <CardDescription>Complete history of AI agent interactions.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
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
                    <div key={call.call_id} className="flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5">
                      <div>
                        <p className="font-bold">Call #{call.call_id?.slice(-6)}</p>
                        <p className="text-sm text-muted-foreground">{new Date(call.start_timestamp).toLocaleString()}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs text-muted-foreground">{call.call_cost?.total_duration_seconds ? Math.round(call.call_cost.total_duration_seconds / 60) : 0} min</span>
                        {call.recording_url && (
                          <a href={call.recording_url} target="_blank" rel="noopener noreferrer">
                            <Button variant="outline" size="sm">Listen</Button>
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
            <CardHeader>
              <CardTitle>Transcripts</CardTitle>
              <CardDescription>Full AI conversation history and sentiment analysis.</CardDescription>
            </CardHeader>
            <CardContent>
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
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <p className="font-bold">Call #{call.call_id?.slice(-6)}</p>
                          <p className="text-xs text-muted-foreground">{new Date(call.start_timestamp).toLocaleString()}</p>
                        </div>
                        <span className={cn(
                          "text-xs px-2 py-1 rounded",
                          call.call_analysis?.user_sentiment === "Positive" ? "bg-green-500/10 text-green-500" :
                          call.call_analysis?.user_sentiment === "Negative" ? "bg-red-500/10 text-red-500" : "bg-primary/20 text-primary"
                        )}>
                          {call.call_analysis?.user_sentiment || 'Neutral'}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{call.call_analysis?.call_summary || 'No summary available'}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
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
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>Configure your agency preferences and AI personality.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium">Agency Name</label>
                <Input defaultValue="YZ Automation" className="bg-white/5 border-white/10" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">AI Persona</label>
                <Input defaultValue="Professional Assistant" className="bg-white/5 border-white/10" />
              </div>
              <Button>Save Changes</Button>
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

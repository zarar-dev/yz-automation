import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lock, Rocket, LayoutDashboard, Users, MessageSquare, Phone, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import aiAvatar from "@assets/generated_images/futuristic_ai_assistant_avatar_icon.png";

// Mock Data for Charts
const data = [
  { name: "Mon", leads: 40, calls: 24 },
  { name: "Tue", leads: 30, calls: 13 },
  { name: "Wed", leads: 20, calls: 58 },
  { name: "Thu", leads: 27, calls: 39 },
  { name: "Fri", leads: 18, calls: 48 },
  { name: "Sat", leads: 23, calls: 38 },
  { name: "Sun", leads: 34, calls: 43 },
];

function AdminLayout({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTab] = useState("dashboard");

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "leads", label: "Leads", icon: <Users className="w-4 h-4" /> },
    { id: "calls", label: "Call Logs", icon: <Phone className="w-4 h-4" /> },
    { id: "transcripts", label: "Transcripts", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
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
                "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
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
          <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground">
            <LogOut className="w-4 h-4 mr-2" /> Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (email === "admin@yz.ai" && password === "admin123") {
      setIsAuthenticated(true);
    } else {
      setError("Invalid credentials. Try admin@yz.ai / admin123");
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
    <AdminLayout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Dashboard Overview</h1>
          <p className="text-muted-foreground">Welcome back, here's what's happening today.</p>
        </div>

        {/* Stats Grid */}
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

        {/* Charts Section */}
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="md:col-span-2 bg-card border-white/10">
            <CardHeader>
              <CardTitle>Lead Generation & Call Volume</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'rgba(255,255,255,0.1)' }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Area type="monotone" dataKey="leads" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorLeads)" strokeWidth={2} />
                  <Area type="monotone" dataKey="calls" stroke="hsl(var(--muted-foreground))" fillOpacity={1} fill="url(#colorCalls)" strokeWidth={2} />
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
                  { user: "Admin", action: "updated script", time: "3 hrs ago" },
                  { user: "AI Agent", action: "sent SMS", time: "5 hrs ago" },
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
    </AdminLayout>
  );
}

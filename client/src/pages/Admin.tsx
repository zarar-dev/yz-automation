import { useState, useMemo, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Lock, Rocket, LayoutDashboard, Users, MessageSquare, Phone, Settings, LogOut, Menu, X, BarChart3, CreditCard, Eye, Globe, Send, DollarSign, FileText, Plus, Loader2, Image, Trash2, Edit, Video, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, BarChart, Bar } from "recharts";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import aiAvatar from "@assets/generated_images/futuristic_ai_assistant_avatar_icon.png";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function AdminLayout({ children, activeTab, setActiveTab }: { children: React.ReactNode, activeTab: string, setActiveTab: (t: string) => void }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "analytics", label: "Live Analytics", icon: <Eye className="w-4 h-4" /> },
    { id: "invoicing", label: "Invoicing", icon: <CreditCard className="w-4 h-4" /> },
    { id: "portfolio", label: "Portfolio", icon: <Image className="w-4 h-4" /> },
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
            <VisuallyHidden>
              <SheetTitle>Admin Navigation</SheetTitle>
            </VisuallyHidden>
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

interface VisitorStats {
  liveVisitors: number;
  totalPageViews: number;
  pageViewsLastHour: number;
  pageViewsToday: number;
  pageBreakdown: [string, number][];
  visitors: { id: string; page: string; country: string; city: string; connectedAt: string; lastActivity: string }[];
}

interface Invoice {
  id: string;
  customerEmail: string;
  customerName: string;
  amount: number;
  status: string;
  dueDate: string | null;
  createdAt: string;
  hostedUrl: string;
  pdfUrl: string;
}

function useVisitorStats() {
  const [stats, setStats] = useState<VisitorStats | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws/visitors?admin=true`;
    
    const connect = () => {
      wsRef.current = new WebSocket(wsUrl);
      
      wsRef.current.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          if (message.type === 'stats') {
            setStats(message.data);
          }
        } catch (e) {
          console.error('WebSocket message error:', e);
        }
      };

      wsRef.current.onclose = () => {
        setTimeout(connect, 3000);
      };
    };

    connect();

    return () => {
      wsRef.current?.close();
    };
  }, []);

  return stats;
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const [invoiceForm, setInvoiceForm] = useState({
    customerEmail: '',
    customerName: '',
    items: [{ description: '', amount: '' }],
    dueDate: '',
    memo: '',
  });
  const [showInvoiceForm, setShowInvoiceForm] = useState(false);
  
  const [showPortfolioForm, setShowPortfolioForm] = useState(false);
  const [portfolioForm, setPortfolioForm] = useState({
    clientName: 'YZ Automation',
    title: '',
    description: '',
    type: 'web' as 'web' | 'video',
    url: '',
    videoUrl: '',
    imageUrl: '',
    tags: '',
  });
  const [editingPortfolioId, setEditingPortfolioId] = useState<number | null>(null);

  const queryClient = useQueryClient();
  const visitorStats = useVisitorStats();

  const { data: leads = [] } = useQuery<any[]>({
    queryKey: ["/api/leads"],
    refetchInterval: 30000,
  });

  const { data: transcripts = [], isLoading, error: queryError } = useQuery<any[]>({
    queryKey: ["/api/retell/calls"],
    refetchInterval: 30000,
  });

  const { data: invoices = [], isLoading: invoicesLoading } = useQuery<Invoice[]>({
    queryKey: ["/api/stripe/invoices"],
    refetchInterval: 60000,
  });

  interface PortfolioItem {
    id: number;
    clientName: string;
    title: string;
    description: string;
    type: string;
    url: string | null;
    videoUrl: string | null;
    imageUrl: string | null;
    tags: string[] | null;
    createdAt: string;
  }

  const { data: portfolioItems = [], isLoading: portfolioLoading } = useQuery<PortfolioItem[]>({
    queryKey: ["/api/portfolio"],
  });

  const createPortfolioMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json()).message);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      setShowPortfolioForm(false);
      setPortfolioForm({ clientName: 'YZ Automation', title: '', description: '', type: 'web', url: '', videoUrl: '', imageUrl: '', tags: '' });
      setEditingPortfolioId(null);
    },
  });

  const updatePortfolioMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      const res = await fetch(`/api/portfolio/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json()).message);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
      setShowPortfolioForm(false);
      setPortfolioForm({ clientName: 'YZ Automation', title: '', description: '', type: 'web', url: '', videoUrl: '', imageUrl: '', tags: '' });
      setEditingPortfolioId(null);
    },
  });

  const deletePortfolioMutation = useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/portfolio/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error((await res.json()).message);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/portfolio"] });
    },
  });

  const createInvoiceMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/stripe/create-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error((await res.json()).message);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/stripe/invoices"] });
      setShowInvoiceForm(false);
      setInvoiceForm({ customerEmail: '', customerName: '', items: [{ description: '', amount: '' }], dueDate: '', memo: '' });
    },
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
      case "analytics":
        return (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-display font-bold mb-2">Live Website Analytics</h1>
              <p className="text-sm md:text-base text-muted-foreground">Real-time visitor tracking and engagement metrics.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
              {[
                { label: "Live Visitors", value: visitorStats?.liveVisitors?.toString() || "0", icon: <Eye className="w-5 h-5 text-green-500" />, color: "text-green-500" },
                { label: "Views (1 Hour)", value: visitorStats?.pageViewsLastHour?.toString() || "0", icon: <BarChart3 className="w-5 h-5 text-cyan-500" /> },
                { label: "Views Today", value: visitorStats?.pageViewsToday?.toString() || "0", icon: <Globe className="w-5 h-5 text-magenta-500" /> },
                { label: "Total Views", value: visitorStats?.totalPageViews?.toString() || "0", icon: <FileText className="w-5 h-5 text-primary" /> },
              ].map((stat, i) => (
                <Card key={i} className="bg-card border-white/10">
                  <CardContent className="p-4 md:p-6">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-[10px] md:text-sm text-muted-foreground font-medium truncate">{stat.label}</p>
                      {stat.icon}
                    </div>
                    <h3 className={cn("text-xl md:text-3xl font-bold font-display", stat.color)}>{stat.value}</h3>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <Card className="bg-card border-white/10">
                <CardHeader className="p-4 md:p-6">
                  <CardTitle className="text-lg md:text-xl flex items-center gap-2">
                    <Eye className="w-5 h-5 text-green-500" />
                    Live Visitors
                    <span className="ml-2 w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 md:p-6">
                  <div className="space-y-3 max-h-[300px] overflow-y-auto">
                    {!visitorStats?.visitors?.length ? (
                      <p className="text-sm text-muted-foreground text-center py-8">No visitors currently online</p>
                    ) : (
                      visitorStats.visitors.map((visitor) => (
                        <div key={visitor.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                          <div>
                            <p className="font-medium text-sm">{visitor.page}</p>
                            <p className="text-xs text-muted-foreground">{visitor.country}, {visitor.city}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full" />
                            <span className="text-xs text-muted-foreground">Active</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-card border-white/10">
                <CardHeader className="p-4 md:p-6">
                  <CardTitle className="text-lg md:text-xl">Top Pages (24h)</CardTitle>
                </CardHeader>
                <CardContent className="h-[300px] p-2 md:p-6">
                  {visitorStats?.pageBreakdown?.length ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={visitorStats.pageBreakdown.map(([page, views]) => ({ page: page.length > 15 ? page.slice(0, 15) + '...' : page, views }))} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis type="number" stroke="rgba(255,255,255,0.3)" fontSize={10} />
                        <YAxis type="category" dataKey="page" stroke="rgba(255,255,255,0.3)" fontSize={10} width={80} />
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'rgba(255,255,255,0.1)', fontSize: '12px' }} />
                        <Bar dataKey="views" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-muted-foreground">
                      <p className="text-sm">No page view data yet</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        );
      case "invoicing":
        const handleSubmitInvoice = () => {
          const validItems = invoiceForm.items.filter(i => i.description && i.amount);
          if (!invoiceForm.customerEmail || validItems.length === 0) return;
          
          createInvoiceMutation.mutate({
            customerEmail: invoiceForm.customerEmail,
            customerName: invoiceForm.customerName,
            items: validItems.map(i => ({ description: i.description, amount: parseFloat(i.amount) })),
            dueDate: invoiceForm.dueDate || undefined,
            memo: invoiceForm.memo || undefined,
          });
        };

        const addInvoiceItem = () => {
          setInvoiceForm(f => ({ ...f, items: [...f.items, { description: '', amount: '' }] }));
        };

        const updateInvoiceItem = (index: number, field: 'description' | 'amount', value: string) => {
          setInvoiceForm(f => ({
            ...f,
            items: f.items.map((item, i) => i === index ? { ...item, [field]: value } : item),
          }));
        };

        return (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-display font-bold mb-2">Invoicing</h1>
                <p className="text-sm md:text-base text-muted-foreground">Create and manage client invoices via Stripe.</p>
              </div>
              <Button onClick={() => setShowInvoiceForm(!showInvoiceForm)} className="gap-2">
                <Plus className="w-4 h-4" />
                New Invoice
              </Button>
            </div>

            {showInvoiceForm && (
              <Card className="bg-card border-white/10">
                <CardHeader className="p-4 md:p-6">
                  <CardTitle className="text-lg">Create Invoice</CardTitle>
                </CardHeader>
                <CardContent className="p-4 md:p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Customer Email *</Label>
                      <Input
                        type="email"
                        placeholder="client@example.com"
                        value={invoiceForm.customerEmail}
                        onChange={(e) => setInvoiceForm(f => ({ ...f, customerEmail: e.target.value }))}
                        className="bg-white/5 border-white/10"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Customer Name</Label>
                      <Input
                        placeholder="John Doe"
                        value={invoiceForm.customerName}
                        onChange={(e) => setInvoiceForm(f => ({ ...f, customerName: e.target.value }))}
                        className="bg-white/5 border-white/10"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <Label>Line Items *</Label>
                    {invoiceForm.items.map((item, i) => (
                      <div key={i} className="flex gap-3">
                        <Input
                          placeholder="Description"
                          value={item.description}
                          onChange={(e) => updateInvoiceItem(i, 'description', e.target.value)}
                          className="flex-1 bg-white/5 border-white/10"
                        />
                        <Input
                          type="number"
                          placeholder="Amount"
                          value={item.amount}
                          onChange={(e) => updateInvoiceItem(i, 'amount', e.target.value)}
                          className="w-28 bg-white/5 border-white/10"
                        />
                      </div>
                    ))}
                    <Button variant="outline" size="sm" onClick={addInvoiceItem} className="gap-1">
                      <Plus className="w-3 h-3" /> Add Item
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Due Date</Label>
                      <Input
                        type="date"
                        value={invoiceForm.dueDate}
                        onChange={(e) => setInvoiceForm(f => ({ ...f, dueDate: e.target.value }))}
                        className="bg-white/5 border-white/10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Memo</Label>
                    <Textarea
                      placeholder="Additional notes..."
                      value={invoiceForm.memo}
                      onChange={(e) => setInvoiceForm(f => ({ ...f, memo: e.target.value }))}
                      className="bg-white/5 border-white/10"
                    />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <Button onClick={handleSubmitInvoice} disabled={createInvoiceMutation.isPending} className="gap-2">
                      {createInvoiceMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      Send Invoice
                    </Button>
                    <Button variant="outline" onClick={() => setShowInvoiceForm(false)}>Cancel</Button>
                  </div>
                  {createInvoiceMutation.isError && (
                    <p className="text-sm text-destructive">{(createInvoiceMutation.error as Error).message}</p>
                  )}
                </CardContent>
              </Card>
            )}

            <Card className="bg-card border-white/10">
              <CardHeader className="p-4 md:p-6">
                <CardTitle className="text-xl md:text-2xl">Recent Invoices</CardTitle>
                <CardDescription className="text-sm">View and manage sent invoices.</CardDescription>
              </CardHeader>
              <CardContent className="p-2 md:p-6">
                <div className="space-y-3">
                  {invoicesLoading ? (
                    <div className="text-center py-12">
                      <Loader2 className="w-8 h-8 mx-auto mb-4 animate-spin text-muted-foreground" />
                      <p className="text-muted-foreground">Loading invoices...</p>
                    </div>
                  ) : invoices.length === 0 ? (
                    <div className="text-center py-12 text-muted-foreground">
                      <CreditCard className="w-12 h-12 mx-auto mb-4 opacity-20" />
                      <p>No invoices sent yet.</p>
                    </div>
                  ) : (
                    invoices.map((invoice) => (
                      <div key={invoice.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-white/5 border border-white/5 gap-4">
                        <div className="min-w-0">
                          <p className="font-bold truncate">{invoice.customerName || invoice.customerEmail}</p>
                          <p className="text-sm text-muted-foreground truncate">{invoice.customerEmail}</p>
                          <p className="text-xs text-muted-foreground mt-1">{new Date(invoice.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className="flex items-center justify-between sm:justify-end gap-4">
                          <div className="text-right">
                            <p className="font-bold text-lg">${invoice.amount.toFixed(2)}</p>
                            <span className={cn(
                              "text-xs px-2 py-1 rounded whitespace-nowrap",
                              invoice.status === "paid" ? "bg-green-500/10 text-green-500" : 
                              invoice.status === "open" ? "bg-cyan-500/10 text-cyan-500" : "bg-yellow-500/10 text-yellow-500"
                            )}>
                              {invoice.status}
                            </span>
                          </div>
                          {invoice.hostedUrl && (
                            <a href={invoice.hostedUrl} target="_blank" rel="noopener noreferrer">
                              <Button variant="outline" size="sm" className="h-8">View</Button>
                            </a>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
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
      case "portfolio":
        const handlePortfolioSubmit = () => {
          const data = {
            clientName: portfolioForm.clientName,
            title: portfolioForm.title,
            description: portfolioForm.description,
            type: portfolioForm.type,
            url: portfolioForm.type === 'web' ? portfolioForm.url : null,
            videoUrl: portfolioForm.type === 'video' ? portfolioForm.videoUrl : null,
            imageUrl: portfolioForm.imageUrl || null,
            tags: portfolioForm.tags ? portfolioForm.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
          };
          if (editingPortfolioId) {
            updatePortfolioMutation.mutate({ id: editingPortfolioId, data });
          } else {
            createPortfolioMutation.mutate(data);
          }
        };
        
        const handleEditPortfolio = (item: PortfolioItem) => {
          setPortfolioForm({
            clientName: item.clientName || 'YZ Automation',
            title: item.title,
            description: item.description,
            type: item.type as 'web' | 'video',
            url: item.url || '',
            videoUrl: item.videoUrl || '',
            imageUrl: item.imageUrl || '',
            tags: item.tags?.join(', ') || '',
          });
          setEditingPortfolioId(item.id);
          setShowPortfolioForm(true);
        };

        return (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-display font-bold mb-2">Portfolio Management</h1>
                <p className="text-sm text-muted-foreground">Add and manage your portfolio items. These will display on the website.</p>
              </div>
              <Button onClick={() => { setShowPortfolioForm(true); setEditingPortfolioId(null); setPortfolioForm({ clientName: 'YZ Automation', title: '', description: '', type: 'web', url: '', videoUrl: '', imageUrl: '', tags: '' }); }}>
                <Plus className="w-4 h-4 mr-2" /> Add Project
              </Button>
            </div>

            {showPortfolioForm && (
              <Card className="bg-card border-primary/20">
                <CardHeader className="p-4 md:p-6">
                  <CardTitle>{editingPortfolioId ? 'Edit Project' : 'Add New Project'}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 p-4 md:p-6">
                  <div className="space-y-2">
                    <Label>Client / Owner Name</Label>
                    <Input
                      value={portfolioForm.clientName}
                      onChange={e => setPortfolioForm({ ...portfolioForm, clientName: e.target.value })}
                      placeholder="e.g. YZ Automation, Client Name, etc."
                      className="bg-white/5 border-white/10"
                    />
                    <p className="text-xs text-muted-foreground">Whose portfolio is this? (e.g. your company or a client)</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input
                        value={portfolioForm.title}
                        onChange={e => setPortfolioForm({ ...portfolioForm, title: e.target.value })}
                        placeholder="Project title"
                        className="bg-white/5 border-white/10"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant={portfolioForm.type === 'web' ? 'default' : 'outline'}
                          onClick={() => setPortfolioForm({ ...portfolioForm, type: 'web' })}
                          className="flex-1"
                        >
                          <Globe className="w-4 h-4 mr-2" /> Website
                        </Button>
                        <Button
                          type="button"
                          variant={portfolioForm.type === 'video' ? 'default' : 'outline'}
                          onClick={() => setPortfolioForm({ ...portfolioForm, type: 'video' })}
                          className="flex-1"
                        >
                          <Video className="w-4 h-4 mr-2" /> Video
                        </Button>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      value={portfolioForm.description}
                      onChange={e => setPortfolioForm({ ...portfolioForm, description: e.target.value })}
                      placeholder="Brief description of the project"
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                  {portfolioForm.type === 'web' ? (
                    <div className="space-y-2">
                      <Label>Website URL</Label>
                      <Input
                        value={portfolioForm.url}
                        onChange={e => setPortfolioForm({ ...portfolioForm, url: e.target.value })}
                        placeholder="https://example.com"
                        className="bg-white/5 border-white/10"
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Label>Video URL</Label>
                      <Input
                        value={portfolioForm.videoUrl}
                        onChange={e => setPortfolioForm({ ...portfolioForm, videoUrl: e.target.value })}
                        placeholder="https://... (video file URL)"
                        className="bg-white/5 border-white/10"
                      />
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label>Image URL (optional)</Label>
                    <Input
                      value={portfolioForm.imageUrl}
                      onChange={e => setPortfolioForm({ ...portfolioForm, imageUrl: e.target.value })}
                      placeholder="https://... (thumbnail image)"
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Tags (comma separated)</Label>
                    <Input
                      value={portfolioForm.tags}
                      onChange={e => setPortfolioForm({ ...portfolioForm, tags: e.target.value })}
                      placeholder="React, Tailwind, AI"
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handlePortfolioSubmit} disabled={createPortfolioMutation.isPending || updatePortfolioMutation.isPending}>
                      {(createPortfolioMutation.isPending || updatePortfolioMutation.isPending) && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                      {editingPortfolioId ? 'Update Project' : 'Add Project'}
                    </Button>
                    <Button variant="outline" onClick={() => { setShowPortfolioForm(false); setEditingPortfolioId(null); }}>Cancel</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Static items currently on website */}
            <Card className="bg-card border-lime-500/20 mb-6">
              <CardHeader className="p-4 md:p-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-lime-500 animate-pulse" />
                  <CardTitle className="text-lg">Currently on Website (Hardcoded)</CardTitle>
                </div>
                <p className="text-xs text-muted-foreground mt-1">These are static items built into the site. Contact developer to modify.</p>
              </CardHeader>
              <CardContent className="p-4 md:p-6 space-y-3">
                <div className="flex items-center gap-4 p-3 rounded-lg bg-lime-500/5 border border-lime-500/10">
                  <Globe className="w-8 h-8 text-lime-400" />
                  <div className="flex-1">
                    <p className="font-bold text-sm">Elite Stitchez Website</p>
                    <p className="text-xs text-muted-foreground">Full website for custom embroidery company</p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-lime-500/20 text-lime-400">Web</span>
                </div>
                <div className="flex items-center gap-4 p-3 rounded-lg bg-lime-500/5 border border-lime-500/10">
                  <Video className="w-8 h-8 text-lime-400" />
                  <div className="flex-1">
                    <p className="font-bold text-sm">Elite Stitchez Promo Video</p>
                    <p className="text-xs text-muted-foreground">SaaS-style promotional video</p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-lime-500/20 text-lime-400">Video</span>
                </div>
              </CardContent>
            </Card>

            {/* Portfolios grouped by person */}
            <Card className="bg-card border-white/10">
              <CardHeader className="p-4 md:p-6">
                <CardTitle>Personal Portfolios</CardTitle>
                <p className="text-xs text-muted-foreground mt-1">Manage portfolio items by person. Add projects for Zarar, Yusuf, or anyone else.</p>
              </CardHeader>
              <CardContent className="p-4 md:p-6">
                {portfolioLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                  </div>
                ) : portfolioItems.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Image className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No personal portfolios yet. Add your first project above!</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {/* Group by clientName */}
                    {Object.entries(
                      portfolioItems.reduce((acc, item) => {
                        const name = item.clientName || 'Unknown';
                        if (!acc[name]) acc[name] = [];
                        acc[name].push(item);
                        return acc;
                      }, {} as Record<string, typeof portfolioItems>)
                    ).map(([personName, items]) => (
                      <div key={personName} className="border border-white/10 rounded-lg overflow-hidden">
                        <div className="bg-fuchsia-500/10 px-4 py-3 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 font-bold text-lg">
                              {personName.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-bold text-fuchsia-400">{personName}</p>
                              <p className="text-xs text-muted-foreground">{items.length} project{items.length !== 1 ? 's' : ''}</p>
                            </div>
                          </div>
                        </div>
                        <div className="p-4 space-y-3">
                          {items.map(item => (
                            <div key={item.id} className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/5">
                              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                {item.type === 'video' ? <Video className="w-5 h-5 text-primary" /> : <Globe className="w-5 h-5 text-primary" />}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-bold text-sm truncate">{item.title}</p>
                                <p className="text-xs text-muted-foreground truncate">{item.description}</p>
                                <div className="flex gap-1 mt-1">
                                  {item.tags?.slice(0, 3).map((tag, i) => (
                                    <span key={i} className="text-[9px] px-1.5 py-0.5 rounded bg-primary/10 text-primary">{tag}</span>
                                  ))}
                                </div>
                              </div>
                              <div className="flex gap-1 shrink-0">
                                {(item.url || item.videoUrl) && (
                                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                                    <a href={item.url || item.videoUrl || ''} target="_blank" rel="noopener noreferrer">
                                      <ExternalLink className="w-3.5 h-3.5" />
                                    </a>
                                  </Button>
                                )}
                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEditPortfolio(item)}>
                                  <Edit className="w-3.5 h-3.5" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8 text-destructive hover:text-destructive"
                                  onClick={() => deletePortfolioMutation.mutate(item.id)}
                                  disabled={deletePortfolioMutation.isPending}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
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

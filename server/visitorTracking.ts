import { WebSocketServer, WebSocket } from 'ws';
import type { Server } from 'http';

interface Visitor {
  id: string;
  sessionId: string;
  page: string;
  referrer: string;
  userAgent: string;
  ip: string;
  country?: string;
  city?: string;
  connectedAt: Date;
  lastActivity: Date;
}

class VisitorTracker {
  private wss: WebSocketServer | null = null;
  private visitors: Map<string, Visitor> = new Map();
  private adminClients: Set<WebSocket> = new Set();
  private pageViews: { page: string; timestamp: Date }[] = [];
  private totalPageViews = 0;

  initialize(server: Server) {
    this.wss = new WebSocketServer({ server, path: '/ws/visitors' });

    this.wss.on('connection', (ws, req) => {
      const url = new URL(req.url || '', `http://${req.headers.host}`);
      const isAdmin = url.searchParams.get('admin') === 'true';

      if (isAdmin) {
        this.adminClients.add(ws);
        this.sendStatsToAdmin(ws);
        
        ws.on('close', () => {
          this.adminClients.delete(ws);
        });
      } else {
        const visitorId = this.generateId();
        const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || 
                   req.socket.remoteAddress || 'unknown';

        ws.on('message', (data) => {
          try {
            const message = JSON.parse(data.toString());
            
            if (message.type === 'pageview') {
              const visitor: Visitor = {
                id: visitorId,
                sessionId: message.sessionId || visitorId,
                page: message.page || '/',
                referrer: message.referrer || '',
                userAgent: message.userAgent || '',
                ip: ip,
                country: message.country,
                city: message.city,
                connectedAt: new Date(),
                lastActivity: new Date(),
              };
              
              this.visitors.set(visitorId, visitor);
              this.pageViews.push({ page: visitor.page, timestamp: new Date() });
              this.totalPageViews++;
              this.broadcastToAdmins();
            } else if (message.type === 'activity') {
              const visitor = this.visitors.get(visitorId);
              if (visitor) {
                visitor.lastActivity = new Date();
                if (message.page) visitor.page = message.page;
                this.broadcastToAdmins();
              }
            }
          } catch (e) {
            console.error('Visitor tracking message error:', e);
          }
        });

        ws.on('close', () => {
          this.visitors.delete(visitorId);
          this.broadcastToAdmins();
        });
      }
    });

    setInterval(() => {
      const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
      Array.from(this.visitors.entries()).forEach(([id, visitor]) => {
        if (visitor.lastActivity < fiveMinutesAgo) {
          this.visitors.delete(id);
        }
      });
      this.pageViews = this.pageViews.filter(
        pv => pv.timestamp > new Date(Date.now() - 24 * 60 * 60 * 1000)
      );
    }, 60000);

    console.log('Visitor tracking WebSocket initialized');
  }

  private generateId(): string {
    return 'v_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private getStats() {
    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const recentPageViews = this.pageViews.filter(pv => pv.timestamp > oneHourAgo);
    const dailyPageViews = this.pageViews.filter(pv => pv.timestamp > oneDayAgo);

    const pageBreakdown: Record<string, number> = {};
    for (const pv of dailyPageViews) {
      pageBreakdown[pv.page] = (pageBreakdown[pv.page] || 0) + 1;
    }

    const visitors = Array.from(this.visitors.values()).map(v => ({
      id: v.id,
      page: v.page,
      country: v.country || 'Unknown',
      city: v.city || 'Unknown',
      connectedAt: v.connectedAt.toISOString(),
      lastActivity: v.lastActivity.toISOString(),
    }));

    return {
      liveVisitors: this.visitors.size,
      totalPageViews: this.totalPageViews,
      pageViewsLastHour: recentPageViews.length,
      pageViewsToday: dailyPageViews.length,
      pageBreakdown: Object.entries(pageBreakdown)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10),
      visitors,
    };
  }

  private sendStatsToAdmin(ws: WebSocket) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ type: 'stats', data: this.getStats() }));
    }
  }

  private broadcastToAdmins() {
    const stats = this.getStats();
    Array.from(this.adminClients).forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ type: 'stats', data: stats }));
      }
    });
  }

  getHttpStats() {
    return this.getStats();
  }
}

export const visitorTracker = new VisitorTracker();

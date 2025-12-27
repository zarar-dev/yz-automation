import { useEffect, useRef } from 'react';

export function useVisitorTracking() {
  const wsRef = useRef<WebSocket | null>(null);
  const sessionId = useRef<string>('');

  useEffect(() => {
    let stored = sessionStorage.getItem('yz_session_id');
    if (!stored) {
      stored = 'sess_' + Date.now().toString(36) + Math.random().toString(36).substr(2);
      sessionStorage.setItem('yz_session_id', stored);
    }
    sessionId.current = stored;

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws/visitors`;
    
    const connect = () => {
      try {
        wsRef.current = new WebSocket(wsUrl);
        
        wsRef.current.onopen = () => {
          wsRef.current?.send(JSON.stringify({
            type: 'pageview',
            sessionId: sessionId.current,
            page: window.location.pathname,
            referrer: document.referrer,
            userAgent: navigator.userAgent,
          }));
        };

        wsRef.current.onclose = () => {
          setTimeout(connect, 5000);
        };
      } catch (e) {
        console.error('Visitor tracking connection error:', e);
      }
    };

    connect();

    const handleVisibilityChange = () => {
      if (!document.hidden && wsRef.current?.readyState === WebSocket.OPEN) {
        wsRef.current.send(JSON.stringify({
          type: 'activity',
          page: window.location.pathname,
        }));
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      wsRef.current?.close();
    };
  }, []);
}

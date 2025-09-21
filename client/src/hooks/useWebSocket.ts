'use client';

import { useEffect, useState } from 'react';
import { getSocket, isConnected, getConnectionStatus, disconnect as wsDisconnect } from '@/services/websocket';

interface UseWebSocketReturn {
  isConnected: boolean;
  connectionStatus: 'connecting' | 'connected' | 'disconnected' | 'error';
  disconnect: () => void;
}

export const useWebSocket = (): UseWebSocketReturn => {
  const [isConnectedState, setIsConnectedState] = useState(false);
  const [connectionStatusState, setConnectionStatusState] = useState<'connecting' | 'connected' | 'disconnected' | 'error'>('disconnected');

  useEffect(() => {
    // Get the socket instance to ensure connection
    const socket = getSocket();
    
    if (socket) {
      // Set initial state
      setIsConnectedState(socket.connected);
      setConnectionStatusState(socket.connected ? 'connected' : 'disconnected');

      // Listen for connection changes
      const handleConnect = () => {
        setIsConnectedState(true);
        setConnectionStatusState('connected');
      };

      const handleDisconnect = () => {
        setIsConnectedState(false);
        setConnectionStatusState('disconnected');
      };

      const handleError = () => {
        setConnectionStatusState('error');
      };

      socket.on('connect', handleConnect);
      socket.on('disconnect', handleDisconnect);
      socket.on('connect_error', handleError);

      // Cleanup listeners
      return () => {
        socket.off('connect', handleConnect);
        socket.off('disconnect', handleDisconnect);
        socket.off('connect_error', handleError);
      };
    }
  }, []);

  const disconnect = () => {
    wsDisconnect();
    setIsConnectedState(false);
    setConnectionStatusState('disconnected');
  };

  return {
    isConnected: isConnectedState,
    connectionStatus: connectionStatusState,
    disconnect,
  };
};

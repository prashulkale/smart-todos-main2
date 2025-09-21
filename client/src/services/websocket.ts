import { io, Socket } from 'socket.io-client';
import { WebSocketEvents, Task, User } from '@/types';

// Global socket instance
let socket: Socket | null = null;

/**
 * Get or create WebSocket connection
 */
export const getSocket = (): Socket | null => {
  if (!socket) {
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:8080';
    
    socket = io(wsUrl, {
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    // Setup basic event listeners
    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
      
      // Join user session if available
      const sessionId = getSessionId();
      if (sessionId) {
        joinUserSession(sessionId);
      }
    });

    socket.on('disconnect', (reason) => {
      console.log('Disconnected from WebSocket server:', reason);
    });

    socket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
    });
  }
  
  return socket;
};

/**
 * Get session ID from localStorage
 */
const getSessionId = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('sessionId');
};

/**
 * Join user session
 */
export const joinUserSession = (sessionId: string): void => {
  const ws = getSocket();
  if (ws?.connected) {
    ws.emit('user_join', { sessionId });
  }
};

/**
 * Leave user session
 */
export const leaveUserSession = (): void => {
  const ws = getSocket();
  if (ws?.connected) {
    ws.emit('user_leave');
  }
};

/**
 * Listen for task events
 */
export const onTaskCreated = (callback: (data: { task: Task }) => void): void => {
  getSocket()?.on(WebSocketEvents.TASK_CREATED, callback);
};

export const onTaskUpdated = (callback: (data: { task: Task }) => void): void => {
  getSocket()?.on(WebSocketEvents.TASK_UPDATED, callback);
};

export const onTaskDeleted = (callback: (data: { taskId: string }) => void): void => {
  getSocket()?.on(WebSocketEvents.TASK_DELETED, callback);
};

/**
 * Listen for user events
 */
export const onUserJoined = (callback: (data: { user: User }) => void): void => {
  getSocket()?.on(WebSocketEvents.USER_JOINED, callback);
};

export const onUserLeft = (callback: (data: { user: User }) => void): void => {
  getSocket()?.on(WebSocketEvents.USER_LEFT, callback);
};

/**
 * Remove event listeners
 */
export const offTaskCreated = (callback?: (data: { task: Task }) => void): void => {
  getSocket()?.off(WebSocketEvents.TASK_CREATED, callback);
};

export const offTaskUpdated = (callback?: (data: { task: Task }) => void): void => {
  getSocket()?.off(WebSocketEvents.TASK_UPDATED, callback);
};

export const offTaskDeleted = (callback?: (data: { taskId: string }) => void): void => {
  getSocket()?.off(WebSocketEvents.TASK_DELETED, callback);
};

export const offUserJoined = (callback?: (data: { user: User }) => void): void => {
  getSocket()?.off(WebSocketEvents.USER_JOINED, callback);
};

export const offUserLeft = (callback?: (data: { user: User }) => void): void => {
  getSocket()?.off(WebSocketEvents.USER_LEFT, callback);
};

/**
 * Check if connected
 */
export const isConnected = (): boolean => {
  return getSocket()?.connected || false;
};

/**
 * Get connection status
 */
export const getConnectionStatus = (): 'connecting' | 'connected' | 'disconnected' | 'error' => {
  const ws = getSocket();
  if (!ws) return 'disconnected';
  
  if (ws.connected) return 'connected';
  return 'error';
};

/**
 * Disconnect from WebSocket server
 */
export const disconnect = (): void => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

/**
 * Reconnect to WebSocket server
 */
export const reconnect = (): void => {
  disconnect();
  getSocket();
};

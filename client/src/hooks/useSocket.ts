"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

export interface NotificationPayload {
  type: 'bid_start' | 'new_bid' | 'bid_winner' | 'bid_ended';
  message: string;
  data?: unknown;
}

export function useSocket() {
  const [notifications, setNotifications] = useState<NotificationPayload[]>([]);

  const socket = useMemo<Socket | null>(() => {
    if (typeof window === 'undefined') return null;
    const socketUrl = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000';
    return io(socketUrl, {
      transports: ['websocket', 'polling'],
    });
  }, []);

  useEffect(() => {
    if (!socket) return;

    socket.on('connect', () => {
      console.log('Connected to Socket.IO server:', socket.id);
    });

    socket.on('notification', (payload: NotificationPayload) => {
      console.log('Realtime notification received:', payload);
      setNotifications((prev) => [payload, ...prev.slice(0, 4)]);
    });

    return () => {
      socket.disconnect();
    };
  }, [socket]);

  const joinCarRoom = (carId: string) => {
    socket?.emit('joinCar', { carId });
  };

  const leaveCarRoom = (carId: string) => {
    socket?.emit('leaveCar', { carId });
  };

  const clearNotification = (index: number) => {
    setNotifications((prev) => prev.filter((_, i) => i !== index));
  };

  return {
    socket,
    notifications,
    joinCarRoom,
    leaveCarRoom,
    clearNotification,
  };
}

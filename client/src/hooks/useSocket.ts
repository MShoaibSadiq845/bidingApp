"use client";

import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

export interface NotificationPayload {
  type: 'bid_start' | 'new_bid' | 'bid_winner' | 'bid_ended';
  message: string;
  data?: any;
}

export function useSocket() {
  const socketRef = useRef<Socket | null>(null);
  const [notifications, setNotifications] = useState<NotificationPayload[]>([]);

  useEffect(() => {
    const socketUrl = process.env.NEXT_DEPLOY_SOCKET_URL || process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000';
    const socket = io(socketUrl, {
      transports: ['websocket', 'polling'],
    });

    socketRef.current = socket;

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
  }, []);

  const joinCarRoom = (carId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('joinCar', { carId });
    }
  };

  const leaveCarRoom = (carId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('leaveCar', { carId });
    }
  };

  const clearNotification = (index: number) => {
    setNotifications((prev) => prev.filter((_, i) => i !== index));
  };

  return {
    socket: socketRef.current,
    notifications,
    joinCarRoom,
    leaveCarRoom,
    clearNotification,
  };
}

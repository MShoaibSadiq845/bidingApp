"use client";

import React from 'react';
import { useSocket } from '../../hooks/useSocket';
import { Bell, X, Award, AlertCircle, PlayCircle } from 'lucide-react';

export default function NotificationBanner() {
  const { notifications, clearNotification } = useSocket();

  if (!notifications || notifications.length === 0) return null;

  return (
    <div className="fixed top-20 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-auto">
      {notifications.map((notif, idx) => {
        let bgColor = 'bg-[#2E3D83] text-white';
        let icon = <Bell className="w-5 h-5 text-amber-400 shrink-0" />;

        if (notif.type === 'bid_start') {
          bgColor = 'bg-emerald-700 text-white';
          icon = <PlayCircle className="w-5 h-5 text-emerald-300 shrink-0" />;
        } else if (notif.type === 'bid_winner') {
          bgColor = 'bg-gradient-to-r from-amber-600 to-yellow-600 text-white';
          icon = <Award className="w-5 h-5 text-yellow-200 shrink-0" />;
        } else if (notif.type === 'bid_ended') {
          bgColor = 'bg-slate-800 text-white';
          icon = <AlertCircle className="w-5 h-5 text-gray-300 shrink-0" />;
        }

        return (
          <div
            key={idx}
            className={`${bgColor} p-4 rounded-xl shadow-2xl border border-white/20 flex items-start justify-between gap-3 animate-in fade-in slide-in-from-top-4 duration-300`}
          >
            <div className="flex items-start gap-3">
              {icon}
              <p className="text-xs font-medium leading-relaxed">{notif.message}</p>
            </div>
            <button
              onClick={() => clearNotification(idx)}
              className="text-white/70 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

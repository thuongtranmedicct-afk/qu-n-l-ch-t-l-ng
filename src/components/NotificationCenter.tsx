import React, { useState } from 'react';
import { NotificationItem } from '../types';
import { Bell, Mail, Smartphone, CheckCheck, Trash2, Calendar, AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface NotificationCenterProps {
  notifications: NotificationItem[];
  onMarkAsRead: (id: string) => void;
  onMarkAllRead: () => void;
  onDeleteNotification: (id: string) => void;
  onTriggerSimulatedNotification: (type: 'email' | 'push') => void;
}

export default function NotificationCenter({
  notifications,
  onMarkAsRead,
  onMarkAllRead,
  onDeleteNotification,
  onTriggerSimulatedNotification
}: NotificationCenterProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'unread'>('all');
  const [simMessage, setSimMessage] = useState<string | null>(null);

  const filtered = notifications.filter(n => {
    if (activeTab === 'unread') return !n.isRead;
    return true;
  });

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'alert':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const handleTriggerSim = (type: 'email' | 'push') => {
    onTriggerSimulatedNotification(type);
    setSimMessage(
      type === 'email'
        ? 'Một email tự động nhắc nhở thời hạn hoàn thành các tiêu chí đã được gửi đến Trưởng khoa phòng phụ trách.'
        : 'Thông báo đẩy (Push Notification) đã được phát đi đến ứng dụng di động của các thành viên liên quan.'
    );
    setTimeout(() => {
      setSimMessage(null);
    }, 4500);
  };

  return (
    <div id="notification-center" className="max-w-4xl mx-auto p-4 space-y-6 animate-fade-in">
      {/* Simulation Box */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
        <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-widest mb-2">Hệ thống Thông báo Tự động</h3>
        <p className="text-xs text-slate-500 mb-4 font-medium leading-relaxed">
          Hệ thống tự động quét và kiểm tra thời hạn hoàn thành các tiêu chí chất lượng, gửi nhắc nhở định kỳ qua hệ thống thư điện tử và thông báo ứng dụng di động.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => handleTriggerSim('email')}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs rounded-xl transition-all border border-blue-100 cursor-pointer shadow-3xs"
          >
            <Mail className="w-4 h-4" />
            Giả lập Gửi Email Tự động
          </button>
          <button
            onClick={() => handleTriggerSim('push')}
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs rounded-xl transition-all border border-emerald-100 cursor-pointer shadow-3xs"
          >
            <Smartphone className="w-4 h-4" />
            Giả lập Gửi Mobile Push
          </button>
        </div>

        {simMessage && (
          <div className="mt-4 p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 flex items-start gap-2.5 animate-slide-up">
            <Bell className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5 animate-bounce" />
            <span className="font-semibold leading-relaxed">{simMessage}</span>
          </div>
        )}
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/40">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-slate-700" />
            <h2 className="text-base font-extrabold text-slate-800 tracking-tight">Danh sách Thông báo ({notifications.length})</h2>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onMarkAllRead}
              className="text-xs font-bold text-blue-700 hover:text-blue-800 flex items-center gap-1 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg transition-all cursor-pointer shadow-3xs"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              Đánh dấu tất cả đã đọc
            </button>
          </div>
        </div>

        {/* Tab Selector Pill style */}
        <div className="px-5 py-3 border-b border-slate-100 bg-slate-50/20 flex gap-2">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-1.5 text-xs font-black rounded-lg transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-blue-600 text-white shadow-3xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Tất cả thông báo
          </button>
          <button
            onClick={() => setActiveTab('unread')}
            className={`px-4 py-1.5 text-xs font-black rounded-lg transition-all cursor-pointer relative ${
              activeTab === 'unread'
                ? 'bg-blue-600 text-white shadow-3xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Chưa đọc ({notifications.filter(n => !n.isRead).length})
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2 font-medium">
            <Bell className="w-12 h-12 mx-auto stroke-1 text-slate-300" />
            <p className="text-sm">Không có thông báo nhắc nhở nào</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map(n => (
              <div
                key={n.id}
                className={`p-5 flex items-start gap-4 transition-colors hover:bg-slate-50/50 ${
                  !n.isRead ? 'bg-blue-50/10' : ''
                }`}
              >
                <div className="mt-1 shrink-0">{getIcon(n.type)}</div>
                
                <div className="grow space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className={`text-sm text-slate-800 ${!n.isRead ? 'font-black' : 'font-semibold'}`}>
                      {n.title}
                    </h4>
                    <span className="text-xs text-slate-400 whitespace-nowrap flex items-center gap-1 font-semibold">
                      <Calendar className="w-3.5 h-3.5 text-slate-300" />
                      {new Date(n.timestamp).toLocaleString('vi-VN', {
                        hour: '2-digit',
                        minute: '2-digit',
                        day: '2-digit',
                        month: '2-digit'
                      })}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">{n.message}</p>
                  
                  <div className="flex items-center gap-3 pt-2">
                    {!n.isRead && (
                      <button
                        onClick={() => onMarkAsRead(n.id)}
                        className="text-xs font-bold text-blue-600 hover:text-blue-800 cursor-pointer"
                      >
                        Đánh dấu đã đọc
                      </button>
                    )}
                    <button
                      onClick={() => onDeleteNotification(n.id)}
                      className="text-xs font-bold text-red-500 hover:text-red-600 flex items-center gap-0.5 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

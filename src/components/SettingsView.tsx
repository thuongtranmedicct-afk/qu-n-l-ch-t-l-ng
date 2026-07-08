import React from 'react';
import { HospitalConfig } from '../types';
import { Settings, Shield, RefreshCw } from 'lucide-react';

interface SettingsViewProps {
  config: HospitalConfig;
  onUpdateConfig: (newConfig: HospitalConfig) => void;
  spreadsheetUrl: string | null;
  onSync: () => void;
  isSyncing: boolean;
  isSignedIn: boolean;
  onSignIn: () => void;
  authError?: string | null;
  onClearAuthError?: () => void;
}

export default function SettingsView({
  config,
  onUpdateConfig,
  spreadsheetUrl,
  onSync,
  isSyncing,
  isSignedIn,
  onSignIn,
  authError = null,
  onClearAuthError = () => {}
}: SettingsViewProps) {
  const themes: { name: string; value: HospitalConfig['themeColor']; color: string }[] = [
    { name: 'Xanh Lá Cây (Mặc định)', value: 'emerald', color: 'bg-emerald-500' },
    { name: 'Xanh Dương', value: 'blue', color: 'bg-blue-500' },
    { name: 'Xanh Teal', value: 'teal', color: 'bg-teal-500' },
    { name: 'Xanh Indigo', value: 'indigo', color: 'bg-indigo-500' },
    { name: 'Xanh Bầu Trời', value: 'sky', color: 'bg-sky-500' },
    { name: 'Tím Violet', value: 'violet', color: 'bg-violet-500' }
  ];

  const handleThemeChange = (color: HospitalConfig['themeColor']) => {
    onUpdateConfig({ ...config, themeColor: color });
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateConfig({ ...config, name: e.target.value });
  };

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateConfig({ ...config, address: e.target.value });
  };

  const handleToggleDarkMode = () => {
    onUpdateConfig({ ...config, isDarkMode: !config.isDarkMode });
  };

  return (
    <div id="settings-view" className="space-y-6 max-w-4xl mx-auto p-4 animate-fade-in">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-6">
          <Settings className="w-6 h-6 text-slate-700" />
          <h2 className="text-base font-extrabold text-slate-800 uppercase tracking-widest">Cấu hình Hệ thống & Giao diện</h2>
        </div>

        <div className="max-w-2xl">
          {/* Theme customizer */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tùy chỉnh giao diện</h3>
            
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-2">Tông màu chủ đạo (Vite Theme)</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {themes.map((theme) => (
                  <button
                    key={theme.value}
                    onClick={() => handleThemeChange(theme.value)}
                    className={`flex items-center gap-2 p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      config.themeColor === theme.value
                        ? 'border-blue-600 bg-blue-50/50 text-blue-700 shadow-3xs ring-2 ring-blue-500/10'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full ${theme.color} shrink-0`} />
                    <span className="truncate">{theme.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Chế độ tối (Dark Mode)</h4>
                  <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">Chuyển đổi giao diện sang nền tối giúp dịu mắt</p>
                </div>
                <button
                  onClick={handleToggleDarkMode}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    config.isDarkMode ? 'bg-blue-600' : 'bg-slate-200'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                      config.isDarkMode ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Database & Integration */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4 mb-6">
          <Shield className="w-6 h-6 text-slate-700" />
          <h2 className="text-base font-extrabold text-slate-800 uppercase tracking-widest">Liên kết Dữ liệu đám mây</h2>
        </div>

        <div className="space-y-4">
          <p className="text-xs text-slate-500 leading-relaxed font-semibold">
            Hệ thống hỗ trợ đồng bộ hóa hai chiều (Two-way Synchronization) với **Google Sheets** trong tài khoản Google Drive cá nhân của bạn. Điều này đảm bảo dữ liệu tự đánh giá chất lượng được lưu trữ bền vững, trực quan và có thể truy cập ở mọi thiết bị.
          </p>

          {authError && (
            <div className="p-4 rounded-xl border border-red-200 bg-red-50 text-slate-800 space-y-2 animate-fade-in text-xs font-semibold">
              <div className="flex items-start gap-2.5">
                <span className="text-base shrink-0">⚠️</span>
                <div className="flex-1">
                  <h4 className="font-bold text-red-800">Không thể đăng nhập Google Sheets (Lỗi Popup)</h4>
                  <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                    Trình duyệt đã chặn cửa sổ Popup hoặc cửa sổ đăng nhập đã bị đóng trước khi hoàn tất (Lỗi: popup-closed-by-user).
                  </p>
                  <div className="mt-3 bg-white p-3 rounded-xl border border-red-100 text-[11px] text-slate-700 space-y-2 font-medium leading-relaxed shadow-3xs">
                    <p className="font-bold text-slate-900 flex items-center gap-1">
                      <span>💡</span> Hướng dẫn khắc phục cực nhanh:
                    </p>
                    <ol className="list-decimal pl-4 space-y-1.5 text-slate-600">
                      <li>
                        Nhấp chuột vào nút <strong className="text-blue-700">"Mở trong tab mới" (Open in new tab)</strong> ở thanh công cụ phía trên góc phải của AI Studio để mở ứng dụng toàn màn hình độc lập.
                      </li>
                      <li>
                        Đảm bảo trình duyệt của bạn được phép mở cửa sổ popup từ trang web này.
                      </li>
                      <li>
                        Bấm nút <strong className="text-blue-700">"Kết nối Google Sheets"</strong> bên dưới để đăng nhập lại thành công!
                      </li>
                    </ol>
                  </div>
                  <button
                    onClick={onClearAuthError}
                    className="mt-2.5 px-3 py-1 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg text-[10px] font-bold transition-all cursor-pointer"
                  >
                    Bỏ qua lỗi này
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className={`inline-block w-2.5 h-2.5 rounded-full ${isSignedIn ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`} />
                <h4 className="text-xs font-bold text-slate-800">
                  {isSignedIn ? 'Đã kết nối tài khoản Google' : 'Chưa kết nối tài khoản đám mây'}
                </h4>
              </div>
              <p className="text-[10px] text-slate-400 mt-1 font-semibold">
                {isSignedIn
                  ? 'Dữ liệu đang được đồng bộ hóa với trang tính Google của bạn'
                  : 'Hãy mở ứng dụng trong Tab mới trước khi bấm nút kết nối'}
              </p>
            </div>

            <div>
              {!isSignedIn ? (
                <div className="flex flex-col items-end gap-1.5">
                  <button
                    onClick={onSignIn}
                    className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-3xs"
                  >
                    Kết nối Google Sheets
                  </button>
                  <span className="text-[9px] text-blue-500 font-bold bg-blue-50 px-2 py-1 rounded-md border border-blue-100/50">
                    💡 Khuyên dùng: Mở ứng dụng trong Tab mới trước khi kết nối
                  </span>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {spreadsheetUrl && (
                    <a
                      href={spreadsheetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs rounded-xl transition-colors inline-block text-center shadow-3xs"
                    >
                      Mở Trang Tính Google
                    </a>
                  )}
                  <button
                    onClick={onSync}
                    disabled={isSyncing}
                    className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all flex items-center gap-2 disabled:opacity-50 cursor-pointer shadow-3xs"
                  >
                    <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
                    {isSyncing ? 'Đang đồng bộ...' : 'Đồng bộ Ngay'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

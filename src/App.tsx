import React, { useState, useEffect } from 'react';
import { Criterion, HospitalConfig, UserRole, AppUser, NotificationItem, StaffMember } from './types';
import { DEPARTMENTS, INITIAL_CRITERIA, INITIAL_NOTIFICATIONS, INITIAL_STAFF } from './data';
import { getOrCreateSpreadsheet, saveCriteriaToSheets, loadCriteriaFromSheets } from './lib/googleApi';
import { exportToCSV, exportToPDF } from './utils/export';
import { getSavedUser, setSavedUser } from './lib/localAuth';
import { googleSignIn, initAuth } from './lib/firebaseAuth';

// Import Views
import Dashboard from './components/Dashboard';
import DepartmentView from './components/DepartmentView';
import NotificationCenter from './components/NotificationCenter';
import SettingsView from './components/SettingsView';
import CriterionDetail from './components/CriterionDetail';
import AuthContainer from './components/Auth/AuthContainer';

// Lucide Icons
import { 
  Building2, 
  BarChart3, 
  Bell, 
  Settings as SettingsIcon, 
  LogOut, 
  LogIn,
  CheckCircle2, 
  LayoutDashboard,
  ShieldAlert,
  Loader2,
  RefreshCw,
  Clock
} from 'lucide-react';

const LOCAL_STORAGE_CRITERIA_KEY = 'hospital_quality_criteria';
const LOCAL_STORAGE_CONFIG_KEY = 'hospital_quality_config';
const LOCAL_STORAGE_NOTIFS_KEY = 'hospital_quality_notifications';
const LOCAL_STORAGE_STAFF_KEY = 'hospital_quality_staff';

const DEFAULT_CONFIG: HospitalConfig = {
  name: 'Hệ thống Quản lý Chất lượng',
  address: '',
  themeColor: 'emerald',
  isDarkMode: false,
};

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<'dashboard' | 'department' | 'notifications' | 'settings'>('dashboard');
  
  // App Config & Appearance
  const [config, setConfig] = useState<HospitalConfig>(DEFAULT_CONFIG);

  // Criteria & Notifications data
  const [criteria, setCriteria] = useState<Criterion[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [staff, setStaff] = useState<StaffMember[]>([]);

  // Auth & Cloud Sync States
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<AppUser | null>(getSavedUser());
  const [googleAccessToken, setGoogleAccessToken] = useState<string | null>(null);
  const [spreadsheetId, setSpreadsheetId] = useState<string | null>(null);
  const [spreadsheetUrl, setSpreadsheetUrl] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Selected Criterion for detail modal
  const [selectedCriterion, setSelectedCriterion] = useState<Criterion | null>(null);

  // Load Initial Configuration and local data
  useEffect(() => {
    // 1. Hospital Config
    const cachedConfig = localStorage.getItem(LOCAL_STORAGE_CONFIG_KEY);
    if (cachedConfig) {
      try {
        setConfig(JSON.parse(cachedConfig));
      } catch (e) {
        console.error('Error parsing cached config');
      }
    }

    // 2. Criteria Data
    const cachedCriteria = localStorage.getItem(LOCAL_STORAGE_CRITERIA_KEY);
    if (cachedCriteria) {
      try {
        const parsed = JSON.parse(cachedCriteria);
        if (Array.isArray(parsed) && parsed.length < 80) {
          setCriteria(INITIAL_CRITERIA);
          localStorage.setItem(LOCAL_STORAGE_CRITERIA_KEY, JSON.stringify(INITIAL_CRITERIA));
        } else {
          // Self-heal logic...
          const updatedParsed = parsed.map(c => {
            if (c.id === 'C3.2' && c.department !== 'Khoa Nội tổng hợp') {
              return { ...c, department: 'Khoa Nội tổng hợp' };
            }
            if (c.id === 'C9.1' || c.id === 'C9.2' || c.code === 'C9.1' || c.code === 'C9.2') {
              if (c.department !== 'Khoa Ngoại PT-GMHS' || c.evaluator !== 'BS. CKII. Mai Quang Hiệp') {
                return { ...c, department: 'Khoa Ngoại PT-GMHS', evaluator: 'BS. CKII. Mai Quang Hiệp' };
              }
            }
            if (c.id === 'C6.1' && c.department !== 'Khoa CĐHA-TDCN') {
              return { ...c, department: 'Khoa CĐHA-TDCN', evaluator: 'BS. CKI. Trần Lê Dung' };
            }
            if ((c.id === 'C5.1' || c.id === 'C5.2' || c.code === 'C5.1' || c.code === 'C5.2') && c.evaluator !== 'CKI. XN. Bùi Hoàng Minh') {
              return { ...c, evaluator: 'CKI. XN. Bùi Hoàng Minh' };
            }
            if ((c.id && c.id.startsWith('C2.')) || (c.code && c.code.startsWith('C2.'))) {
              if (c.evaluator !== 'DS. Trịnh Nhựt Minh') {
                return { ...c, evaluator: 'DS. Trịnh Nhựt Minh' };
              }
            }
            if (c.department === 'Phòng Điều dưỡng') {
              if (c.evaluator !== 'ThS. ĐD. Trương Thanh Phong') {
                return { ...c, evaluator: 'ThS. ĐD. Trương Thanh Phong' };
              }
            }
            if (c.department === 'Khoa Kiểm soát nhiễm khuẩn') {
              if (c.evaluator !== 'ĐD. Hồ Thanh Thiên') {
                return { ...c, evaluator: 'ĐD. Hồ Thanh Thiên' };
              }
            }
            if (c.department === 'Phòng Công nghệ thông tin') {
              if (c.evaluator !== 'KS. Trần Như Công') {
                return { ...c, evaluator: 'KS. Trần Như Công' };
              }
            }
            if (c.department === 'Phòng Tài chính kế toán') {
              if (c.evaluator !== 'KT. Lâm Hồng Yến') {
                return { ...c, evaluator: 'KT. Lâm Hồng Yến' };
              }
            }
            if (c.department === 'Phòng Kế hoạch tổng hợp') {
              if (c.evaluator !== 'Trương Đặng Huyền Linh') {
                return { ...c, evaluator: 'Trương Đặng Huyền Linh' };
              }
            }
            if (c.department === 'Phòng Quản lý chất lượng') {
              if (c.evaluator !== 'DS.CKI. Ngô Kiều Quyên') {
                return { ...c, evaluator: 'DS.CKI. Ngô Kiều Quyên' };
              }
            }
            return c;
          });
          setCriteria(updatedParsed);
          localStorage.setItem(LOCAL_STORAGE_CRITERIA_KEY, JSON.stringify(updatedParsed));
        }
      } catch (e) {
        setCriteria(INITIAL_CRITERIA);
      }
    } else {
      setCriteria(INITIAL_CRITERIA);
    }

    // 3. Notifications
    const cachedNotifs = localStorage.getItem(LOCAL_STORAGE_NOTIFS_KEY);
    if (cachedNotifs) {
      try {
        setNotifications(JSON.parse(cachedNotifs));
      } catch (e) {
        setNotifications(INITIAL_NOTIFICATIONS);
      }
    } else {
      setNotifications(INITIAL_NOTIFICATIONS);
    }

    // 3.5 Staff Data
    const cachedStaff = localStorage.getItem(LOCAL_STORAGE_STAFF_KEY);
    if (cachedStaff) {
      try {
        const parsed = JSON.parse(cachedStaff);
        if (Array.isArray(parsed)) {
          setStaff(parsed);
        } else {
          setStaff(INITIAL_STAFF);
        }
      } catch (e) {
        setStaff(INITIAL_STAFF);
      }
    } else {
      setStaff(INITIAL_STAFF);
      localStorage.setItem(LOCAL_STORAGE_STAFF_KEY, JSON.stringify(INITIAL_STAFF));
    }
  }, []);

  // Sync criteria state changes back to local storage
  const updateCriteriaState = (newCriteria: Criterion[]) => {
    setCriteria(newCriteria);
    localStorage.setItem(LOCAL_STORAGE_CRITERIA_KEY, JSON.stringify(newCriteria));

    // If signed into Google Sheets, sync in background
    if (isSignedIn && googleAccessToken && spreadsheetId) {
      saveCriteriaToSheets(googleAccessToken, spreadsheetId, newCriteria).catch(err => {
        console.error('Lỗi đồng bộ dữ liệu sườn lên đám mây:', err);
      });
    }
  };

  // Sync notifications to local storage
  const updateNotificationsState = (newNotifs: NotificationItem[]) => {
    setNotifications(newNotifs);
    localStorage.setItem(LOCAL_STORAGE_NOTIFS_KEY, JSON.stringify(newNotifs));
  };

  // Sync staff to local storage
  const updateStaffState = (newStaff: StaffMember[]) => {
    setStaff(newStaff);
    localStorage.setItem(LOCAL_STORAGE_STAFF_KEY, JSON.stringify(newStaff));
  };

  // Sign Out
  const handleSignOut = async () => {
    setSavedUser(null);
    setCurrentUser(null);
    setIsSignedIn(false);
    setGoogleAccessToken(null);
    setSpreadsheetId(null);
    setSpreadsheetUrl(null);
  };

  // Google Sheets Sign In
  const handleSignIn = async () => {
    setAuthError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setIsSignedIn(true);
        setGoogleAccessToken(result.accessToken);
        
        // Initialize / Find Google sheet
        setIsSyncing(true);
        const sheetInfo = await getOrCreateSpreadsheet(result.accessToken, criteria.length > 0 ? criteria : INITIAL_CRITERIA);
        setSpreadsheetId(sheetInfo.id);
        setSpreadsheetUrl(sheetInfo.url);
        
        // Fetch newest data
        const cloudCriteria = await loadCriteriaFromSheets(result.accessToken, sheetInfo.id);
        if (cloudCriteria && cloudCriteria.length > 0) {
          setCriteria(cloudCriteria);
          localStorage.setItem(LOCAL_STORAGE_CRITERIA_KEY, JSON.stringify(cloudCriteria));
        }
      }
    } catch (err: any) {
      console.error('Đăng nhập Google thất bại:', err);
      setAuthError(err?.message || String(err));
    } finally {
      setIsSyncing(false);
    }
  };

  // Manual Trigger Sync
  const handleManualSync = async () => {
    if (!isSignedIn || !googleAccessToken || !spreadsheetId) return;
    setIsSyncing(true);
    try {
      await saveCriteriaToSheets(googleAccessToken, spreadsheetId, criteria);
      const cloudCriteria = await loadCriteriaFromSheets(googleAccessToken, spreadsheetId);
      if (cloudCriteria && cloudCriteria.length > 0) {
        setCriteria(cloudCriteria);
        localStorage.setItem(LOCAL_STORAGE_CRITERIA_KEY, JSON.stringify(cloudCriteria));
      }
      alert('Đồng bộ dữ liệu hai chiều với Google Sheets thành công!');
    } catch (err) {
      console.error('Lỗi đồng bộ thủ công:', err);
      alert('Không thể hoàn tất đồng bộ. Vui lòng kiểm tra lại kết nối mạng hoặc thử lại sau.');
    } finally {
      setIsSyncing(false);
    }
  };

  if (!currentUser) {
    return <AuthContainer onLogin={setCurrentUser} />;
  }

  // Update Hospital Config
  const handleUpdateConfig = (newConfig: HospitalConfig) => {
    setConfig(newConfig);
    localStorage.setItem(LOCAL_STORAGE_CONFIG_KEY, JSON.stringify(newConfig));
  };

  // Handle single criterion update from detail view
  const handleUpdateCriterion = (updated: Criterion) => {
    const nextCriteria = criteria.map(c => c.id === updated.id ? updated : c);
    updateCriteriaState(nextCriteria);
  };

  // Handle adding a new criterion
  const handleAddCriterion = (newC: Criterion) => {
    const nextCriteria = [...criteria, newC];
    updateCriteriaState(nextCriteria);
  };

  // Notifications management
  const handleMarkAsRead = (id: string) => {
    const next = notifications.map(n => n.id === id ? { ...n, isRead: true } : n);
    updateNotificationsState(next);
  };

  const handleMarkAllRead = () => {
    const next = notifications.map(n => ({ ...n, isRead: true }));
    updateNotificationsState(next);
  };

  const handleDeleteNotification = (id: string) => {
    const next = notifications.filter(n => n.id !== id);
    updateNotificationsState(next);
  };

  // Simulated Reminder Trigger
  const handleTriggerSimulatedNotification = (type: 'email' | 'push') => {
    const newNotif: NotificationItem = {
      id: 'not-' + Date.now(),
      title: type === 'email' ? '📬 Email tự động nhắc nhở đã được gửi đi' : '📱 Thông báo ứng dụng di động đã phát hành',
      message: type === 'email'
        ? `Hệ thống đã tự động soạn thảo và gửi thư điện tử nhắc nhở thời hạn hoàn thành các tiêu chí chất lượng tháng này đến Trưởng các khoa: Khoa Khám bệnh, Phòng Tổ chức cán bộ.`
        : `Đã gửi cảnh báo hạn chót hoàn thành chỉ số tự đánh giá đến điện thoại các Trưởng bộ phận có tiêu chí sắp quá hạn.`,
      timestamp: new Date().toISOString(),
      isRead: false,
      type: 'success'
    };
    updateNotificationsState([newNotif, ...notifications]);
  };

  // Export to Excel
  const handleExportExcel = () => {
    exportToCSV(criteria);
  };

  // Export/Print PDF
  const handleExportPDF = () => {
    exportToPDF(criteria, config.name);
  };

  // Theme styles classes map
  const themeClassesMap = {
    emerald: {
      text: 'text-emerald-600',
      bg: 'bg-emerald-600',
      bgHover: 'hover:bg-emerald-700',
      bgLight: 'bg-emerald-50',
      border: 'border-emerald-200',
      accent: 'emerald',
    },
    blue: {
      text: 'text-blue-600',
      bg: 'bg-blue-600',
      bgHover: 'hover:bg-blue-700',
      bgLight: 'bg-blue-50',
      border: 'border-blue-200',
      accent: 'blue',
    },
    teal: {
      text: 'text-teal-600',
      bg: 'bg-teal-600',
      bgHover: 'hover:bg-teal-700',
      bgLight: 'bg-teal-50',
      border: 'border-teal-200',
      accent: 'teal',
    },
    indigo: {
      text: 'text-indigo-600',
      bg: 'bg-indigo-600',
      bgHover: 'hover:bg-indigo-700',
      bgLight: 'bg-indigo-50',
      border: 'border-indigo-200',
      accent: 'indigo',
    },
    sky: {
      text: 'text-sky-600',
      bg: 'bg-sky-600',
      bgHover: 'hover:bg-sky-700',
      bgLight: 'bg-sky-50',
      border: 'border-sky-200',
      accent: 'sky',
    },
    violet: {
      text: 'text-violet-600',
      bg: 'bg-violet-600',
      bgHover: 'hover:bg-violet-700',
      bgLight: 'bg-violet-50',
      border: 'border-violet-200',
      accent: 'violet',
    },
  };

  const themeClass = themeClassesMap[config.themeColor] || themeClassesMap.emerald;

  return (
    <div className={`min-h-screen bg-white text-blue-900 font-sans transition-colors duration-200`}>
      {/* Header section with hospital brand and auth status */}
      <header className="sticky top-0 z-40 bg-white border-b border-blue-100 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Brand Name & Custom hospital logo */}
          <div className="flex items-center gap-3">
            <div className={`p-2.5 bg-blue-50 rounded-xl text-blue-700`}>
              <Building2 className="w-6 h-6" />
            </div>
            <div className="flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-black bg-blue-600 text-white tracking-wide uppercase shadow-3xs">
                  Quản Lý Chất Lượng
                </span>
                <span className="text-xs text-slate-500 font-bold bg-slate-100 px-2 py-1 rounded-lg shadow-3xs">
                  Tác giả: Trần Quốc Thưởng
                </span>
              </div>
            </div>
          </div>

          {/* User Sign In controls */}
          <div className="flex items-center gap-3">
            {currentUser && (
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-xl">
                <div className="text-right">
                  <span className="block text-xs font-bold text-gray-900">{currentUser.displayName}</span>
                  <span className="block text-[9px] font-semibold text-gray-400 uppercase">{currentUser.department}</span>
                </div>
                <button
                  onClick={handleSignOut}
                  title="Đăng xuất khỏi hệ thống"
                  className="p-1 hover:bg-gray-200 rounded text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      
      {/* Global Auth Error warning banner */}
      {authError && (
        <div className="bg-red-50 border-b border-red-100 py-3 px-4 sm:px-6 animate-fade-in">
          <div className="max-w-7xl mx-auto flex items-start justify-between gap-4 text-xs font-semibold text-slate-800">
            <div className="flex items-start gap-2.5">
              <span className="text-sm shrink-0">⚠️</span>
              <div>
                <span className="font-bold text-red-800">Đăng nhập Google Sheets thất bại (Lỗi Popup):</span> Cửa sổ đăng nhập đã bị chặn hoặc đóng trước khi hoàn tất (popup-closed-by-user).
                <span className="block mt-1 font-medium text-slate-600 leading-relaxed">
                  💡 <strong className="text-slate-800">Cách khắc phục cực nhanh:</strong> Hãy nhấp chuột vào nút <strong className="text-blue-700">"Mở trong tab mới" (Open in new tab)</strong> ở góc trên cùng bên phải của AI Studio để chạy ứng dụng độc lập toàn màn hình, sau đó bấm kết nối lại. Bạn vẫn có thể tiếp tục sử dụng bình thường ở <strong className="text-emerald-700">Chế độ Mô phỏng / Offline</strong> mà không cần tài khoản!
                </span>
              </div>
            </div>
            <button 
              onClick={() => setAuthError(null)}
              title="Đóng thông báo"
              className="text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 p-1 rounded-md text-sm font-bold leading-none shrink-0 transition-colors cursor-pointer"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Main navigation menu rail */}
      <div className="border-b border-slate-100 bg-white sticky top-[61px] sm:top-[69px] z-30 py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center overflow-x-auto scrollbar-none">
          <div className="flex gap-2 shrink-0 bg-slate-100 p-1 rounded-2xl border border-slate-200">
            {/* Tab: Dashboard */}
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 text-xs font-black rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'dashboard'
                  ? `${themeClass.bg} text-white shadow-xs`
                  : 'text-slate-600 hover:bg-white hover:text-slate-800'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Bảng Điều khiển Lãnh đạo
            </button>

            {/* Tab: Department workspace */}
            <button
              onClick={() => setActiveTab('department')}
              className={`px-4 py-2 text-xs font-black rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'department'
                  ? `${themeClass.bg} text-white shadow-xs`
                  : 'text-slate-600 hover:bg-white hover:text-slate-800'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              Bảng Khoa phòng ({currentUser?.department || 'Khoa/Phòng'})
            </button>

            {/* Tab: Notifications */}
            <button
              onClick={() => setActiveTab('notifications')}
              className={`px-4 py-2 text-xs font-black rounded-xl flex items-center gap-1.5 transition-all cursor-pointer relative ${
                activeTab === 'notifications'
                  ? `${themeClass.bg} text-white shadow-xs`
                  : 'text-slate-600 hover:bg-white hover:text-slate-800'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              Thông báo Nhắc nhở
              {notifications.filter(n => !n.isRead).length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-white">
                  {notifications.filter(n => !n.isRead).length}
                </span>
              )}
            </button>

            {/* Tab: Settings */}
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-4 py-2 text-xs font-black rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'settings'
                  ? `${themeClass.bg} text-white shadow-xs`
                  : 'text-slate-600 hover:bg-white hover:text-slate-800'
              }`}
            >
              <SettingsIcon className="w-3.5 h-3.5" />
              Cấu hình & Giao diện
            </button>
          </div>

          {/* Connected Spreadsheet quick link */}
          {spreadsheetUrl && (
            <a
              href={spreadsheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200/80 px-3 py-1.5 rounded-xl flex items-center gap-1.5 hover:bg-slate-200 transition-all shrink-0 ml-4"
            >
              <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
              Google Sheets Live
            </a>
          )}
        </div>
      </div>

      {/* Primary body view switcher container */}
      <main className="max-w-7xl mx-auto px-2 sm:px-6 py-6 pb-20">
        {activeTab === 'dashboard' && (
          <Dashboard
            criteria={criteria}
            userRole={currentUser?.role || 'leader'}
            userDepartment={currentUser?.department || 'Ban Giám đốc'}
            onSelectCriterion={(c) => setSelectedCriterion(c)}
            onExportExcel={handleExportExcel}
            onExportPDF={handleExportPDF}
            spreadsheetUrl={spreadsheetUrl}
            onSync={handleManualSync}
            isSyncing={isSyncing}
            onAddCriterion={handleAddCriterion}
            onUpdateCriteria={updateCriteriaState}
          />
        )}

        {activeTab === 'department' && (
          <DepartmentView
            criteria={criteria}
            userRole={currentUser?.role || 'department_head'}
            userDepartment={currentUser?.department || 'Khoa Khám bệnh'}
            onSelectCriterion={(c) => setSelectedCriterion(c)}
            staff={staff}
            onUpdateStaff={updateStaffState}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationCenter
            notifications={notifications}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllRead={handleMarkAllRead}
            onDeleteNotification={handleDeleteNotification}
            onTriggerSimulatedNotification={handleTriggerSimulatedNotification}
          />
        )}

        {activeTab === 'settings' && (
          <SettingsView
            config={config}
            onUpdateConfig={handleUpdateConfig}
            spreadsheetUrl={spreadsheetUrl}
            onSync={handleManualSync}
            isSyncing={isSyncing}
            isSignedIn={isSignedIn}
            onSignIn={handleSignIn}
            authError={authError}
            onClearAuthError={() => setAuthError(null)}
          />
        )}
      </main>

      {/* Criteria Details Sidebar/Drawer Modal */}
      {selectedCriterion && currentUser && (
        <CriterionDetail
          criterion={selectedCriterion}
          userRole={currentUser.role}
          userDepartment={currentUser.department}
          onClose={() => setSelectedCriterion(null)}
          onUpdateCriterion={handleUpdateCriterion}
        />
      )}

      {/* Footer copyright segment */}
      <footer className="bg-white border-t border-gray-100 py-6 text-center text-xs text-gray-400 font-medium">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <p>© 2026 Hệ thống Quản Lý Chất Lượng - Tác giả: Trần Quốc Thưởng</p>
          <p>Hệ thống hỗ trợ tự đánh giá trực tuyến theo Bộ tiêu chí chất lượng nâng cao Bộ Y tế Việt Nam</p>
        </div>
      </footer>
    </div>
  );
}

import React, { useState } from 'react';
import { AppUser } from '../../types';
import { Building2, User, Lock, Phone, Mail, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { getAllUsers, registerUser, setSavedUser } from '../../lib/localAuth';
import { DEPARTMENTS } from '../../data';

interface AuthContainerProps {
  onLogin: (user: AppUser) => void;
}

export default function AuthContainer({ onLogin }: AuthContainerProps) {
  const [view, setView] = useState<'login' | 'register' | 'forgot'>('login');
  
  // Form states
  const [loginId, setLoginId] = useState(''); // email or phone
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Register states
  const [regType, setRegType] = useState<'email' | 'phone'>('email');
  const [regId, setRegId] = useState('');
  const [regName, setRegName] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regDept, setRegDept] = useState('Khoa Khám bệnh');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const users = getAllUsers();
    
    const user = users.find(u => 
      (u.email === loginId || u.phone === loginId) && u.password === password
    );

    if (user) {
      if (rememberMe) {
        setSavedUser(user);
      }
      onLogin(user);
    } else {
      setError('Tài khoản hoặc mật khẩu không chính xác!');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!regId || !regName || !regPassword || !regConfirm) {
      setError('Vui lòng điền đầy đủ thông tin!');
      return;
    }

    if (regPassword !== regConfirm) {
      setError('Mật khẩu xác nhận không khớp!');
      return;
    }

    const newUser: AppUser = {
      uid: 'u-' + Date.now(),
      email: regType === 'email' ? regId : undefined,
      phone: regType === 'phone' ? regId : undefined,
      password: regPassword,
      displayName: regName,
      department: regDept,
      role: regDept === 'Ban Giám đốc' ? 'leader' : 'department_head'
    };

    const success = registerUser(newUser);
    if (success) {
      setSuccess('Đăng ký tài khoản thành công! Vui lòng đăng nhập.');
      setTimeout(() => {
        setView('login');
        setLoginId(regId);
        setPassword('');
        setSuccess(null);
      }, 2000);
    } else {
      setError('Email hoặc số điện thoại này đã được sử dụng!');
    }
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const users = getAllUsers();
    const user = users.find(u => u.email === loginId || u.phone === loginId);

    if (user) {
      // In a real app we'd send an email/SMS. For demo, we just display it.
      setSuccess(`Mật khẩu của bạn là: ${user.password}`);
    } else {
      setError('Không tìm thấy tài khoản với thông tin này!');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-blue-600/5 mix-blend-multiply" />
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-blue-100/50 blur-3xl opacity-50" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-emerald-100/50 blur-3xl opacity-50" />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <div className="p-3 bg-blue-600 rounded-2xl shadow-xl shadow-blue-600/20">
            <Building2 className="w-10 h-10 text-white" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-black text-slate-900 tracking-tight">
          Quản Lý Chất Lượng
        </h2>
        <p className="mt-2 text-center text-sm font-semibold text-slate-500">
          Đăng nhập để truy cập hệ thống
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white py-8 px-4 shadow-2xl sm:rounded-3xl sm:px-10 border border-slate-100">
          
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-xl flex items-start gap-2.5 animate-in fade-in">
              <ShieldAlert className="w-5 h-5 text-red-600 shrink-0" />
              <p className="text-sm font-bold text-red-800">{error}</p>
            </div>
          )}

          {success && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-100 rounded-xl flex items-start gap-2.5 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <p className="text-sm font-bold text-emerald-800">{success}</p>
            </div>
          )}

          {/* LOGIN VIEW */}
          {view === 'login' && (
            <form className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300" onSubmit={handleLogin}>
              <div>
                <label className="block text-sm font-bold text-slate-700">Email hoặc Số điện thoại</label>
                <div className="mt-1 relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    required
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors font-medium text-slate-900"
                    placeholder="Nhập email hoặc SĐT..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700">Mật khẩu</label>
                <div className="mt-1 relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors font-medium text-slate-900"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded cursor-pointer"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm font-semibold text-slate-600 cursor-pointer select-none">
                    Ghi nhớ đăng nhập
                  </label>
                </div>

                <div className="text-sm">
                  <button type="button" onClick={() => setView('forgot')} className="font-bold text-blue-600 hover:text-blue-500 transition-colors">
                    Quên mật khẩu?
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-black text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all active:scale-[0.98]"
              >
                Đăng nhập hệ thống
              </button>

              <div className="mt-6 text-center">
                <p className="text-sm font-semibold text-slate-500">
                  Chưa có tài khoản?{' '}
                  <button type="button" onClick={() => setView('register')} className="font-bold text-blue-600 hover:text-blue-500">
                    Đăng ký ngay
                  </button>
                </p>
              </div>
            </form>
          )}

          {/* REGISTER VIEW */}
          {view === 'register' && (
            <form className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300" onSubmit={handleRegister}>
              <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => { setRegType('email'); setRegId(''); }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all ${regType === 'email' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <Mail className="w-3.5 h-3.5" /> Bằng Email
                </button>
                <button
                  type="button"
                  onClick={() => { setRegType('phone'); setRegId(''); }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-all ${regType === 'phone' ? 'bg-white text-blue-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <Phone className="w-3.5 h-3.5" /> Bằng SĐT
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">{regType === 'email' ? 'Địa chỉ Email' : 'Số điện thoại'}</label>
                <input
                  type={regType === 'email' ? 'email' : 'tel'}
                  required
                  value={regId}
                  onChange={(e) => setRegId(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors font-medium text-slate-900 text-sm"
                  placeholder={regType === 'email' ? 'email@hospital.gov.vn' : '090...'}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Họ và tên</label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors font-medium text-slate-900 text-sm"
                  placeholder="VD: Nguyễn Văn A"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">Khoa / Phòng</label>
                <select
                  value={regDept}
                  onChange={(e) => setRegDept(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors font-medium text-slate-900 text-sm"
                >
                  <option value="Ban Giám đốc">Ban Giám đốc (Tất cả quyền)</option>
                  {DEPARTMENTS.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700">Mật khẩu</label>
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors font-medium text-slate-900 text-sm"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">Xác nhận</label>
                  <input
                    type="password"
                    required
                    value={regConfirm}
                    onChange={(e) => setRegConfirm(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors font-medium text-slate-900 text-sm"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 flex justify-center py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-black text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all active:scale-[0.98]"
              >
                Đăng ký tài khoản
              </button>

              <div className="mt-4 text-center">
                <button type="button" onClick={() => setView('login')} className="text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors">
                  ← Quay lại Đăng nhập
                </button>
              </div>
            </form>
          )}

          {/* FORGOT PASSWORD VIEW */}
          {view === 'forgot' && (
            <form className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300" onSubmit={handleForgot}>
              <div>
                <p className="text-sm font-semibold text-slate-600 mb-4">
                  Nhập Email hoặc số điện thoại bạn đã đăng ký để tìm lại mật khẩu.
                </p>
                <label className="block text-sm font-bold text-slate-700">Email hoặc Số điện thoại</label>
                <div className="mt-1 relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="text"
                    required
                    value={loginId}
                    onChange={(e) => setLoginId(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 transition-colors font-medium text-slate-900"
                    placeholder="Nhập email hoặc SĐT..."
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center gap-1.5 py-2.5 px-4 border border-transparent rounded-xl shadow-sm text-sm font-black text-white bg-slate-800 hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all active:scale-[0.98]"
              >
                Khôi phục mật khẩu <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-4 text-center">
                <button type="button" onClick={() => setView('login')} className="text-sm font-bold text-slate-500 hover:text-slate-700 transition-colors">
                  ← Quay lại Đăng nhập
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

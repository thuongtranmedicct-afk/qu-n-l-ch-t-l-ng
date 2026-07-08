import React, { useState, useRef } from 'react';
import { Criterion, UserRole, StaffMember } from '../types';
import { 
  Building2, 
  Search, 
  ChevronRight, 
  CheckCircle2, 
  ShieldAlert, 
  ArrowUpRight, 
  HelpCircle,
  Users,
  UserPlus,
  Trash2,
  Edit2,
  Calendar,
  Briefcase,
  UserCheck,
  Plus,
  X,
  Check,
  FileUp,
  UploadCloud,
  AlertCircle,
  Info,
  RefreshCw
} from 'lucide-react';
import { parseExcelFile, parseWordFile, mapRowsToStaff, mapWordToStaff } from '../utils/importParser';

interface DepartmentViewProps {
  criteria: Criterion[];
  userRole: UserRole;
  userDepartment: string;
  onSelectCriterion: (c: Criterion) => void;
  staff: StaffMember[];
  onUpdateStaff: (newStaff: StaffMember[]) => void;
}

export default function DepartmentView({
  criteria,
  userRole,
  userDepartment,
  onSelectCriterion,
  staff = [],
  onUpdateStaff
}: DepartmentViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [subTab, setSubTab] = useState<'criteria' | 'staff'>('criteria');
  const [staffSearchTerm, setStaffSearchTerm] = useState('');
  
  // State for adding staff
  const [isAdding, setIsAdding] = useState(false);
  const [newStaffName, setNewStaffName] = useState('');
  const [newStaffDob, setNewStaffDob] = useState('');
  const [newStaffRole, setNewStaffRole] = useState('');
  
  // State for editing staff
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [editStaffName, setEditStaffName] = useState('');
  const [editStaffDob, setEditStaffDob] = useState('');
  const [editStaffRole, setEditStaffRole] = useState('');

  // Department Staff Import States
  const [isStaffImportOpen, setIsStaffImportOpen] = useState(false);
  const [staffImportFile, setStaffImportFile] = useState<File | null>(null);
  const [staffImportError, setStaffImportError] = useState<string | null>(null);
  const [isStaffParsing, setIsStaffParsing] = useState(false);
  const [previewStaff, setPreviewStaff] = useState<StaffMember[] | null>(null);
  const staffFileInputRef = useRef<HTMLInputElement>(null);

  const handleStaffFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStaffImportFile(file);
    setStaffImportError(null);
    setIsStaffParsing(true);
    setPreviewStaff(null);

    const ext = file.name.split('.').pop()?.toLowerCase();
    try {
      let imported: StaffMember[] = [];
      if (ext === 'xlsx' || ext === 'xls') {
        const rows = await parseExcelFile(file);
        if (!rows || rows.length === 0) throw new Error('File Excel rỗng!');
        imported = mapRowsToStaff(rows, targetStaffDept);
      } else if (ext === 'docx') {
        const text = await parseWordFile(file);
        if (!text || text.trim().length === 0) throw new Error('File Word rỗng!');
        imported = mapWordToStaff(text, targetStaffDept);
      } else {
        throw new Error('Định dạng file không hỗ trợ! Chọn .xlsx, .xls hoặc .docx');
      }

      if (imported.length === 0) {
        throw new Error('Không thể tìm thấy thông tin nhân sự hợp lệ trong file. Vui lòng kiểm tra tiêu đề cột (Họ tên, Ngày sinh, Chức vụ).');
      }

      setPreviewStaff(imported);
    } catch (err: any) {
      setStaffImportError(err?.message || 'Có lỗi xảy ra khi phân tích file.');
    } finally {
      setIsStaffParsing(false);
    }
  };

  const handleConfirmStaffImport = () => {
    if (previewStaff) {
      onUpdateStaff([...staff, ...previewStaff]);
      setIsStaffImportOpen(false);
      setStaffImportFile(null);
      setPreviewStaff(null);
    }
  };

  // Target department for staff list
  const targetStaffDept = userDepartment;
  const departmentStaff = staff.filter(s => s.department === targetStaffDept);

  const filteredStaff = departmentStaff.filter(s =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.dob.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStaffName || !newStaffDob || !newStaffRole) return;
    
    const newMember: StaffMember = {
      id: `staff-${Date.now()}`,
      name: newStaffName,
      dob: newStaffDob,
      role: newStaffRole,
      department: targetStaffDept
    };
    
    onUpdateStaff([...staff, newMember]);
    setNewStaffName('');
    setNewStaffDob('');
    setNewStaffRole('');
    setIsAdding(false);
  };

  const handleStartEdit = (member: StaffMember) => {
    setEditingStaffId(member.id);
    setEditStaffName(member.name);
    setEditStaffDob(member.dob);
    setEditStaffRole(member.role);
    setIsAdding(false);
  };

  const handleSaveEditStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editStaffName || !editStaffDob || !editStaffRole || !editingStaffId) return;
    
    const updatedStaff = staff.map(s => {
      if (s.id === editingStaffId) {
        return {
          ...s,
          name: editStaffName,
          dob: editStaffDob,
          role: editStaffRole
        };
      }
      return s;
    });
    
    onUpdateStaff(updatedStaff);
    setEditingStaffId(null);
  };

  const handleDeleteStaff = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa nhân sự này khỏi khoa phòng?')) {
      onUpdateStaff(staff.filter(s => s.id !== id));
    }
  };

  // Department-specific criteria
  const myCriteria = criteria.filter(c => c.department === userDepartment);
  const otherCriteria = criteria.filter(c => c.department !== userDepartment);

  const completedCount = myCriteria.filter(c => c.status === 'Đã hoàn thành').length;
  const inProgressCount = myCriteria.filter(c => c.status === 'Đang thực hiện').length;
  const notStartedCount = myCriteria.filter(c => c.status === 'Chưa thực hiện').length;

  const filteredMyCriteria = myCriteria.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="department-view" className="space-y-6 max-w-6xl mx-auto p-4 animate-fade-in">
      {/* Department Workboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: My department stats & checklist */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-4">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Không gian làm việc</span>
                <h2 className="text-lg font-black text-slate-800 tracking-tight">
                  {userDepartment}
                </h2>
              </div>
              
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={subTab === 'criteria' ? "Tìm nhanh tiêu chí của tôi..." : "Tìm nhanh nhân sự..."}
                  className="w-full pl-8 pr-3 py-2 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-500/20 bg-white text-slate-800 font-medium"
                />
              </div>
            </div>

            {/* Sub-tab Navigation */}
            <div className="flex border-b border-slate-100 mb-5 gap-6">
              <button
                onClick={() => { setSubTab('criteria'); setSearchTerm(''); }}
                className={`pb-3 text-xs font-black uppercase tracking-wider relative transition-all cursor-pointer ${
                  subTab === 'criteria'
                    ? 'text-blue-600 border-b-2 border-blue-600 font-bold'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                Tiêu chí Chất lượng
              </button>
              <button
                onClick={() => { setSubTab('staff'); setSearchTerm(''); }}
                className={`pb-3 text-xs font-black uppercase tracking-wider relative transition-all cursor-pointer flex items-center gap-1.5 ${
                  subTab === 'staff'
                    ? 'text-blue-600 border-b-2 border-blue-600 font-bold'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                Danh sách Nhân sự ({departmentStaff.length})
              </button>
            </div>

            {subTab === 'criteria' ? (
              <>
                {/* Department stats */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  <div className="bg-emerald-50/50 border border-emerald-100 p-3.5 rounded-2xl text-center">
                    <span className="block text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Đã hoàn thành</span>
                    <span className="text-2xl font-black text-emerald-800 tracking-tight">{completedCount}</span>
                  </div>
                  <div className="bg-blue-50/50 border border-blue-100 p-3.5 rounded-2xl text-center">
                    <span className="block text-[10px] font-bold text-blue-700 uppercase tracking-wider">Đang thực hiện</span>
                    <span className="text-2xl font-black text-blue-800 tracking-tight">{inProgressCount}</span>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 p-3.5 rounded-2xl text-center">
                    <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Chưa bắt đầu</span>
                    <span className="text-2xl font-black text-slate-700 tracking-tight">{notStartedCount}</span>
                  </div>
                </div>

                {/* My criteria list */}
                {userRole === 'leader' ? (
                  <div className="p-8 text-center text-slate-400 space-y-2 border border-dashed border-slate-200 rounded-2xl">
                    <Building2 className="w-10 h-10 mx-auto stroke-1" />
                    <p className="text-xs font-bold text-slate-700">Ban Giám đốc có quyền quản lý toàn diện.</p>
                    <p className="text-[11px] text-slate-400">Vui lòng sử dụng tính năng "Theo dõi các Khoa phòng khác" phía bên phải hoặc Bảng điều khiển (Dashboard) để xem tiêu chí của từng khoa cụ thể.</p>
                  </div>
                ) : filteredMyCriteria.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 space-y-2 border border-dashed border-slate-200 rounded-2xl">
                    <CheckCircle2 className="w-10 h-10 mx-auto text-emerald-500 stroke-1" />
                    <p className="text-xs font-bold text-slate-700">Khoa/phòng của bạn hiện không phụ trách tiêu chí nào cần đánh giá gấp.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Tiêu chí được phân công phụ trách</h3>
                    {filteredMyCriteria.map(c => (
                      <div
                        key={c.id}
                        onClick={() => onSelectCriterion(c)}
                        className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 bg-white hover:shadow-xs transition-all cursor-pointer flex items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 bg-blue-50 border border-blue-100 text-blue-700 text-[10px] font-mono font-bold rounded-lg shadow-3xs">
                              {c.code}
                            </span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{c.sectionName}</span>
                          </div>
                          <h4 className="text-xs font-bold text-slate-800 line-clamp-1">{c.name}</h4>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-slate-500 font-medium">
                            <span>Đích đạt: Mức {c.targetLevel}</span>
                            <span>Hiện tại: Mức {c.currentLevel}</span>
                            <span className="text-amber-600 font-bold">Hạn chót: {c.deadline}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border shadow-3xs ${
                            c.status === 'Đã hoàn thành'
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                              : c.status === 'Đang thực hiện'
                              ? 'bg-blue-50 border-blue-200 text-blue-700'
                              : 'bg-slate-50 border-slate-200 text-slate-500'
                          }`}>
                            {c.status}
                          </span>
                          <ChevronRight className="w-4 h-4 text-slate-400" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-4">
                {/* Staff Control Header */}
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-slate-400" />
                    Danh sách Nhân sự ({departmentStaff.length} cán bộ)
                  </h3>
                  
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsStaffImportOpen(true)}
                      className="px-3 py-1.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 rounded-lg text-[11px] font-black tracking-tight flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <FileUp className="w-3.5 h-3.5" />
                      Nhập Excel / Word
                    </button>
                    <button
                      type="button"
                      onClick={() => { setIsAdding(true); setEditingStaffId(null); }}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-[11px] font-black tracking-tight flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      Thêm Nhân sự
                    </button>
                  </div>
                </div>

                {/* Adding Staff Form */}
                {isAdding && (
                  <form onSubmit={handleAddStaff} className="p-4 border border-blue-200 bg-blue-50/20 rounded-2xl space-y-3.5 animate-fade-in shadow-2xs">
                    <div className="flex items-center justify-between border-b border-blue-100 pb-2">
                      <h4 className="text-xs font-extrabold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
                        <UserPlus className="w-4 h-4" />
                        Thêm nhân sự mới vào {targetStaffDept}
                      </h4>
                      <button type="button" onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-600 p-0.5">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Họ và tên</label>
                        <input
                          type="text"
                          required
                          value={newStaffName}
                          onChange={(e) => setNewStaffName(e.target.value)}
                          placeholder="Ví dụ: BS. CKI. Nguyễn Văn A"
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none bg-white text-slate-800 font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Ngày sinh</label>
                        <input
                          type="text"
                          required
                          value={newStaffDob}
                          onChange={(e) => setNewStaffDob(e.target.value)}
                          placeholder="Ví dụ: 23/01/1978"
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none bg-white text-slate-800 font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Chức vụ/Vai trò</label>
                        <input
                          type="text"
                          required
                          value={newStaffRole}
                          onChange={(e) => setNewStaffRole(e.target.value)}
                          placeholder="Ví dụ: Bác sĩ điều trị"
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none bg-white text-slate-800 font-medium"
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end gap-2 text-[11px] pt-1">
                      <button
                        type="button"
                        onClick={() => setIsAdding(false)}
                        className="px-3 py-1.5 border border-slate-200 text-slate-500 rounded-lg hover:bg-slate-100 font-bold transition-colors"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 bg-blue-600 text-white font-black rounded-lg hover:bg-blue-700 shadow-3xs transition-colors"
                      >
                        Xác nhận Thêm
                      </button>
                    </div>
                  </form>
                )}

                {/* Editing Staff Form */}
                {editingStaffId && (
                  <form onSubmit={handleSaveEditStaff} className="p-4 border border-amber-200 bg-amber-50/20 rounded-2xl space-y-3.5 animate-fade-in shadow-2xs">
                    <div className="flex items-center justify-between border-b border-amber-100 pb-2">
                      <h4 className="text-xs font-extrabold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Edit2 className="w-4 h-4" />
                        Sửa thông tin nhân sự
                      </h4>
                      <button type="button" onClick={() => setEditingStaffId(null)} className="text-slate-400 hover:text-slate-600 p-0.5">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Họ và tên</label>
                        <input
                          type="text"
                          required
                          value={editStaffName}
                          onChange={(e) => setEditStaffName(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none bg-white text-slate-800 font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Ngày sinh</label>
                        <input
                          type="text"
                          required
                          value={editStaffDob}
                          onChange={(e) => setEditStaffDob(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none bg-white text-slate-800 font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Chức vụ/Vai trò</label>
                        <input
                          type="text"
                          required
                          value={editStaffRole}
                          onChange={(e) => setEditStaffRole(e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none bg-white text-slate-800 font-medium"
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end gap-2 text-[11px] pt-1">
                      <button
                        type="button"
                        onClick={() => setEditingStaffId(null)}
                        className="px-3 py-1.5 border border-slate-200 text-slate-500 rounded-lg hover:bg-slate-100 font-bold transition-colors"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 bg-amber-600 text-white font-black rounded-lg hover:bg-amber-700 shadow-3xs transition-colors"
                      >
                        Lưu Thay Đổi
                      </button>
                    </div>
                  </form>
                )}

                {/* Staff Members List */}
                {filteredStaff.length === 0 ? (
                  <div className="p-12 text-center text-slate-400 space-y-2.5 border border-dashed border-slate-200 rounded-2xl">
                    <Users className="w-10 h-10 mx-auto stroke-1" />
                    <p className="text-xs font-bold text-slate-700">Chưa có hoặc không tìm thấy nhân sự nào khớp từ khóa.</p>
                    <p className="text-[11px] text-slate-400 leading-normal max-w-sm mx-auto">
                      Bạn có thể bắt đầu bằng cách nhấn nút "Thêm Nhân sự" để bổ sung danh sách cán bộ quản lý, bác sĩ hoặc điều dưỡng của đơn vị.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[520px] overflow-y-auto pr-1 scrollbar-thin">
                    {filteredStaff.map((member, idx) => (
                      <div
                        key={member.id}
                        className="p-4 bg-slate-50/40 hover:bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between gap-4 transition-all hover:shadow-2xs"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-700 text-xs font-extrabold shrink-0">
                            {idx + 1}
                          </div>
                          <div className="space-y-0.5">
                            <h4 className="text-xs font-extrabold text-slate-800 tracking-tight">{member.name}</h4>
                            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-medium">
                              <span className="flex items-center gap-0.5 text-slate-500">
                                <Calendar className="w-3 h-3 text-slate-400" />
                                {member.dob}
                              </span>
                              <span>•</span>
                              <span className="flex items-center gap-0.5 text-blue-600 font-bold bg-blue-50 border border-blue-100/50 px-1.5 py-0.2 rounded">
                                <Briefcase className="w-2.5 h-2.5 text-blue-500" />
                                {member.role}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleStartEdit(member)}
                            className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                            title="Chỉnh sửa thông tin"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStaff(member.id)}
                            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="Xóa cán bộ"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right column: Monitoring other departments (Leaders Only) */}
        {userRole === 'leader' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-3 mb-3">
                Theo dõi các Khoa phòng khác
              </h3>
              <p className="text-[11px] text-slate-400 leading-relaxed mb-4 font-medium">
                Nhằm tăng tính phối hợp và đồng bộ trong toàn viện, các khoa phòng có thể xem danh sách và hồ sơ minh chứng của các đơn vị bạn (Quyền xem, không chỉnh sửa).
              </p>

              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1 scrollbar-thin">
                {otherCriteria.map(c => (
                  <div
                    key={c.id}
                    onClick={() => onSelectCriterion(c)}
                    className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-200 transition-colors cursor-pointer flex items-center justify-between gap-2 shadow-3xs"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] font-mono font-bold text-slate-500 bg-slate-200/50 px-1 py-0.5 rounded-md">{c.code}</span>
                        <span className="text-[9px] font-bold text-slate-400 truncate max-w-[120px]">{c.department}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-700 truncate mt-1">{c.name}</h4>
                    </div>
                    <span className="text-[9px] bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-lg whitespace-nowrap shrink-0 font-bold shadow-3xs">
                      Mức {c.currentLevel}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal Nhập nhân sự từ Excel / Word */}
      {isStaffImportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[85vh]">
            {/* Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <FileUp className="w-5 h-5 text-indigo-600" />
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Nhập danh sách Nhân sự khoa phòng</h3>
              </div>
              <button 
                onClick={() => {
                  setIsStaffImportOpen(false);
                  setStaffImportFile(null);
                  setPreviewStaff(null);
                  setStaffImportError(null);
                }}
                className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer text-lg font-black"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="p-4 rounded-xl border border-blue-100 bg-blue-50/25 flex items-start gap-2.5 text-xs font-semibold text-slate-600 leading-relaxed">
                <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800 mb-1">Hướng dẫn chuẩn bị dữ liệu nhân sự:</p>
                  <ul className="list-disc list-inside space-y-1 text-slate-500 font-medium pl-1">
                    <li><strong>Dành cho file Excel (.xlsx, .xls):</strong> Bảng tính cần có các cột tiêu đề chứa từ khóa: <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Họ tên</code>, <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Ngày sinh</code>, <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Chức vụ</code> (hoặc vai trò).</li>
                    <li><strong>Dành cho file Word (.docx):</strong> Ghi mỗi cán bộ trên một dòng, các cột ngăn cách bởi dấu phẩy, dấu gạch ngang hoặc tab. Ví dụ: <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">BS. Nguyễn Văn A - 23/10/1985 - Bác sĩ điều trị</code>.</li>
                  </ul>
                </div>
              </div>

              {staffImportError && (
                <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold rounded-xl flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{staffImportError}</span>
                </div>
              )}

              {/* Upload drag drop or select */}
              {!previewStaff && (
                <div
                  onClick={() => staffFileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-indigo-400 p-8 rounded-2xl text-center cursor-pointer transition-all duration-200 group flex flex-col items-center justify-center"
                >
                  <input
                    type="file"
                    ref={staffFileInputRef}
                    onChange={handleStaffFileChange}
                    className="hidden"
                    accept=".xlsx,.xls,.docx"
                  />
                  <UploadCloud className="w-10 h-10 text-slate-400 group-hover:text-indigo-500 mb-2 transition-colors" />
                  <p className="text-xs font-bold text-slate-700">Kéo thả file danh sách nhân sự hoặc Click để duyệt</p>
                  <p className="text-[10px] text-slate-400 mt-1 font-semibold">Hỗ trợ Excel (.xlsx, .xls) hoặc Word (.docx)</p>
                </div>
              )}

              {isStaffParsing && (
                <div className="py-6 text-center text-slate-500 space-y-2">
                  <RefreshCw className="w-7 h-7 animate-spin mx-auto text-indigo-600" />
                  <p className="text-xs font-bold text-slate-700">Đang đọc và phân tích dữ liệu cán bộ...</p>
                </div>
              )}

              {/* Preview table */}
              {previewStaff && previewStaff.length > 0 && (
                <div className="space-y-2.5 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Phát hiện ({previewStaff.length}) nhân sự mới để nhập vào khoa phòng:</h4>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewStaff(null);
                        setStaffImportFile(null);
                        setStaffImportError(null);
                      }}
                      className="text-xs text-rose-600 font-bold hover:underline"
                    >
                      Chọn file khác
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-xl overflow-hidden max-h-[220px] overflow-y-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                          <th className="p-2 font-bold pl-3">STT</th>
                          <th className="p-2 font-bold">Họ và tên</th>
                          <th className="p-2 font-bold">Ngày sinh</th>
                          <th className="p-2 font-bold">Chức vụ/Vai trò</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {previewStaff.map((p, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50 font-semibold text-slate-700">
                            <td className="p-2 pl-3 text-slate-400">{idx + 1}</td>
                            <td className="p-2 font-extrabold">{p.name}</td>
                            <td className="p-2 text-slate-500">{p.dob}</td>
                            <td className="p-2">
                              <span className="px-2 py-0.5 bg-blue-50 border border-blue-100 text-[10px] text-blue-700 rounded font-bold">
                                {p.role}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsStaffImportOpen(false);
                  setStaffImportFile(null);
                  setPreviewStaff(null);
                  setStaffImportError(null);
                }}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-500 transition-colors cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                disabled={!previewStaff}
                onClick={handleConfirmStaffImport}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:border-transparent active:scale-95 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xs border border-indigo-500 flex items-center gap-1"
              >
                <Check className="w-4 h-4" /> Xác nhận Nhập nhân sự
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

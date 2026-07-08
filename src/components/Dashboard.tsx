import React, { useState, useRef } from 'react';
import { Criterion, UserRole } from '../types';
import { 
  FileDown, 
  Calendar, 
  Search, 
  SlidersHorizontal, 
  ArrowUpDown, 
  ChevronRight, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  BarChart3, 
  PieChart, 
  ShieldAlert,
  FileUp,
  UploadCloud,
  X,
  Info,
  Check
} from 'lucide-react';
import { DEPARTMENTS, SECTION_NAMES, CRITERIA_METADATA } from '../data';
import { parseExcelFile, parseWordFile, mapRowsToCriteria, mapWordToCriteria } from '../utils/importParser';

interface DashboardProps {
  criteria: Criterion[];
  userRole: UserRole;
  userDepartment: string;
  onSelectCriterion: (c: Criterion) => void;
  onExportExcel: () => void;
  onExportPDF: () => void;
  spreadsheetUrl: string | null;
  onSync: () => void;
  isSyncing: boolean;
  onAddCriterion: (c: Criterion) => void;
  onUpdateCriteria: (newCriteria: Criterion[]) => void;
}

export default function Dashboard({
  criteria,
  userRole,
  userDepartment,
  onSelectCriterion,
  onExportExcel,
  onExportPDF,
  spreadsheetUrl,
  onSync,
  isSyncing,
  onAddCriterion,
  onUpdateCriteria
}: DashboardProps) {
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState<'ALL' | 'A' | 'B' | 'C' | 'D' | 'E'>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<'ALL' | 'Chưa thực hiện' | 'Đang thực hiện' | 'Đã hoàn thành'>('ALL');
  const [selectedDept, setSelectedDept] = useState<'ALL' | string>('ALL');

  // Add Criterion Modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedMoHCriterion, setSelectedMoHCriterion] = useState('');
  const [addCode, setAddCode] = useState('');
  const [addName, setAddName] = useState('');
  const [addDescription, setAddDescription] = useState('');
  const [addDept, setAddDept] = useState('Phòng Kế hoạch tổng hợp');
  const [addModelTargetLevel, setAddModelTargetLevel] = useState(4);
  const [addModelCurrentLevel, setAddModelCurrentLevel] = useState(2);
  const [addError, setAddError] = useState('');

  // Dashboard Bulk Import States
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importError, setImportError] = useState<string | null>(null);
  const [importType, setImportType] = useState<'excel' | 'word' | null>(null);
  const [isParsing, setIsParsing] = useState(false);
  const [previewCriteria, setPreviewCriteria] = useState<Criterion[] | null>(null);
  const [previewChanges, setPreviewChanges] = useState<{
    code: string;
    name: string;
    oldLevel: number;
    newLevel: number;
    oldStatus: string;
    newStatus: string;
    oldDept: string;
    newDept: string;
    hasDiff: boolean;
  }[]>([]);
  const dashboardFileInputRef = useRef<HTMLInputElement>(null);

  const handleDashboardFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processDashboardFile(file);
  };

  const processDashboardFile = async (file: File) => {
    setImportFile(file);
    setImportError(null);
    setIsParsing(true);
    setPreviewCriteria(null);
    setPreviewChanges([]);

    const ext = file.name.split('.').pop()?.toLowerCase();
    
    try {
      let updatedCriteria: Criterion[] = [];

      if (ext === 'xlsx' || ext === 'xls') {
        setImportType('excel');
        const rows = await parseExcelFile(file);
        if (!rows || rows.length === 0) {
          throw new Error('File Excel rỗng hoặc không đúng định dạng!');
        }
        updatedCriteria = mapRowsToCriteria(rows, criteria);
      } else if (ext === 'docx') {
        setImportType('word');
        const text = await parseWordFile(file);
        if (!text || text.trim().length === 0) {
          throw new Error('Văn bản Word rỗng hoặc không trích xuất được ký tự!');
        }
        updatedCriteria = mapWordToCriteria(text, criteria);
      } else {
        throw new Error('Định dạng file không hỗ trợ! Vui lòng chọn file Excel (.xlsx, .xls) hoặc Word (.docx)');
      }

      // Generate visual diff preview
      const changesList: typeof previewChanges = [];
      let diffCount = 0;

      criteria.forEach(oldItem => {
        const newItem = updatedCriteria.find(item => item.code === oldItem.code);
        if (newItem) {
          const hasDiff = 
            oldItem.currentLevel !== newItem.currentLevel ||
            oldItem.targetLevel !== newItem.targetLevel ||
            oldItem.status !== newItem.status ||
            oldItem.department !== newItem.department ||
            oldItem.improvementPlan !== newItem.improvementPlan;

          if (hasDiff) diffCount++;

          changesList.push({
            code: oldItem.code,
            name: oldItem.name,
            oldLevel: oldItem.currentLevel,
            newLevel: newItem.currentLevel,
            oldStatus: oldItem.status,
            newStatus: newItem.status,
            oldDept: oldItem.department,
            newDept: newItem.department,
            hasDiff
          });
        }
      });

      setPreviewCriteria(updatedCriteria);
      setPreviewChanges(changesList);

      if (diffCount === 0) {
        setImportError('Cảnh báo: Không phát hiện sự thay đổi số liệu nào so với dữ liệu hiện tại trên hệ thống.');
      }
    } catch (err: any) {
      console.error(err);
      setImportError(err?.message || 'Có lỗi xảy ra trong quá trình đọc và phân tích dữ liệu file.');
    } finally {
      setIsParsing(false);
    }
  };

  const handleConfirmImport = () => {
    if (previewCriteria) {
      onUpdateCriteria(previewCriteria);
      // Close and clear
      setIsImportModalOpen(false);
      setImportFile(null);
      setPreviewCriteria(null);
      setPreviewChanges([]);
      setImportError(null);
    }
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAddError('');

    if (!addCode.trim()) {
      setAddError('Vui lòng nhập Mã tiêu chí!');
      return;
    }
    if (!addName.trim()) {
      setAddError('Vui lòng nhập Tên tiêu chí chất lượng!');
      return;
    }
    if (!addDept) {
      setAddError('Vui lòng chọn Khoa phòng phụ trách!');
      return;
    }

    const trimmedCode = addCode.trim().toUpperCase();
    const isCodeExists = criteria.some(c => c.code.toUpperCase() === trimmedCode);
    if (isCodeExists) {
      setAddError(`Mã tiêu chí "${trimmedCode}" đã tồn tại trong hệ thống!`);
      return;
    }

    const firstChar = trimmedCode.charAt(0);
    const validSection = ['A', 'B', 'C', 'D', 'E'].includes(firstChar) ? (firstChar as 'A' | 'B' | 'C' | 'D' | 'E') : 'E';

    // Map departments to their default evaluators
    let defaultEvaluator = 'Trương Đặng Huyền Linh';
    if (addDept === 'Phòng Điều dưỡng') defaultEvaluator = 'ThS. ĐD. Trương Thanh Phong';
    else if (addDept === 'Khoa Kiểm soát nhiễm khuẩn') defaultEvaluator = 'ĐD. Hồ Thanh Thiên';
    else if (addDept === 'Phòng Công nghệ thông tin') defaultEvaluator = 'KS. Trần Như Công';
    else if (addDept === 'Phòng Tài chính kế toán') defaultEvaluator = 'KT. Lâm Hồng Yến';
    else if (addDept === 'Phòng Kế hoạch tổng hợp') defaultEvaluator = 'Trương Đặng Huyền Linh';
    else if (addDept === 'Phòng Quản lý chất lượng') defaultEvaluator = 'DS.CKI. Ngô Kiều Quyên';
    else if (addDept === 'Khoa Hồi sức tích cực') defaultEvaluator = 'ThS. Nguyễn Văn Thắng';
    else if (addDept === 'Khoa Khám bệnh' || addDept === 'Khoa Cấp cứu') defaultEvaluator = 'ThS. Lê Thị Mai';
    else if (addDept === 'Khoa Sản') defaultEvaluator = 'BSCKI. Lê Thanh Thủy';
    else if (addDept === 'Khoa Nhi') defaultEvaluator = 'BSCKI. Vũ Quốc Đạt';
    else if (addDept === 'Phòng Tổ chức cán bộ' || addDept === 'Phòng Hành chính quản trị' || addDept === 'Phòng Tổ chức hành chính') defaultEvaluator = 'KS. Trần Minh Quang';
    else if (addDept === 'Khoa Ngoại tổng hợp') defaultEvaluator = 'ThS. Nguyễn Văn Hải';
    else if (addDept === 'Khoa Ngoại PT-GMHS') defaultEvaluator = 'BS. CKII. Mai Quang Hiệp';
    else if (addDept === 'Khoa CĐHA-TDCN') defaultEvaluator = 'BS. CKI. Trần Lê Dung';
    else if (addDept === 'Khoa Xét nghiệm') defaultEvaluator = 'CKI. XN. Bùi Hoàng Minh';
    else if (addDept === 'Khoa Dược') defaultEvaluator = 'DS. Trịnh Nhựt Minh';

    const defaultDeadline = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    const newCriterion: Criterion = {
      id: trimmedCode.replace(/\./g, '-'),
      section: validSection,
      sectionName: SECTION_NAMES[validSection],
      code: trimmedCode,
      name: addName.trim(),
      description: addDescription.trim() || addName.trim(),
      department: addDept,
      targetLevel: Number(addModelTargetLevel),
      currentLevel: Number(addModelCurrentLevel),
      status: 'Chưa thực hiện',
      deadline: defaultDeadline,
      evaluator: defaultEvaluator,
      improvementPlan: '',
      evidence: []
    };

    onAddCriterion(newCriterion);

    // Reset form
    setSelectedMoHCriterion('');
    setAddCode('');
    setAddName('');
    setAddDescription('');
    setAddDept('Phòng Kế hoạch tổng hợp');
    setAddModelTargetLevel(4);
    setAddModelCurrentLevel(2);
    setAddError('');
    setIsAddModalOpen(false);
  };

  // Filter accessible criteria
  const accessibleCriteria = userRole === 'leader' ? criteria : criteria.filter(c => c.department === userDepartment);

  // Stats calculation
  const total = accessibleCriteria.length;
  const completed = accessibleCriteria.filter(c => c.status === 'Đã hoàn thành').length;
  const inProgress = accessibleCriteria.filter(c => c.status === 'Đang thực hiện').length;
  const notStarted = accessibleCriteria.filter(c => c.status === 'Chưa thực hiện').length;

  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  // Calculate average quality score (average of levels)
  const totalScore = accessibleCriteria.reduce((sum, c) => sum + c.currentLevel, 0);
  const averageScore = total > 0 ? (totalScore / total).toFixed(2) : '0.00';

  // Real-world MOH Quality metrics calculations
  const metMoH3Plus = accessibleCriteria.filter(c => c.currentLevel >= 3).length;
  const metMoH3PlusPercent = total > 0 ? Math.round((metMoH3Plus / total) * 100) : 0;
  const metMoH4Plus = accessibleCriteria.filter(c => c.currentLevel >= 4).length;
  const metMoH4PlusPercent = total > 0 ? Math.round((metMoH4Plus / total) * 100) : 0;
  const level1Count = accessibleCriteria.filter(c => c.currentLevel === 1).length;
  const gapCount = accessibleCriteria.filter(c => c.currentLevel < c.targetLevel).length;

  // Section averages
  const sections: ('A' | 'B' | 'C' | 'D' | 'E')[] = ['A', 'B', 'C', 'D', 'E'];
  const sectionStats = sections.map(sec => {
    const secCriteria = accessibleCriteria.filter(c => c.section === sec);
    const secTotal = secCriteria.length;
    const secSum = secCriteria.reduce((sum, c) => sum + c.currentLevel, 0);
    const secAvg = secTotal > 0 ? (secSum / secTotal).toFixed(2) : '0.00';
    return {
      sec,
      name: sec === 'A' ? 'Hướng vào người bệnh' : sec === 'B' ? 'Phát triển nguồn nhân lực' : sec === 'C' ? 'Hoạt động chuyên môn' : sec === 'D' ? 'Cải tiến chất lượng' : 'Tiêu chí đặc thù',
      avg: Number(secAvg),
      total: secTotal,
      completed: secCriteria.filter(c => c.status === 'Đã hoàn thành').length
    };
  });

  // Level distributions
  const levelCounts = [1, 2, 3, 4, 5].map(lvl => {
    const count = accessibleCriteria.filter(c => c.currentLevel === lvl).length;
    return { level: lvl, count };
  });

  // Distinct departments for filter list
  const depts = Array.from(new Set(accessibleCriteria.map(c => c.department)));

  // Filtered criteria list
  const filteredCriteria = accessibleCriteria.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.evaluator.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSection = selectedSection === 'ALL' || c.section === selectedSection;
    const matchesStatus = selectedStatus === 'ALL' || c.status === selectedStatus;
    const matchesDept = selectedDept === 'ALL' || c.department === selectedDept;

    return matchesSearch && matchesSection && matchesStatus && matchesDept;
  });

  return (
    <div id="hospital-dashboard" className="space-y-6 animate-fade-in p-1 sm:p-2 bg-slate-50/50 rounded-2xl">
      {/* Bento Grid: Core Analytics & Actions */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Card 1: Progress Hero Card */}
        <div className="col-span-12 md:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between hover:shadow-sm transition-all duration-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-full blur-2xl opacity-50 -mr-6 -mt-6"></div>
          <div className="relative">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Tiến độ tổng thể</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-slate-800 tracking-tight">{progressPercent}%</span>
              <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-full">↑ 4.2% so với tháng trước</span>
            </div>
          </div>
          
          <div className="relative h-36 flex items-center justify-center my-4">
            <svg className="w-28 h-28 transform -rotate-90">
              <circle cx="56" cy="56" r="48" stroke="#f1f5f9" strokeWidth="10" fill="transparent" />
              <circle 
                cx="56" 
                cy="56" 
                r="48" 
                stroke="#2563eb" 
                strokeWidth="10" 
                fill="transparent" 
                strokeDasharray="301.6" 
                strokeDashoffset={301.6 - (301.6 * progressPercent) / 100} 
                className="transition-all duration-1000 ease-out" 
                strokeLinecap="round" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-extrabold text-slate-800">{completed}/{total}</span>
              <span className="text-[9px] text-slate-400 uppercase font-black">Tiêu chí đạt</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="space-y-0.5">
              <div className="flex justify-between text-[10px] font-bold text-slate-500">
                <span>Phần A: Hướng vào người bệnh</span>
                <span className="text-slate-800 font-bold">
                  {sectionStats.find(s => s.sec === 'A')?.completed || 0}/{sectionStats.find(s => s.sec === 'A')?.total || 0}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${((sectionStats.find(s => s.sec === 'A')?.completed || 0) / (sectionStats.find(s => s.sec === 'A')?.total || 1)) * 100}%` }}
                />
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex justify-between text-[10px] font-bold text-slate-500">
                <span>Phần B: Phát triển nguồn nhân lực</span>
                <span className="text-slate-800 font-bold">
                  {sectionStats.find(s => s.sec === 'B')?.completed || 0}/{sectionStats.find(s => s.sec === 'B')?.total || 0}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${((sectionStats.find(s => s.sec === 'B')?.completed || 0) / (sectionStats.find(s => s.sec === 'B')?.total || 1)) * 100}%` }}
                />
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex justify-between text-[10px] font-bold text-slate-500">
                <span>Phần C: Hoạt động chuyên môn</span>
                <span className="text-slate-800 font-bold">
                  {sectionStats.find(s => s.sec === 'C')?.completed || 0}/{sectionStats.find(s => s.sec === 'C')?.total || 0}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${((sectionStats.find(s => s.sec === 'C')?.completed || 0) / (sectionStats.find(s => s.sec === 'C')?.total || 1)) * 100}%` }}
                />
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex justify-between text-[10px] font-bold text-slate-500">
                <span>Phần D: Cải tiến chất lượng</span>
                <span className="text-slate-800 font-bold">
                  {sectionStats.find(s => s.sec === 'D')?.completed || 0}/{sectionStats.find(s => s.sec === 'D')?.total || 0}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${((sectionStats.find(s => s.sec === 'D')?.completed || 0) / (sectionStats.find(s => s.sec === 'D')?.total || 1)) * 100}%` }}
                />
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="flex justify-between text-[10px] font-bold text-slate-500">
                <span>Phần E: Tiêu chí đặc thù</span>
                <span className="text-slate-800 font-bold">
                  {sectionStats.find(s => s.sec === 'E')?.completed || 0}/{sectionStats.find(s => s.sec === 'E')?.total || 0}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-violet-500 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${((sectionStats.find(s => s.sec === 'E')?.completed || 0) / (sectionStats.find(s => s.sec === 'E')?.total || 1)) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: Department Status Card */}
        <div className="col-span-12 md:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between hover:shadow-sm transition-all duration-300">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tiến độ theo Phần</h3>
              <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-black uppercase">5 Phần chính</span>
            </div>
            
            <div className="space-y-2.5">
              {/* Row mapping our sections */}
              {sectionStats.map((stat) => (
                <div key={stat.sec} className="grid grid-cols-12 items-center p-2.5 bg-slate-50 rounded-xl border border-slate-100/80 hover:border-slate-200 transition-colors">
                  <div className="col-span-6 font-bold text-slate-700 text-xs italic truncate">
                    Phần {stat.sec}: {stat.name}
                  </div>
                  <div className="col-span-3 flex justify-center">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase ${
                      stat.avg >= 4.0 ? 'bg-emerald-100 text-emerald-800' :
                      stat.avg >= 3.0 ? 'bg-blue-100 text-blue-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {stat.avg >= 4.0 ? 'Mức Tốt' : stat.avg >= 3.0 ? 'Mức Khá' : 'Mức Đạt'}
                    </span>
                  </div>
                  <div className="col-span-3 text-right font-mono font-bold text-slate-600 text-xs">
                    {stat.completed}/{stat.total}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500 font-medium">
            <span>Điểm đánh giá Trung bình:</span>
            <span className="font-extrabold text-blue-600 text-sm">{averageScore} / 5.0</span>
          </div>
        </div>

        {/* Card 3: Notifications Timeline Card */}
        <div className="col-span-12 md:col-span-3 bg-slate-900 rounded-2xl shadow-sm p-6 text-white flex flex-col justify-between hover:shadow-md transition-all duration-300">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Thông báo & Nhắc hạn</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-1 h-8 bg-red-500 rounded-full shrink-0"></div>
                <div>
                  <p className="text-xs font-bold text-red-400">Tiêu chí cần cải tiến</p>
                  <p className="text-[10px] text-slate-400 leading-snug">Có {criteria.filter(c => c.currentLevel < c.targetLevel).length} tiêu chí tự đánh giá thấp hơn mức đích.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-1 h-8 bg-orange-400 rounded-full shrink-0"></div>
                <div>
                  <p className="text-xs font-bold text-orange-300">Đang triển khai hồ sơ</p>
                  <p className="text-[10px] text-slate-400 leading-snug">Có {inProgress} tiêu chí đang thu thập hồ sơ và minh chứng kiểm chứng.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-1 h-8 bg-blue-400 rounded-full shrink-0"></div>
                <div>
                  <p className="text-xs font-bold text-blue-300">Chưa thực hiện báo cáo</p>
                  <p className="text-[10px] text-slate-400 leading-snug">Có {notStarted} chỉ số chưa khởi động hoạt động tự đánh giá.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-slate-800/80">
            <div className="text-[10px] text-slate-500 mb-2 italic">Hệ thống đồng bộ thời gian thực</div>
            <button 
              onClick={() => onSync()}
              disabled={isSyncing}
              className="w-full py-2 bg-slate-800 border border-slate-700/80 hover:bg-slate-700/90 text-white text-[11px] font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin' : ''}`} />
              Đồng bộ Ngay bây giờ
            </button>
          </div>
        </div>

        {/* Card 4: Quick Action & Summary Grid */}
        <div className="col-span-12 md:col-span-4 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-sm p-6 text-white flex flex-col justify-between hover:shadow-md transition-all duration-300">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-blue-200/80 mb-1">Hỗ trợ & Tùy chỉnh</h3>
              <p className="text-base font-bold text-white">Xuất bản báo cáo nhanh</p>
            </div>
            <div className="p-2 bg-white/10 rounded-xl text-white shadow-inner">
              <BarChart3 className="w-5 h-5" />
            </div>
          </div>
          
          <div className="my-4">
            <p className="text-xs leading-relaxed opacity-90 italic">
              Bạn đang ở chế độ xem tổng thể của Ban Giám Đốc. Dễ dàng kết xuất dữ liệu ra bảng tính Excel hoặc tài liệu PDF chuẩn hóa.
            </p>
            
            <div className="grid grid-cols-2 gap-3 mt-4">
              <button 
                onClick={onExportExcel}
                className="flex flex-col items-center justify-center p-3 bg-white/10 hover:bg-white/20 active:scale-95 rounded-xl transition-all cursor-pointer border border-white/10"
              >
                <span className="text-xl">📊</span>
                <span className="text-[9px] font-black uppercase mt-1 tracking-wider">Xuất Excel</span>
              </button>
              <button 
                onClick={onExportPDF}
                className="flex flex-col items-center justify-center p-3 bg-white/10 hover:bg-white/20 active:scale-95 rounded-xl transition-all cursor-pointer border border-white/10"
              >
                <span className="text-xl">🖨️</span>
                <span className="text-[9px] font-black uppercase mt-1 tracking-wider">In Báo cáo PDF</span>
              </button>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex justify-between items-center text-[9px] uppercase font-black tracking-widest text-blue-200">
            <span>Phục vụ đoàn kiểm tra</span>
            <span>v2.4.1 Stable</span>
          </div>
        </div>

        {/* Card 5: Level Distribution (Formally Chart 2) */}
        <div className="col-span-12 sm:col-span-6 md:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 hover:shadow-sm transition-all duration-300">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Phân bố Mức tiêu chí đạt được</h3>
            <span className="text-[10px] text-blue-600 font-bold bg-blue-50 px-1.5 py-0.5 rounded">{total} Tiêu chí</span>
          </div>

          <div className="space-y-2.5">
            {levelCounts.slice().reverse().map(item => {
              const countPercent = total > 0 ? (item.count / total) * 100 : 0;
              return (
                <div key={item.level} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-600 w-12 shrink-0">Mức {item.level}</span>
                  <div className="flex-1 bg-slate-50 h-5 rounded-lg overflow-hidden border border-slate-100 flex items-center">
                    <div 
                      className={`h-full opacity-90 transition-all duration-500 flex items-center pl-2 ${
                        item.level === 5 ? 'bg-emerald-500' : 
                        item.level === 4 ? 'bg-emerald-400' : 
                        item.level === 3 ? 'bg-blue-500' : 
                        item.level === 2 ? 'bg-amber-400' : 'bg-red-400'
                      }`}
                      style={{ width: `${countPercent}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-800 w-8 text-right font-mono">{item.count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Card 6: Live Sync Controller (Cloud link) */}
        <div className="col-span-12 sm:col-span-6 md:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 flex flex-col justify-between hover:shadow-sm transition-all duration-300">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Đồng bộ Google Sheets</h3>
              <span className="inline-flex items-center gap-1 text-[9px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-full font-black uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Live Link
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Toàn bộ dữ liệu tự đánh giá được lưu trữ tự động trên trang tính Google Sheets được cấu hình riêng cho tài khoản của bạn.
            </p>

            {spreadsheetUrl ? (
              <a 
                href={spreadsheetUrl} 
                target="_blank" 
                rel="noreferrer"
                className="block text-center text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200/80 p-2.5 rounded-xl border border-slate-200 transition-all cursor-pointer truncate"
              >
                🔗 Mở trang tính Google Sheets
              </a>
            ) : (
              <div className="bg-slate-50 text-slate-400 border border-slate-100 rounded-xl p-3 text-center text-xs font-medium italic">
                Chưa có liên kết trang tính Google Sheets
              </div>
            )}
          </div>

          <div className="mt-4 text-[10px] text-slate-400 font-medium text-center">
            {spreadsheetUrl ? 'Bảo mật bởi Google OAuth API' : 'Vui lòng nhấn đăng nhập để kích hoạt.'}
          </div>
        </div>

      </div>


      {/* MOH Quality Executive KPIs */}
      <div id="moh-executive-kpis" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
        {/* KPI 1: % >= Level 3 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-xs transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-50 rounded-bl-3xl opacity-50 group-hover:scale-110 transition-transform duration-300"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Đạt Chuẩn Bộ Y Tế (≥ Mức 3)</span>
            <div className="p-1.5 bg-emerald-50 rounded-lg text-emerald-600">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-800 tracking-tight">{metMoH3PlusPercent}%</span>
            <span className="text-[11px] font-bold text-slate-500 font-mono">({metMoH3Plus}/{total})</span>
          </div>
          <div className="mt-3">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full transition-all duration-500" style={{ width: `${metMoH3PlusPercent}%` }}></div>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2 font-medium">Yêu cầu cốt lõi tối thiểu để duy trì giấy phép hoạt động bệnh viện.</p>
        </div>

        {/* KPI 2: % >= Level 4-5 (Excellent) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-xs transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-blue-50 rounded-bl-3xl opacity-50 group-hover:scale-110 transition-transform duration-300"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Tiêu Chí Xuất Sắc (Mức 4 & 5)</span>
            <div className="p-1.5 bg-blue-50 rounded-lg text-blue-600">
              <BarChart3 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-800 tracking-tight">{metMoH4PlusPercent}%</span>
            <span className="text-[11px] font-bold text-slate-500 font-mono">({metMoH4Plus}/{total})</span>
          </div>
          <div className="mt-3">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full rounded-full transition-all duration-500" style={{ width: `${metMoH4PlusPercent}%` }}></div>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2 font-medium">Tỷ lệ tiêu chuẩn chất lượng cao phục vụ xây dựng Thương hiệu.</p>
        </div>

        {/* KPI 3: Level 1 Count (Điểm Liệt) */}
        <div className={`rounded-2xl border p-5 hover:shadow-xs transition-all duration-300 relative overflow-hidden group ${
          level1Count > 0 
            ? 'bg-rose-50/30 border-rose-200' 
            : 'bg-white border-slate-200'
        }`}>
          <div className="absolute top-0 right-0 w-16 h-16 bg-rose-50 rounded-bl-3xl opacity-50 group-hover:scale-110 transition-transform duration-300"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-extrabold text-rose-500 uppercase tracking-widest">Cảnh Báo Điểm Liệt (Mức 1)</span>
            <div className="p-1.5 bg-rose-50 rounded-lg text-rose-600">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className={`text-3xl font-black tracking-tight ${level1Count > 0 ? 'text-rose-600' : 'text-slate-800'}`}>{level1Count}</span>
            <span className="text-xs font-semibold text-slate-400">tiêu chí</span>
          </div>
          <div className="mt-3">
            {level1Count > 0 ? (
              <span className="inline-flex items-center gap-1 text-[9px] bg-rose-100 text-rose-800 font-black px-2 py-0.5 rounded-full uppercase tracking-wider animate-pulse">
                🔴 Cần rà soát khẩn cấp
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[9px] bg-emerald-100 text-emerald-800 font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                ✅ Đạt chỉ tiêu an toàn
              </span>
            )}
          </div>
          <p className="text-[10px] text-slate-500 mt-2 font-medium font-semibold">Bất kỳ Mức 1 nào đều kéo tụt nghiêm trọng thứ hạng bệnh viện.</p>
        </div>

        {/* KPI 4: Target Gap */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-xs transition-all duration-300 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-16 h-16 bg-amber-50 rounded-bl-3xl opacity-50 group-hover:scale-110 transition-transform duration-300"></div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Khoảng Cách Chất Lượng</span>
            <div className="p-1.5 bg-amber-50 rounded-lg text-amber-600">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-800 tracking-tight">{gapCount}</span>
            <span className="text-[11px] font-bold text-slate-500 font-mono">/ {total} tiêu chí</span>
          </div>
          <div className="mt-3">
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-amber-500 h-full rounded-full transition-all duration-500" style={{ width: `${(gapCount / total) * 100}%` }}></div>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2 font-medium">Số lượng tiêu chí tự đánh giá hiện tại thấp hơn Đích mục tiêu.</p>
        </div>
      </div>


      {/* Main interactive tables */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Filters Header */}
        <div className="p-5 border-b border-slate-100 bg-slate-50/30 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-800 tracking-tight">Chi tiết Tự đánh giá các Tiêu chí</h3>
              <p className="text-xs text-slate-400 font-medium">Lựa chọn bộ lọc để theo dõi sâu hơn từng phần tiêu chí chuyên sâu</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
              <span className="text-xs font-black text-blue-700 bg-blue-50 border border-blue-200/50 px-3 py-1 rounded-full shrink-0">
                Đang hiển thị {filteredCriteria.length} / {criteria.length} tiêu chí
              </span>
              <button
                onClick={() => setIsImportModalOpen(true)}
                className="px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-3xs shrink-0"
              >
                <FileUp className="w-3.5 h-3.5" /> Nhập Excel / Word
              </button>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center gap-1 shadow-xs border border-blue-500 shrink-0"
              >
                <span className="text-sm font-black leading-none">+</span> Thêm tiêu chí
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm tiêu chí, mã, người phụ trách..."
                className="w-full pl-9 pr-4 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-500/30 transition-all bg-white font-medium text-slate-800"
              />
            </div>

            {/* Filter Section */}
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value as any)}
              className="px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold bg-white text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/30 transition-all cursor-pointer"
            >
              <option value="ALL">Tất cả các Phần (A - E)</option>
              <option value="A">Phần A: Điều trị & Chăm sóc</option>
              <option value="B">Phần B: Quản lý bệnh viện</option>
              <option value="C">Phần C: Tiêu chuẩn đặc thù</option>
              <option value="D">Phần D: Cải tiến chất lượng</option>
              <option value="E">Phần E: Tiêu chí đặc thù</option>
            </select>

            {/* Filter Status */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as any)}
              className="px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold bg-white text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/30 transition-all cursor-pointer"
            >
              <option value="ALL">Tất cả Trạng thái</option>
              <option value="Chưa thực hiện">Chưa thực hiện</option>
              <option value="Đang thực hiện">Đang thực hiện</option>
              <option value="Đã hoàn thành">Đã hoàn thành</option>
            </select>

            {/* Filter Dept */}
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold bg-white text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/30 transition-all cursor-pointer"
            >
              <option value="ALL">Tất cả Khoa phòng phụ trách</option>
              {depts.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Data list Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="p-4 w-18 text-center">Mã</th>
                <th className="p-4 min-w-[280px]">Tiêu chí chất lượng</th>
                <th className="p-4">Khoa phòng phụ trách</th>
                <th className="p-4 text-center">Đích đạt</th>
                <th className="p-4 text-center">Hiện tại</th>
                <th className="p-4">Trạng thái</th>
                <th className="p-4">Thời hạn</th>
                <th className="p-4 text-center">Minh chứng</th>
                <th className="p-4 w-14"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredCriteria.length === 0 ? (
                <tr>
                  <td colSpan={9} className="p-12 text-center text-slate-400 font-medium">
                    Không tìm thấy tiêu chí nào phù hợp với bộ lọc tìm kiếm
                  </td>
                </tr>
              ) : (
                filteredCriteria.map((c) => (
                  <tr 
                    key={c.id} 
                    className="hover:bg-slate-50/60 transition-colors group cursor-pointer"
                    onClick={() => onSelectCriterion(c)}
                  >
                    <td className="p-4 text-center font-bold">
                      <span className="px-2.5 py-1 bg-slate-100 border border-slate-200/50 rounded-lg text-slate-800 text-[11px] font-mono font-bold shadow-3xs">
                        {c.code}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-relaxed">
                      <div className="line-clamp-2">{c.name}</div>
                    </td>
                    <td className="p-4 font-bold text-slate-500 italic">{c.department}</td>
                    <td className="p-4 text-center">
                      <span className="text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-lg shadow-3xs">
                        Mức {c.targetLevel}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <span className={`text-xs font-extrabold px-2.5 py-1 rounded-lg border shadow-3xs ${
                        c.currentLevel >= c.targetLevel 
                          ? 'text-emerald-700 bg-emerald-50 border-emerald-200' 
                          : 'text-amber-700 bg-amber-50 border-amber-200'
                      }`}>
                        Mức {c.currentLevel}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow-3xs border ${
                        c.status === 'Đã hoàn thành' 
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                          : c.status === 'Đang thực hiện'
                          ? 'bg-blue-50 border-blue-200 text-blue-800'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          c.status === 'Đã hoàn thành' 
                            ? 'bg-emerald-600' 
                            : c.status === 'Đang thực hiện'
                            ? 'bg-blue-500'
                            : 'bg-slate-400'
                        }`} />
                        {c.status}
                      </span>
                    </td>
                    <td className="p-4 font-semibold text-slate-500">{c.deadline}</td>
                    <td className="p-4 text-center font-bold">
                      {c.evidence.length > 0 ? (
                        <span className="px-2.5 py-1 bg-blue-50 border border-blue-100 text-[10px] text-blue-700 rounded-full font-black shadow-3xs">
                          {c.evidence.length} tài liệu
                        </span>
                      ) : (
                        <span className="text-slate-300">-</span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Thêm Tiêu chí mới */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Thêm Tiêu chí Chất lượng Mới</h3>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer text-lg font-black"
              >
                ✕
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleAddSubmit} className="p-6 space-y-4">
              {addError && (
                <div className="p-3 bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{addError}</span>
                </div>
              )}

              {/* Select official MoH Criterion */}
              <div>
                <label className="block text-[11px] font-black text-blue-600 uppercase tracking-wider mb-1">
                  Chọn nhanh từ 83 Tiêu chí của Bộ Y tế
                </label>
                <select
                  value={selectedMoHCriterion}
                  onChange={(e) => {
                    const code = e.target.value;
                    setSelectedMoHCriterion(code);
                    if (code) {
                      const meta = CRITERIA_METADATA.find(c => c.code === code);
                      if (meta) {
                        setAddCode(meta.code);
                        setAddName(meta.name);
                        setAddDescription(meta.description);
                        setAddDept(meta.department);
                      }
                    } else {
                      setAddCode('');
                      setAddName('');
                      setAddDescription('');
                    }
                  }}
                  className="w-full px-3 py-2 border border-blue-200 hover:border-blue-300 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500/30 transition-all bg-blue-50/10 text-slate-800 cursor-pointer"
                >
                  <option value="">-- Tự nhập mã & tên tiêu chí tùy chỉnh --</option>
                  <optgroup label="PHẦN A: HƯỚNG VÀO NGƯỜI BỆNH">
                    {CRITERIA_METADATA.filter(c => c.section === 'A').map(c => (
                      <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="PHẦN B: PHÁT TRIỂN NGUỒN NHÂN LỰC">
                    {CRITERIA_METADATA.filter(c => c.section === 'B').map(c => (
                      <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="PHẦN C: HOẠT ĐỘNG CHUYÊN MÔN">
                    {CRITERIA_METADATA.filter(c => c.section === 'C').map(c => (
                      <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="PHẦN D: CẢI TIẾN CHẤT LƯỢNG">
                    {CRITERIA_METADATA.filter(c => c.section === 'D').map(c => (
                      <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                    ))}
                  </optgroup>
                  <optgroup label="PHẦN E: TIÊU CHÍ ĐẶC THÙ">
                    {CRITERIA_METADATA.filter(c => c.section === 'E').map(c => (
                      <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                    ))}
                  </optgroup>
                </select>
                <p className="text-[10px] text-slate-400 mt-1 font-medium">Khi chọn từ danh sách, mã, tên, mô tả chi tiết và khoa phòng phụ trách sẽ tự động được điền và bạn vẫn có thể điều chỉnh lại.</p>
              </div>

              {/* Code field */}
              <div>
                <label className="block text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1">Mã tiêu chí (Mã)</label>
                <input
                  type="text"
                  required
                  value={addCode}
                  onChange={(e) => setAddCode(e.target.value)}
                  placeholder="Ví dụ: A1.4, B2.8, C5.3"
                  className="w-full px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500/30 transition-all bg-white text-slate-800"
                />
                <p className="text-[10px] text-slate-400 mt-1 font-medium">Hệ thống sẽ tự động xác định Phần (A-E) dựa trên chữ cái đầu của Mã.</p>
              </div>

              {/* Name field */}
              <div>
                <label className="block text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1">Tiêu chí chất lượng (Tên/Nội dung)</label>
                <textarea
                  required
                  rows={2}
                  value={addName}
                  onChange={(e) => setAddName(e.target.value)}
                  placeholder="Nhập tên hoặc nội dung tóm tắt của tiêu chí chất lượng..."
                  className="w-full px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500/30 transition-all bg-white text-slate-800"
                />
              </div>

              {/* Description field */}
              <div>
                <label className="block text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1">Mô tả chi tiết (Tùy chọn)</label>
                <textarea
                  rows={2}
                  value={addDescription}
                  onChange={(e) => setAddDescription(e.target.value)}
                  placeholder="Nhập mô tả cụ thể về mục đích hoặc yêu cầu của tiêu chí chất lượng..."
                  className="w-full px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500/30 transition-all bg-white text-slate-800"
                />
              </div>

              {/* Department field */}
              <div>
                <label className="block text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1">Khoa phòng phụ trách</label>
                <select
                  value={addDept}
                  onChange={(e) => setAddDept(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500/30 transition-all bg-white text-slate-800 cursor-pointer"
                >
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
                <p className="text-[10px] text-slate-400 mt-1 font-medium">Người phụ trách đánh giá (Evaluator) sẽ tự động được gán theo khoa phòng.</p>
              </div>

              {/* Target & Current Levels */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1">Mức đích hướng tới</label>
                  <select
                    value={addModelTargetLevel}
                    onChange={(e) => setAddModelTargetLevel(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500/30 transition-all bg-white text-slate-800 cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <option key={lvl} value={lvl}>Mức {lvl}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-500 uppercase tracking-wider mb-1">Mức đạt được ban đầu</label>
                  <select
                    value={addModelCurrentLevel}
                    onChange={(e) => setAddModelCurrentLevel(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-blue-500/30 transition-all bg-white text-slate-800 cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5].map((lvl) => (
                      <option key={lvl} value={lvl}>Mức {lvl}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-500 transition-colors cursor-pointer"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xs border border-blue-500"
                >
                  Tạo tiêu chí
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Nhập dữ liệu tự đánh giá từ Excel/Word */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="relative w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <FileUp className="w-5 h-5 text-indigo-600" />
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Nhập đánh giá từ Excel / Word</h3>
              </div>
              <button 
                onClick={() => {
                  setIsImportModalOpen(false);
                  setImportFile(null);
                  setPreviewCriteria(null);
                  setPreviewChanges([]);
                  setImportError(null);
                }}
                className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer text-lg font-black"
              >
                ✕
              </button>
            </div>

            {/* Content (Scrollable) */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1">
              {/* Info alert box */}
              <div className="p-4 rounded-xl border border-blue-100 bg-blue-50/25 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div className="text-xs font-semibold text-slate-600 space-y-1.5 leading-relaxed">
                  <p className="font-bold text-slate-800">Hướng dẫn định dạng file mẫu để nhập liệu thành công:</p>
                  <ul className="list-disc list-inside space-y-1 text-slate-500 font-medium pl-1">
                    <li><strong className="text-slate-700">File Excel:</strong> Cần có các cột tiêu đề chứa từ khóa: <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Mã tiêu chí</code> (A1.1, C3.2...), <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Mức đạt</code> (1-5), <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Mục tiêu</code>, <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Trạng thái</code>.</li>
                    <li><strong className="text-slate-700">File Word:</strong> Chứa các dòng văn bản dạng tự do hoặc bảng biểu, ví dụ: <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">Tiêu chí A1.1: đạt Mức 4, hoàn thành</code> hoặc <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-600">C3.2 - Đang thực hiện, mức đạt 3</code>.</li>
                  </ul>
                </div>
              </div>

              {/* Error notice */}
              {importError && (
                <div className="p-3.5 bg-rose-50 border border-rose-100 text-rose-700 text-xs font-bold rounded-xl flex items-start gap-2.5 leading-relaxed">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{importError}</span>
                </div>
              )}

              {/* Upload Drop Zone */}
              {!previewCriteria && (
                <div className="space-y-3">
                  <div
                    onClick={() => dashboardFileInputRef.current?.click()}
                    className="border-2 border-dashed border-slate-200 bg-slate-50/50 hover:bg-slate-50 hover:border-indigo-400 p-8 rounded-2xl text-center cursor-pointer transition-all duration-200 group flex flex-col items-center justify-center"
                  >
                    <input
                      type="file"
                      ref={dashboardFileInputRef}
                      onChange={handleDashboardFileChange}
                      className="hidden"
                      accept=".xlsx,.xls,.docx"
                    />
                    <UploadCloud className="w-12 h-12 text-slate-400 group-hover:text-indigo-500 mb-3 transition-colors" />
                    <p className="text-xs font-bold text-slate-700">Kéo thả file Bảng tính tự đánh giá hoặc Click để duyệt</p>
                    <p className="text-[10px] text-slate-400 mt-1 font-semibold">Hỗ trợ các định dạng file: Microsoft Excel (.xlsx, .xls) hoặc Word (.docx)</p>
                  </div>
                </div>
              )}

              {/* Loading indicator */}
              {isParsing && (
                <div className="py-8 text-center text-slate-500 space-y-2">
                  <RefreshCw className="w-8 h-8 animate-spin mx-auto text-indigo-600" />
                  <p className="text-xs font-bold text-slate-700">Đang đọc dữ liệu và đối chiếu danh mục tiêu chí...</p>
                </div>
              )}

              {/* Parsed Preview Table */}
              {previewCriteria && previewChanges.length > 0 && (
                <div className="space-y-3 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Xem trước thay đổi dữ liệu ({previewChanges.filter(c => c.hasDiff).length} tiêu chí thay đổi):</h4>
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewCriteria(null);
                        setPreviewChanges([]);
                        setImportFile(null);
                        setImportError(null);
                      }}
                      className="text-xs text-rose-600 font-bold hover:underline"
                    >
                      Chọn file khác
                    </button>
                  </div>

                  <div className="border border-slate-200 rounded-xl overflow-hidden max-h-[300px] overflow-y-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                          <th className="p-2.5 font-bold">Mã</th>
                          <th className="p-2.5 font-bold">Tên Tiêu chí</th>
                          <th className="p-2.5 font-bold text-center">Mức đạt</th>
                          <th className="p-2.5 font-bold text-center">Trạng thái</th>
                          <th className="p-2.5 font-bold">Khoa phòng</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {previewChanges.map((change, idx) => (
                          <tr 
                            key={idx} 
                            className={`hover:bg-slate-50/50 font-semibold ${
                              change.hasDiff ? 'bg-indigo-50/30 font-bold' : 'text-slate-400'
                            }`}
                          >
                            <td className="p-2.5">
                              <span className="px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] font-mono font-bold">
                                {change.code}
                              </span>
                            </td>
                            <td className="p-2.5 max-w-[200px] truncate font-bold text-slate-700">{change.name}</td>
                            <td className="p-2.5 text-center">
                              {change.hasDiff && change.oldLevel !== change.newLevel ? (
                                <span className="flex items-center justify-center gap-1 font-bold">
                                  <span>{change.oldLevel}</span>
                                  <span className="text-slate-400">➔</span>
                                  <span className="text-emerald-600 font-extrabold bg-emerald-50 px-1 rounded">{change.newLevel}</span>
                                </span>
                              ) : (
                                <span>{change.oldLevel}</span>
                              )}
                            </td>
                            <td className="p-2.5 text-center">
                              {change.hasDiff && change.oldStatus !== change.newStatus ? (
                                <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-1 py-0.5 rounded-full font-bold">
                                  {change.newStatus}
                                </span>
                              ) : (
                                <span className="text-[10px]">{change.oldStatus}</span>
                              )}
                            </td>
                            <td className="p-2.5 max-w-[120px] truncate">
                              {change.hasDiff && change.oldDept !== change.newDept ? (
                                <span className="text-emerald-700 font-bold">{change.newDept}</span>
                              ) : (
                                <span className="text-slate-500">{change.oldDept}</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsImportModalOpen(false);
                  setImportFile(null);
                  setPreviewCriteria(null);
                  setPreviewChanges([]);
                  setImportError(null);
                }}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-500 transition-colors cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                disabled={!previewCriteria}
                onClick={handleConfirmImport}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:border-transparent active:scale-95 text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow-xs border border-indigo-500 flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" /> Cập nhật dữ liệu hệ thống
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

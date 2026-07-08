import * as XLSX from 'xlsx';
import mammoth from 'mammoth';
import { Criterion, StaffMember, SubItem, Evidence } from '../types';

/**
 * Parses an Excel file (.xlsx, .xls) and returns raw JSON rows.
 */
export function parseExcelFile(file: File): Promise<any[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const json = XLSX.utils.sheet_to_json(worksheet, { defval: '' });
        resolve(json);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
}

/**
 * Parses a Word file (.docx) and returns extracted plain text.
 */
export function parseWordFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        const result = await mammoth.extractRawText({ arrayBuffer });
        resolve(result.value);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
}

/**
 * Parses a Word file (.docx) and returns extracted HTML (useful for extracting tables).
 */
export function parseWordFileToHTML(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const arrayBuffer = e.target?.result as ArrayBuffer;
        const result = await mammoth.convertToHtml({ arrayBuffer });
        resolve(result.value);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = (err) => reject(err);
    reader.readAsArrayBuffer(file);
  });
}

/**
 * Maps Excel JSON rows to a list of criteria.
 */
export function mapRowsToCriteria(rows: any[], existingCriteria: Criterion[]): Criterion[] {
  return existingCriteria.map(existing => {
    // Look for a row that matches this criterion code (e.g., 'A1.1')
    const matchedRow = rows.find(row => {
      const codeVal = findValueByKeywords(row, ['mã', 'code', 'tiêu chí', 'id', 'ma']);
      if (!codeVal) return false;
      
      const cleanCodeVal = String(codeVal).trim().toUpperCase();
      const cleanExistingCode = existing.code.trim().toUpperCase();
      
      return cleanCodeVal === cleanExistingCode || cleanCodeVal.includes(cleanExistingCode);
    });

    if (!matchedRow) return existing;

    // Extract values
    const currentLevelVal = findValueByKeywords(matchedRow, ['mức đạt', 'mức hiện tại', 'điểm', 'level', 'current', 'muc dat', 'diem']);
    const targetLevelVal = findValueByKeywords(matchedRow, ['mục tiêu', 'đích đạt', 'đích', 'target', 'muc tieu', 'dich']);
    const statusVal = findValueByKeywords(matchedRow, ['trạng thái', 'status', 'trang thai']);
    const departmentVal = findValueByKeywords(matchedRow, ['khoa', 'phòng', 'khoa phòng', 'department', 'khoa phong', 'phong']);
    const evaluatorVal = findValueByKeywords(matchedRow, ['người đánh giá', 'phụ trách', 'evaluator', 'nguoi danh gia', 'phu trach']);
    const deadlineVal = findValueByKeywords(matchedRow, ['hạn chót', 'deadline', 'hạn', 'han chot', 'han']);
    const planVal = findValueByKeywords(matchedRow, ['kế hoạch', 'plan', 'cải tiến', 'ke hoach', 'cai tien']);

    // Clean current level
    let currentLevel = existing.currentLevel;
    if (currentLevelVal !== undefined && currentLevelVal !== '') {
      const parsed = parseInt(String(currentLevelVal).replace(/\D/g, ''), 10);
      if (!isNaN(parsed) && parsed >= 1 && parsed <= 5) {
        currentLevel = parsed;
      }
    }

    // Clean target level
    let targetLevel = existing.targetLevel;
    if (targetLevelVal !== undefined && targetLevelVal !== '') {
      const parsed = parseInt(String(targetLevelVal).replace(/\D/g, ''), 10);
      if (!isNaN(parsed) && parsed >= 1 && parsed <= 5) {
        targetLevel = parsed;
      }
    }

    // Clean status
    let status = existing.status;
    if (statusVal) {
      const cleanStatus = String(statusVal).trim().toLowerCase();
      if (cleanStatus.includes('hoàn thành') || cleanStatus.includes('done') || cleanStatus.includes('đã đạt')) {
        status = 'Đã hoàn thành';
      } else if (cleanStatus.includes('đang') || cleanStatus.includes('progress') || cleanStatus.includes('doing')) {
        status = 'Đang thực hiện';
      } else if (cleanStatus.includes('chưa') || cleanStatus.includes('not started') || cleanStatus.includes('todo')) {
        status = 'Chưa thực hiện';
      }
    }

    return {
      ...existing,
      currentLevel,
      targetLevel,
      status,
      department: departmentVal ? String(departmentVal).trim() : existing.department,
      evaluator: evaluatorVal ? String(evaluatorVal).trim() : existing.evaluator,
      deadline: deadlineVal ? String(deadlineVal).trim() : existing.deadline,
      improvementPlan: planVal ? String(planVal).trim() : existing.improvementPlan,
    };
  });
}

/**
 * Maps Word Text or Tables to a list of criteria.
 * This looks for patterns like:
 * "Tiêu chí A1.1: Mức 4" or "A1.1 - Đạt Mức 3"
 */
export function mapWordToCriteria(text: string, existingCriteria: Criterion[]): Criterion[] {
  const lines = text.split('\n');
  const updates: Record<string, { currentLevel?: number; status?: 'Đã hoàn thành' | 'Đang thực hiện' | 'Chưa thực hiện' }> = {};

  // Regex pattern to look for criterion codes (e.g., A1.1, C3.2) and a level number or status
  const criterionRegex = /(A|B|C|D|E)\d+\.\d+/i;
  
  lines.forEach(line => {
    const match = line.match(criterionRegex);
    if (match) {
      const code = match[0].toUpperCase();
      
      // Look for number 1-5 near the code
      const levelMatch = line.match(/(mức|level|đạt|điểm)\s*([1-5])/i);
      const levelMatchSimple = line.match(/\b([1-5])\b/);
      let level: number | undefined = undefined;
      
      if (levelMatch) {
        level = parseInt(levelMatch[2], 10);
      } else if (levelMatchSimple) {
        level = parseInt(levelMatchSimple[1], 10);
      }

      // Look for status
      let status: 'Đã hoàn thành' | 'Đang thực hiện' | 'Chưa thực hiện' | undefined = undefined;
      if (line.toLowerCase().includes('hoàn thành') || line.toLowerCase().includes('đạt chuẩn')) {
        status = 'Đã hoàn thành';
      } else if (line.toLowerCase().includes('đang thực hiện') || line.toLowerCase().includes('đang cải tiến')) {
        status = 'Đang thực hiện';
      } else if (line.toLowerCase().includes('chưa thực hiện')) {
        status = 'Chưa thực hiện';
      }

      if (level !== undefined || status !== undefined) {
        updates[code] = {
          ...(updates[code] || {}),
          ...(level !== undefined ? { currentLevel: level } : {}),
          ...(status !== undefined ? { status } : {}),
        };
      }
    }
  });

  if (Object.keys(updates).length === 0) {
    return existingCriteria;
  }

  return existingCriteria.map(c => {
    const update = updates[c.code.toUpperCase()];
    if (update) {
      return {
        ...c,
        currentLevel: update.currentLevel !== undefined ? update.currentLevel : c.currentLevel,
        status: update.status !== undefined ? update.status : c.status,
      };
    }
    return c;
  });
}

/**
 * Maps Excel JSON rows or Word text to a list of StaffMembers.
 */
export function mapRowsToStaff(rows: any[], targetDepartment: string): StaffMember[] {
  return rows.map((row, idx) => {
    const nameVal = findValueByKeywords(row, ['tên', 'họ tên', 'họ và tên', 'name', 'staff', 'ho ten']);
    const dobVal = findValueByKeywords(row, ['ngày sinh', 'dob', 'năm sinh', 'ngay sinh', 'birth']);
    const roleVal = findValueByKeywords(row, ['chức vụ', 'vai trò', 'chức danh', 'role', 'chuc vu', 'vai tro']);
    const deptVal = findValueByKeywords(row, ['khoa', 'phòng', 'bộ phận', 'department', 'khoa phong']);

    if (!nameVal) return null;

    return {
      id: `imported-staff-${idx}-${Date.now()}`,
      name: String(nameVal).trim(),
      dob: dobVal ? String(dobVal).trim() : 'Chưa cập nhật',
      role: roleVal ? String(roleVal).trim() : 'Nhân viên',
      department: deptVal ? String(deptVal).trim() : targetDepartment,
    };
  }).filter((s): s is StaffMember => s !== null);
}

/**
 * Maps Word Text list or tables to StaffMembers.
 */
export function mapWordToStaff(text: string, targetDepartment: string): StaffMember[] {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const staffList: StaffMember[] = [];
  
  lines.forEach((line, idx) => {
    // Ignore short headers
    if (line.length < 5 || line.toLowerCase().includes('danh sách') || line.toLowerCase().includes('nhân sự')) {
      return;
    }

    // Attempt to split by commas, dashes, or tabs
    const parts = line.split(/[,\-\t|]/).map(p => p.trim());
    if (parts.length > 0 && parts[0].length > 3) {
      const name = parts[0];
      const dob = parts.length > 1 && parts[1].match(/\d{2}\/\d{2}\/\d{4}/) ? parts[1] : 'Chưa cập nhật';
      const role = parts.length > 2 ? parts[2] : (parts.length > 1 && !parts[1].match(/\d{2}\/\d{2}\/\d{4}/) ? parts[1] : 'Nhân viên');
      
      staffList.push({
        id: `word-staff-${idx}-${Date.now()}`,
        name,
        dob,
        role,
        department: targetDepartment
      });
    }
  });

  return staffList;
}

/**
 * Maps Excel rows to SubItems status.
 */
export function mapRowsToSubItems(rows: any[], existingSubItems: SubItem[]): SubItem[] {
  return existingSubItems.map(existing => {
    // Find row matching subItem code (e.g. '1', '2', '3') or matching the exact text
    const matchedRow = rows.find(row => {
      const codeVal = findValueByKeywords(row, ['tiểu mục', 'mã', 'số', 'code', 'id', 'stt']);
      const contentVal = findValueByKeywords(row, ['nội dung', 'yêu cầu', 'content', 'tiêu chí', 'tieu muc']);
      
      if (codeVal && String(codeVal).trim() === String(existing.code).trim()) {
        return true;
      }
      
      if (contentVal && String(contentVal).toLowerCase().includes(existing.content.toLowerCase().slice(0, 15))) {
        return true;
      }
      
      return false;
    });

    if (!matchedRow) return existing;

    const metVal = findValueByKeywords(matchedRow, ['đạt', 'met', 'ismet', 'đạt chuẩn', 'trạng thái', 'có', 'dat', 'status']);
    
    let isMet = existing.isMet;
    if (metVal !== undefined) {
      const cleanVal = String(metVal).trim().toLowerCase();
      if (
        cleanVal === '1' ||
        cleanVal === 'x' ||
        cleanVal === 'v' ||
        cleanVal === 'đạt' ||
        cleanVal === 'có' ||
        cleanVal === 'yes' ||
        cleanVal === 'true' ||
        cleanVal === 'đạt chuẩn' ||
        cleanVal === 'xong'
      ) {
        isMet = true;
      } else if (
        cleanVal === '0' ||
        cleanVal === 'không' ||
        cleanVal === 'không đạt' ||
        cleanVal === 'chưa đạt' ||
        cleanVal === 'no' ||
        cleanVal === 'false' ||
        cleanVal === 'chưa'
      ) {
        isMet = false;
      }
    }

    return {
      ...existing,
      isMet,
    };
  });
}

/**
 * Extracts list of Evidences (Minh chứng) from Excel/Word rows.
 */
export function extractEvidenceFromRows(rows: any[]): Partial<Evidence>[] {
  const result: Partial<Evidence>[] = [];
  for (const row of rows) {
    const nameVal = findValueByKeywords(row, ['tên minh chứng', 'tên', 'minh chứng', 'name', 'evidence', 'minh chung']);
    const descVal = findValueByKeywords(row, ['mô tả', 'description', 'ghi chú', 'mo ta']);
    const urlVal = findValueByKeywords(row, ['đường dẫn', 'liên kết', 'url', 'link']);

    if (nameVal) {
      result.push({
        name: String(nameVal).trim(),
        description: descVal ? String(descVal).trim() : '',
        type: 'document' as const,
        url: urlVal ? String(urlVal).trim() : '#',
      });
    }
  }
  return result;
}

/**
 * Parses a Word document table into structured items.
 */
export function parseWordTableHTML(htmlText: string): any[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlText, 'text/html');
  const tables = doc.querySelectorAll('table');
  const results: any[] = [];

  tables.forEach(table => {
    const rows = table.querySelectorAll('tr');
    if (rows.length === 0) return;

    // Get headers from first row
    const headers: string[] = [];
    const headerCols = rows[0].querySelectorAll('td, th');
    headerCols.forEach(col => {
      headers.push(col.textContent?.trim().toLowerCase() || '');
    });

    // Parse remaining rows
    for (let i = 1; i < rows.length; i++) {
      const cols = rows[i].querySelectorAll('td');
      const rowData: Record<string, string> = {};
      
      cols.forEach((col, colIdx) => {
        const headerName = headers[colIdx] || `col_${colIdx}`;
        rowData[headerName] = col.textContent?.trim() || '';
      });
      
      if (Object.keys(rowData).length > 0) {
        results.push(rowData);
      }
    }
  });

  return results;
}

// Utility helper to find a value in an object using keywords
function findValueByKeywords(obj: any, keywords: string[]): any {
  if (!obj || typeof obj !== 'object') return undefined;
  
  // Try exact matches first
  for (const key of Object.keys(obj)) {
    const cleanKey = key.trim().toLowerCase();
    if (keywords.includes(cleanKey)) {
      return obj[key];
    }
  }

  // Try substring matches
  for (const key of Object.keys(obj)) {
    const cleanKey = key.trim().toLowerCase();
    for (const kw of keywords) {
      if (cleanKey.includes(kw)) {
        return obj[key];
      }
    }
  }

  return undefined;
}

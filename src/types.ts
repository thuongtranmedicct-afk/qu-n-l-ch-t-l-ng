export interface Evidence {
  id: string;
  name: string;
  description: string;
  type: 'image' | 'document';
  url: string; // can be base64 or external/mock URL
  date: string;
  uploader: string;
}

export type CriterionStatus = 'Chưa thực hiện' | 'Đang thực hiện' | 'Đã hoàn thành';

export interface SubItem {
  id: string;
  code: string; // e.g. '1', '2', '3'
  content: string;
  level: number; // 1 to 5
  isMet: boolean; // For level 1, isMet = false means violation exists (Có), isMet = true means no violation (Không). For levels 2-5, isMet = true means Met (Đạt), false means Not Met (Không đạt).
}

export interface Criterion {
  id: string;
  section: 'A' | 'B' | 'C' | 'D' | 'E';
  sectionName: string;
  code: string; // e.g., 'A1.1'
  name: string;
  description: string;
  department: string;
  targetLevel: number; // 1-5
  currentLevel: number; // 1-5
  status: CriterionStatus;
  deadline: string;
  evaluator: string;
  improvementPlan: string;
  evidence: Evidence[];
  subItems?: SubItem[];
}

export interface StaffMember {
  id: string;
  name: string;
  dob: string;
  role: string;
  department: string;
}

export interface HospitalConfig {
  name: string;
  address: string;
  themeColor: 'emerald' | 'blue' | 'sky' | 'indigo' | 'violet' | 'teal';
  logoUrl?: string;
  isDarkMode?: boolean;
}

export type UserRole = 'leader' | 'department_head' | 'guest';

export interface AppUser {
  uid: string;
  email?: string;
  phone?: string;
  password?: string;
  displayName: string;
  role: UserRole;
  department: string; // 'Ban Giám đốc' or name of a specific department
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  type: 'alert' | 'info' | 'warning' | 'success';
  criterionId?: string;
}

export interface StaffMember {
  id: string;
  name: string;
  dob: string;
  role: string;
  department: string;
}


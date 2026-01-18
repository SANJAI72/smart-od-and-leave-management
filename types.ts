
export enum Role {
  STUDENT = 'STUDENT',
  PRESIDENT = 'PRESIDENT', // Club/Dept President
  FACULTY = 'FACULTY',
  HOD = 'HOD'
}

export enum RequestStatus {
  PENDING = 'PENDING',
  APPROVED_BY_PRESIDENT = 'APPROVED_BY_PRESIDENT',
  APPROVED_BY_FACULTY = 'APPROVED_BY_FACULTY',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum LeaveType {
  SICK = 'SICK',
  CASUAL = 'CASUAL',
  ON_DUTY = 'ON_DUTY',
  EMERGENCY = 'EMERGENCY'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  department: string;
  avatar?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'DANGER';
}

export interface LeaveRequest {
  id: string;
  studentId: string;
  studentName: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  proofUrl?: string;
  status: RequestStatus;
  rejectionReason?: string;
  createdAt: string;
}

export interface ODRequest {
  id: string;
  studentId: string;
  studentName: string;
  reason: string; // Event/Workshop/Competition
  date: string;
  periods: number[]; // 1-8
  isEventBased: boolean;
  status: RequestStatus;
  rejectionReason?: string;
  createdAt: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  organizer: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  authorRole: Role;
  createdAt: string;
}

export interface Attendance {
  studentId: string;
  date: string;
  status: 'PRESENT' | 'ABSENT' | 'OD';
}

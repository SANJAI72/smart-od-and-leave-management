
import { Role, User, Announcement } from './types';

export const APP_NAME = "SmartCampus Pro";

export const DUMMY_USERS: User[] = [
  { id: '1', name: 'John Doe', email: 'john@college.edu', role: Role.STUDENT, department: 'III BSc CS A', avatar: 'https://picsum.photos/100/100?random=1' },
  { id: '2', name: 'Alice Smith', email: 'alice@college.edu', role: Role.PRESIDENT, department: 'III BSc CS A', avatar: 'https://picsum.photos/100/100?random=2' },
  { id: '3', name: 'Dr. Robert Brown', email: 'robert@college.edu', role: Role.FACULTY, department: 'CSE', avatar: 'https://picsum.photos/100/100?random=3' },
  { id: '4', name: 'Dr. Sarah Wilson', email: 'sarah@college.edu', role: Role.HOD, department: 'CSE', avatar: 'https://picsum.photos/100/100?random=4' },
];

export interface TimetableEntry {
  dayOrder: string;
  sessions: {
    1: string;
    2: string;
    3: string;
    4: string;
    5: string;
  };
  onlineClass: string;
}

export const TIMETABLE_DATA: TimetableEntry[] = [
  { 
    dayOrder: "I", 
    sessions: { 1: "RM", 2: "PYTHON", 3: "EL 401", 4: "CF", 5: "-" }, 
    onlineClass: "RM" 
  },
  { 
    dayOrder: "II", 
    sessions: { 1: "CN", 2: "EL", 3: "401 CF", 4: "PYTHON", 5: "-" }, 
    onlineClass: "EL1" 
  },
  { 
    dayOrder: "III", 
    sessions: { 1: "RM", 2: "CN", 3: "CF", 4: "PYTHON 404", 5: "PYTHON 404" }, 
    onlineClass: "PYTHON" 
  },
  { 
    dayOrder: "IV", 
    sessions: { 1: "-", 2: "EL 1", 3: "RM", 4: "CN 401", 5: "CN 401" }, 
    onlineClass: "CN" 
  },
  { 
    dayOrder: "V", 
    sessions: { 1: "-", 2: "CF", 3: "PYTHON", 4: "CN", 5: "EL1" }, 
    onlineClass: "CF" 
  }
];

export interface AcademicDate {
  date: string;
  event: string;
  type: 'EXAM' | 'HOLIDAY' | 'ACADEMIC' | 'ADMIN';
}

// Data extracted from the SRM Academic Calendar 2025-2026 PDF
export const SRM_ACADEMIC_CALENDAR: AcademicDate[] = [
  // June 2025
  { date: '2025-06-16', event: 'Course Enrolment - II & III Year UG', type: 'ADMIN' },
  { date: '2025-06-23', event: 'Commencement of Classes - II & III Year UG', type: 'ACADEMIC' },
  { date: '2025-06-25', event: 'Course Enrolment - I Year UG & PG', type: 'ADMIN' },
  // July 2025
  { date: '2025-07-06', event: 'Moharram - Holiday', type: 'HOLIDAY' },
  { date: '2025-07-09', event: 'Commencement of Classes - I Year UG & PG', type: 'ACADEMIC' },
  { date: '2025-07-28', event: 'Cycle Test - I (II, III UG & II PG)', type: 'EXAM' },
  // August 2025
  { date: '2025-08-06', event: 'Cycle Test - I (I Year UG & PG)', type: 'EXAM' },
  { date: '2025-08-15', event: 'Independence Day - Holiday', type: 'HOLIDAY' },
  { date: '2025-08-16', event: 'Krishna Jayanthi - Holiday', type: 'HOLIDAY' },
  { date: '2025-08-25', event: 'Last date for Question Paper Setting (I Year)', type: 'ADMIN' },
  // September 2025
  { date: '2025-09-05', event: 'Teachers Day / Milad-Un-Nabi - Holiday', type: 'HOLIDAY' },
  { date: '2025-09-08', event: 'Cycle Test - II (II, III UG & II PG)', type: 'EXAM' },
  { date: '2025-09-17', event: 'Cycle Test - II (I Year UG & PG)', type: 'EXAM' },
  { date: '2025-09-26', event: 'Model Practical Exam Commencement (II, III UG)', type: 'EXAM' },
  // October 2025
  { date: '2025-10-01', event: 'Ayutha Pooja - Holiday', type: 'HOLIDAY' },
  { date: '2025-10-02', event: 'Gandhi Jayanthi / Vijaya Dasami - Holiday', type: 'HOLIDAY' },
  { date: '2025-10-08', event: 'Model Theory Exam Commencement (II, III UG)', type: 'EXAM' },
  { date: '2025-10-15', event: 'Last Working Day (II, III UG & II PG)', type: 'ACADEMIC' },
  { date: '2025-10-20', event: 'Deepavali - Holiday', type: 'HOLIDAY' },
  { date: '2025-10-21', event: 'University Practical Exam Commencement', type: 'EXAM' },
  // November 2025
  { date: '2025-11-06', event: 'University Theory Exam Commencement', type: 'EXAM' },
  { date: '2025-11-26', event: 'Course Enrolment for Even Semester', type: 'ADMIN' },
  // December 2025
  { date: '2025-12-01', event: 'Commencement of Even Semester Classes', type: 'ACADEMIC' },
  { date: '2025-12-25', event: 'Christmas - Holiday', type: 'HOLIDAY' },
  // 2026 Key Dates
  { date: '2026-01-01', event: 'New Year - Holiday', type: 'HOLIDAY' },
  { date: '2026-01-21', event: 'Cycle Test - I (Even Sem)', type: 'EXAM' },
  { date: '2026-01-26', event: 'Republic Day - Holiday', type: 'HOLIDAY' },
  { date: '2026-03-02', event: 'Cycle Test - II (Even Sem)', type: 'EXAM' },
  { date: '2026-04-06', event: 'End Semester Practical Exams', type: 'EXAM' },
  { date: '2026-04-14', event: 'Tamil New Year - Holiday', type: 'HOLIDAY' },
  { date: '2026-04-22', event: 'University Theory Exam Commencement', type: 'EXAM' },
  { date: '2026-05-01', event: 'May Day - Holiday', type: 'HOLIDAY' },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  { id: 'a1', title: 'Internal Exams Rescheduled', content: 'The internal exams scheduled for Monday have been moved to Wednesday due to the local holiday.', author: 'Dr. Sarah Wilson', authorRole: Role.HOD, createdAt: '2023-10-24T10:00:00Z' },
  { id: 'a2', title: 'Codeathon 2024', content: 'Register for the upcoming national level codeathon. Prizes worth 50k up for grabs!', author: 'Alice Smith', authorRole: Role.PRESIDENT, createdAt: '2023-10-23T14:30:00Z' },
];

export enum UserGroup {
  STUDENT = 'STUDENT',
  DOCTOR = 'DOCTOR',
}

export interface TeamMember {
  name: string;
  gender: 'male' | 'female' | '';
  age: string;
  phone: string;
  email: string;
  idCard: string;
  school: string;
  degree: 'undergraduate' | 'master' | 'phd' | '';
  major: string;
  grade: string;
}

export interface FormData {
  // Common
  group: UserGroup | null;
  
  // Basic Info (For Individual or Team Leader)
  name: string;
  gender: 'male' | 'female' | '';
  age: string;
  phone: string;
  email: string;
  idCard: string;
  
  // Survey
  knowsAI: string;
  source: string;
  
  // Student Specific
  schoolName?: string;
  degree?: 'undergraduate' | 'master' | 'phd' | '';
  major?: string;
  grade?: string;
  isTeam?: boolean;
  teamName?: string;
  teamMembers?: TeamMember[];

  // Doctor Specific
  hospitalName?: string;
  department?: string;
  title?: string;
  yearsOfWork?: string;
  certificateFile?: File | null;
}

export interface NavItem {
  label: string;
  path: string;
  id?: string; // For scroll links
}

export interface StatMetric {
  name: string;
  value: number;
}
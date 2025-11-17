export interface FiscalYearState {
  EnableYear: string;
  EnableTimes: string;
  EnableFrom: string;
  EnableIsActive: boolean;
  sk: string;
  EnableSchoolId: string;
  pk: string;
  EnableTo: string;
  SchoolId: string;
}

export interface ClassState {
  classId: string;
  schoolId: string;
  className: string;
}

export interface GroupState {
  sk: string;
  GroupName: string;
  detail: string;
  permission: boolean;
}

export interface StudentFeedback {
  studentId: number;
  studentNum: number;
  gradeName?: string;
  className?: string;
  IsLock: boolean;
  feedback: [number, string[], boolean][];
  studentName?: string;
}

export interface ClassFeedbackList {
  className: string;
  gradeName: string;
  students: StudentFeedback[];
}

export interface GradeState {
  gradeName: string;
  classes: ClassState[];
}

export interface TeacherFeedbackState {
  gradeName: string;
  className: string;
  classId: string;
  studentNum: number;
  feedback: [number | null, string[] | null, boolean | null][];
  studentName?: string;
}

export type TeacherFeedbackStateType = [number | null, string[] | null, boolean | null][];

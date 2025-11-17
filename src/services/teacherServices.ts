import client from './client';
import { ClassFeedbackList, FiscalYearState, GradeState, GroupState, TeacherFeedbackState } from '../types/teacherTypes';

export const getTeacherInfo = ({ token }: { token?: string }) => {
  if (!token) {
    return client.get<{
      group: GroupState[];
      grades: GradeState[];
      fiscal_years: FiscalYearState[];
      defaultAvt: FiscalYearState;
    }>(`/tea/teachers/teacher-info`);
  }
  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const requestOptions = {
    headers,
  };
  return client.get<{
    group: GroupState[];
    grades: GradeState[];
    fiscal_years: FiscalYearState[];
    defaultAvt: FiscalYearState;
  }>(`/tea/teachers/teacher-info`, requestOptions);
};

export const getStudentList = ({ classId, fiscalYearId }: { classId: string; fiscalYearId: string }) => {
  return client.get<ClassFeedbackList>(`/tea/teachers/classList/${classId}/${fiscalYearId}`);
};

export const getGroupList = ({ groupId, fiscalYearId }: { groupId: string; fiscalYearId: string }) => {
  return client.get<ClassFeedbackList>(`/tea/teachers/teacher-group/${groupId}/${fiscalYearId}`);
};

export const getFeedback = (studentId: string | null, fiscalYearId?: string) => {
  return client.get<TeacherFeedbackState>(`/tea/teachers/studentFeedBack/${studentId}/${fiscalYearId}`);
};

export const changeStatusLock = ({ studentId, fiscalYearId }: { studentId: number; fiscalYearId: string | number }) => {
  return client.get<{ IsLock: boolean }>(`/tea/teachers/teacher/updateIsLock/${studentId}/${fiscalYearId}`);
};

export const getUserTeacherApi = async (email: string) => {
  return await client.get(`/app/setting/teacher-info?Email=${email}`);
};

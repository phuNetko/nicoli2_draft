import client from './client';
import { Questions } from '../utils/helpers/ConvertQuestion';
import { getTodayFormatted, getTodayFormattedNoTime } from '../utils/helpers/getTodayFormatted';

export const getUsernameByClass = async ({
  ClassClassName,
  ClassGradeName,
  SchoolId,
  StudentNum,
}: {
  ClassClassName: string;
  SchoolId: string;
  ClassGradeName: string;
  StudentNum: number;
}) => {
  return await client.post<{
    Username: string;
  }>('/app/setting/students/username', {
    ClassClassName,
    ClassGradeName,
    SchoolId,
    StudentNum,
  });
};

export const getInfo = async ({ usename, token }: { usename: string; token?: string }) => {
  if (!token) {
    return await client.get<{
      age: number;
      className: string;
      studentNum: '' | number;
      gradeName: string;
      studentId: string | number;
      hasFeedback: boolean;
      availableSurvey: boolean;
      schoolCity: string;
      schoolId: string;
      schoolType: string;
    }>(`/st/students/student-info/${usename}/${getTodayFormatted()}`);
  }
  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const requestOptions = {
    headers,
  };

  return await client.get<{
    age: number;
    className: string;
    studentNum: '' | number;
    gradeName: string;
    studentId: string | number;
    hasFeedback: boolean;
    availableSurvey: boolean;
    schoolCity: string;
    schoolId: string;
    schoolType: string;
  }>(`/st/students/student-info/${usename}/${getTodayFormatted()}`, requestOptions);
};

export const getQuestions = async (age: number) => {
  return await client.get<Questions[]>(`/st/question/all/${age}`);
};

export const sendAnswers = async ({
  answers,
  studentId,
}: {
  answers: { [x: string]: number }[];
  studentId: string | number;
}) => {
  return await client.post(`/st/students/save-question/${studentId}/enable/${getTodayFormatted()}`, answers);
};

export const getFeedback = async ({ studentId }: { studentId: number | string }) => {
  return await client.get<{
    feedback: [number, string[], boolean][];
  }>(`/st/students-question/${studentId}/${getTodayFormattedNoTime()}`);
};

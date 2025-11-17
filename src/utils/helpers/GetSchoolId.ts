import store from '../../store';
import { studentPool, teacherPool } from '../../services/cognito';
import { checkIsStudent } from './CheckIsStudent';

export const getSchoolId = () => {
  const isStudent = checkIsStudent();
  const hash = window.location.hash;
  const oldUrl = hash.includes('#');
  const schoolIdParam = oldUrl ? hash.split('/')[3] : window.location.pathname.split('/')[1];

  if (schoolIdParam === 'login') return 'login';

  const schoolIdStore = store.getState().auth.schoolId || '';
  const userPool = isStudent ? studentPool : teacherPool;

  const section = userPool.getCurrentUser();
  const schoolId = section ? schoolIdStore || schoolIdParam : schoolIdParam || schoolIdStore;
  return schoolId;
};

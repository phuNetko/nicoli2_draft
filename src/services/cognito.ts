import { CognitoUserPool } from 'amazon-cognito-identity-js';

export const studentPool = new CognitoUserPool({
  UserPoolId: import.meta.env.VITE_STUDENT_POOL_ID || '',
  ClientId: import.meta.env.VITE_STUDENT_CLIENT_ID || '',
});

export const teacherPool = new CognitoUserPool({
  UserPoolId: import.meta.env.VITE_TEACHER_POOL_ID || '',
  ClientId: import.meta.env.VITE_TEACHER_CLIENT_ID || '',
});

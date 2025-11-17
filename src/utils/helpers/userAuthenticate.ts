import {
  AuthenticationDetails,
  CognitoRefreshToken,
  CognitoUser,
  CognitoUserSession,
} from 'amazon-cognito-identity-js';
import { deleteSession, setIsLogin, setIsLogout } from '../../store/authConfigSlice';
import { deleteStudent } from '../../store/studentConfigSlice';
import { deleteTeacher } from '../../store/teacherConfigSlice';
import store from '../../store';
import { checkIsStudent } from './CheckIsStudent';
import { studentPool, teacherPool } from '../../services/cognito';
import { initializeAwsRum } from './awsRum';

export const userPool = checkIsStudent() ? studentPool : teacherPool;

export const authenticate = (username: string, password: string) => {
  return new Promise((resolve, reject) => {
    const user = new CognitoUser({
      Username: username,
      Pool: userPool,
    });
    const authDetails = new AuthenticationDetails({
      Username: username,
      Password: password,
    });

    user.authenticateUser(authDetails, {
      onSuccess: (result) => {
        resolve(result);
      },
      onFailure: (err) => {
        reject(err);
      },
    });
  });
};

export const logout = () => {
  const user = userPool.getCurrentUser();
  const isRemember = store.getState().auth.isRemember;
  user?.signOut();
  store.dispatch(setIsLogin(false));
  sessionStorage.removeItem('token');
  localStorage.removeItem('language');
  store.dispatch(deleteSession());
  store.dispatch(setIsLogout(true));
  store.dispatch(
    deleteStudent({
      isRemember,
    }),
  );
  store.dispatch(deleteTeacher());
  setTimeout(() => {
    store.dispatch(setIsLogout(false));
  }, 1500);
  const awsLog = initializeAwsRum();
  if (awsLog) awsLog.recordEvent('logout', { buttonName: ' ログアウト' });
};

const getSession = () => {
  return new Promise((resolve, reject) => {
    const user = userPool.getCurrentUser();
    if (user) {
      user.getSession((err: Error | null, session: CognitoUserSession | null) => {
        if (err) {
          reject(err);
        } else {
          resolve(session);
        }
      });
    } else {
      reject();
    }
  });
};

const refreshToken = (refreshToken: CognitoRefreshToken) => {
  const user = userPool.getCurrentUser();
  return new Promise((resolve, reject) => {
    user?.refreshSession(refreshToken, (err, session) => {
      if (err) {
        reject(err);
      } else {
        resolve(session);
      }
    });
  });
};

export const getIdToken = async (isRemember: boolean, saveToken?: () => void) => {
  try {
    const currentSession = (await getSession()) as CognitoUserSession;
    if (!currentSession) return '';
    const idToken = currentSession.getIdToken();
    const expirationTime = idToken.getExpiration() * 1000;
    if (expirationTime <= Date.now()) {
      if (isRemember) {
        const newSession = (await refreshToken(currentSession.getRefreshToken())) as any;
        if (saveToken) saveToken();
        return newSession.idToken.jwtToken;
      } else {
        return '';
      }
    }
    return idToken.getJwtToken();
  } catch (e) {
    console.log(e);
    return '';
  }
};

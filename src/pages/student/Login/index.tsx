import { Spinner } from '@material-tailwind/react';
import { useDispatch, useSelector } from 'react-redux';
import React, { lazy, useContext, useEffect, useState } from 'react';
import {
  deleteSession,
  saveToken,
  setIsLogin,
  setIsLoginSuccess,
  setIsLogout,
  setLoginFailed,
  setPassword,
  setSchoolId,
  setUsername,
} from '@/store/authConfigSlice';
import QuestionModal from '@/components/Modal/Question';
import { useInterval } from '@/hooks/useInterval';
import LoadingLogin from '@/components/Loading/LoadingLogin';
import store, { IRootState } from '@/store';
import TextNoPage from '@/components/Layouts/NoPage/TextNoPage';
import { getSchoolId } from '@/utils/helpers/GetSchoolId';
import { authenticate } from '@/utils/helpers/userAuthenticate';
import { deleteStudent, setInfo } from '@/store/studentConfigSlice';
import { getInfo } from '@/services/studentServices';
import { getUrlSSO, saveLogs } from '@/services/bothServices';
import { convertFullwidthToHalfwidth } from '@/utils/helpers/convertFullwidthToHalfwidth';
import { ErrorContext, ErrorContextProps } from '@/providers/Error';
import { initializeAwsRum } from '@/utils/helpers/awsRum';
import { toggleLoading } from '@/store/themeConfigSlice';
import { getMunicipality } from '@/utils/helpers/GetMunicipality';
import { useParams } from 'react-router-dom';

const LoginClass = lazy(() => import('./LoginClass'));
const LoginId = lazy(() => import('./LoginId'));

const maxFailed = 5;

const Login: React.FC = () => {
  const dispatch = useDispatch();
  const loading = useSelector((state: IRootState) => state.theme.isLoading);
  const isLogout = useSelector((state: IRootState) => state.auth.isLogout);
  const authConfig = useSelector((state: IRootState) => state.auth);
  const { schoolId } = useParams();

  const isSimple = useSelector((state: IRootState) => state.auth.simpleLogin);
  const [isError, setIsError] = useState<boolean>(false);
  const [isErrorAccDisable, setIsErrorAccDisable] = useState<boolean>(false);
  const [loadLogin, setLoadLogin] = useState<boolean>(false);
  const [loadLoginType, setLoadType] = useState<boolean>(false);
  const [timer, setTimer] = useState<number>(0);
  const isSchoolDisabledOrNotAvailable = useSelector((state: IRootState) => state.auth.isSchoolDisabledOrNotAvailable);
  const { onError } = useContext<ErrorContextProps>(ErrorContext);
  const municipalityCodeParam = getMunicipality();
  useInterval(() => {
    setTimer(timer - 1);
  }, 1000);

  const onLogin = async (usernameRaw: string, passwordRaw: string) => {
    const username = convertFullwidthToHalfwidth(usernameRaw);
    const password = convertFullwidthToHalfwidth(passwordRaw);
    try {
      setLoadLogin(true);
      const result: any = await authenticate(username, password);
      const token = result.idToken.jwtToken;
      const res = await getInfo({ usename: username, token: token });
      dispatch(setInfo(res.data));
      dispatch(setUsername(username));
      if (authConfig.isRemember) {
        dispatch(saveToken(result.idToken.jwtToken));
        sessionStorage.removeItem('token');
        dispatch(setPassword(password));
      } else {
        sessionStorage.setItem('token', result.idToken.jwtToken);
        dispatch(saveToken(''));
      }
      dispatch(setIsLoginSuccess(true));
      dispatch(setIsLogin(true));
      saveLogs({ log: { username, password, func: 'Success - login student', location: window.location } });
    } catch (error: any) {
      const awsLog = initializeAwsRum();
      if (awsLog) awsLog.recordError(error);

      saveLogs({ log: { error, username, password, func: 'Error - login student', location: window.location } });
      console.log(error);
      if (error.response?.data?.message === 'アカウントが無効です') {
        setIsErrorAccDisable(true);
      } else if (error?.response?.status == 403) {
        onError({ isError: true, title: error.response?.data?.message || error.message, requiredDisplay: true });
      } else {
        setIsError(true);
      }
      dispatch(setLoginFailed());
      dispatch(setSchoolId(getSchoolId()));
      sessionStorage.removeItem('token');
      dispatch(deleteSession());
      store.dispatch(
        deleteStudent({
          isRemember: authConfig.isRemember,
        }),
      );
    } finally {
      setLoadLogin(false);
    }
  };
  const handleSubmitSSO = async (provider: string) => {
    const body = {
      state: {
        municipalityCode: municipalityCodeParam || '',
        schoolId: schoolId || '',
        redirectUrl: `https://${import.meta.env.VITE_REDIRECT_URI}handle-login`,
        url: `https://${municipalityCodeParam}.${import.meta.env.VITE_REDIRECT_URI}${schoolId}`,
        provider: provider,
        system: 'STUDENT',
      },
      system: 'STUDENT',
    };
    try {
      dispatch(toggleLoading(true));
      const { data } = await getUrlSSO(body, provider);
      window.location.href = data;
    } catch (error) {
      console.log(error);
    } finally {
      dispatch(toggleLoading(false));
    }
  };
  useEffect(() => {
    if (timer === 0 && authConfig.loginFailed === maxFailed) {
      dispatch(setLoginFailed());
    }
  }, [timer, authConfig.loginFailed]);

  useEffect(() => {
    if (authConfig.loginFailed === maxFailed) {
      setTimer(59);
      setIsError(false);
    }
  }, [authConfig.loginFailed]);

  useEffect(() => {
    if (!authConfig.isRemember) {
      dispatch(deleteSession());
    }
    if (isLogout) {
      setTimeout(() => {
        dispatch(setIsLogout(false));
      }, 1500);
    }
  }, []);

  const form = () => {
    if (loading) return null;
    if (isSimple === null) {
      return <TextNoPage />;
    } else if (isSimple) {
      return <LoginClass onLogin={onLogin} setLoadLogin={setLoadLogin} setIsError={setIsError} onSubmitSSO={handleSubmitSSO} />;
    } else if (!isSimple) {
      return <LoginId onLogin={onLogin} onSubmitSSO={handleSubmitSSO} />;
    }
  };

  return (
    <>
      {isSchoolDisabledOrNotAvailable ? (
        <TextNoPage />
      ) : (
        <>
          {authConfig.loginFailed === maxFailed ? (
            <p className='text-center text-[16px] '>{`ロックが解除されるまで 0:00:${timer < 10 ? `0${timer}` : timer
              } お待ちください。`}</p>
          ) : (
            <div>
              {loadLoginType ? (
                <div className='w-full flex justify-center'>
                  <Spinner color='blue' className='w-10 h-10' />
                </div>
              ) : (
                <div className='w-full mt-10'>
                  {form()}
                  {loadLogin && <LoadingLogin />}
                  <QuestionModal
                    body={
                      <div className='text-center'>
                        <p>ログインできません</p>
                        <p>ユーザー名とパスワードを確認してください</p>
                        <p>(Cognito Error Message)</p>
                      </div>
                    }
                    rightLabel='もどる'
                    open={isError}
                    handleClose={() => setIsError((curr) => !curr)}
                    handleRight={() => setIsError((curr) => !curr)}
                  />
                  <QuestionModal
                    body={
                      <div className='text-center'>
                        <p>アカウントが無効です</p>
                      </div>
                    }
                    rightLabel='もどる'
                    open={isErrorAccDisable}
                    handleClose={() => setIsErrorAccDisable((curr) => !curr)}
                    handleRight={() => setIsErrorAccDisable((curr) => !curr)}
                  />
                </div>
              )}
            </div>
          )}
          {isLogout && (
            <div className='absolute z-20 bottom-0 left-0 right-0 bg-black text-white py-5 px-6'>
              ロ グ ア ウ ト し ま し た
            </div>
          )}
        </>
      )}{' '}
    </>
  );
};

export default Login;

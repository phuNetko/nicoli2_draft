import { useNavigate } from 'react-router';
import { Button } from '@material-tailwind/react';
import { useDispatch, useSelector } from 'react-redux';
import { startTransition, useContext, useEffect, useState } from 'react';
import { setCurrentNotice, setFeedback, setInfo, setStudentIdDoingSurvey } from '@/store/studentConfigSlice';
import { IRootState } from '@/store';
import { ErrorContext, ErrorContextProps } from '@/providers/Error';
import LoadingLogin from '@/components/Loading/LoadingLogin';
import { useTranslation } from 'react-i18next';
import { getFeedback, getInfo } from '@/services/studentServices';
import { logout } from '@/utils/helpers/userAuthenticate';
import { setIsLoginSuccess } from '@/store/authConfigSlice';
import { initializeAwsRum } from '@/utils/helpers/awsRum';
import { IMAGE } from '@/constants/image.setting';

const StudentHome: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { onError } = useContext<ErrorContextProps>(ErrorContext);

  const student = useSelector((state: IRootState) => state.student);
  const locale = useSelector((state: IRootState) => state.auth.locale);
  const username = useSelector((state: IRootState) => state.auth.username);
  const studentIdDoingSurvey = useSelector((state: IRootState) => state.student.studentIdDoingSurvey);
  const [loading, setLoading] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  const handleNavNotice = () => {
    if (!isError) {
      dispatch(setCurrentNotice(0));
      startTransition(() => {
        navigate('/SurveyNotice');
      });
    }
    const awsLog = initializeAwsRum();
    if (awsLog)
      awsLog.recordEvent('handleNavNotice', {
        link: '/SurveyNotice',
        buttonName: 'アンケートをうける',
      });
  };

  const handleNavFeedback = () => {
    if (student.info.hasFeedback) {
      handleGetFeedback();
    } else {
      navigate('/Feedback');
    }
    const awsLog = initializeAwsRum();
    if (awsLog)
      awsLog.recordEvent('handleNavFeedback', {
        link: '/Feedback',
        buttonName: '結果をみる',
      });
  };

  const getInfoStudent = async () => {
    setLoading(true);
    try {
      const res = await getInfo({ usename: username });
      dispatch(setInfo(res.data));
    } catch (error: any) {
      const awsLog = initializeAwsRum();
      if (awsLog) awsLog.recordError(error);
      setIsError(true);
      onError({ isError: true, title: error.response?.data?.message || error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleGetFeedback = async () => {
    setIsLoading(true);
    await getFeedback({ studentId: student.info.studentId })
      .then((res) => {
        dispatch(
          setFeedback({
            feedback: res.data.feedback,
          }),
        );
        navigate('/Feedback');
      })
      .catch((e) => {
        const awsLog = initializeAwsRum();
        if (awsLog) awsLog.recordError(e);
        onError({ isError: true, title: e.response?.data?.message });
        dispatch(
          setFeedback({
            feedback: [],
          }),
        );
      })
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    if (!student.info.studentId) {
      getInfoStudent();
    } else {
      if (student.info.studentId === studentIdDoingSurvey) {
        handleNavNotice();
        dispatch(setStudentIdDoingSurvey(''));
      }
    }
    setTimeout(() => {
      dispatch(setIsLoginSuccess(false));
    }, 2500);
  }, []);

  return (
    <div>
      <p className='text-center text-[24px] '>
        {student.info.gradeName}
        {t('年')}
        {student.info.className}
        {t('組')}
        {student.info.studentNum}
        {t('番')}
      </p>
      <div className='mt-3 flex items-center flex-col'>
        {student.info.availableSurvey && (
          <Button
            onClick={handleNavNotice}
            className='relative w-full max-w-[350px] h-[60px] flex items-center font-light justify-center gap-3 bg-[var(--bg-student)] hover:bg-[var(--hover-student)] mb-[18px]'
          >
            <img src={IMAGE.PhoneIcon} alt='phone' className='absolute left-[30px] w-8 h-8' />
            <span className='text-[16px]'>アンケートをうける</span>
          </Button>
        )}
        {student.info.hasFeedback && (
          <Button
            onClick={handleNavFeedback}
            className='relative w-full max-w-[350px] h-[60px] flex items-center font-light justify-center gap-3 bg-[var(--bg-student)] hover:bg-[var(--hover-student)]'
          >
            <img src={IMAGE.BarGrapIcon} alt='bar-grap' className='absolute left-[30px] w-8 h-8' />
            <span className='text-[16px]'>結果をみる</span>
          </Button>
        )}
      </div>
      <div className='w-full flex justify-center mt-14'>
        <Button
          onClick={logout}
          variant='outlined'
          className='bg-white hover:bg-[#E6EBEF] py-2 mb-10 w-[220px] mx-auto rounded-[4px] border-[#B7B7B7] border-[2px] text-[14px] text-[#636569]  font-light'
        >
          ログアウト
        </Button>
      </div>
      {loading && <LoadingLogin />}
    </div>
  );
};

export default StudentHome;

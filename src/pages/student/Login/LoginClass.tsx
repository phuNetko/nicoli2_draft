import * as Yup from 'yup';
import { useFormik } from 'formik';
import { useSelector } from 'react-redux';
import { getUsernameByClass } from '@/services/studentServices';
import Submit from '@/components/Button/Submit';
import Input from '@/components/Form/Input';
import { IRootState } from '@/store';
import Remember from './Remember';
import { ChangeEvent, useContext } from 'react';
import { ErrorContext, ErrorContextProps } from '@/providers/Error';
import { decrypt } from '@/utils/helpers/Crypto';
import { saveLogs } from '@/services/bothServices';
import { stringWithoutSpaces } from '@/utils/src/utils/stringWithoutSpaces';
import { convertFullwidthToHalfwidth } from '@/utils/helpers/convertFullwidthToHalfwidth';
import { initializeAwsRum } from '@/utils/helpers/awsRum';
import SubmitSSO from '@/components/Button/SubmitSSO';

interface FormValues {
  grade: string;
  class: string;
  studentId: string | number;
  password: string;
}

interface LoginClass {
  setIsError: React.Dispatch<React.SetStateAction<boolean>>;
  setLoadLogin: React.Dispatch<React.SetStateAction<boolean>>;
  onLogin: (username: string, password: string) => void;
  onSubmitSSO?: (provider: string) => void;
}

const LoginClass: React.FC<LoginClass> = ({ onLogin, setLoadLogin, setIsError, onSubmitSSO }) => {
  const schoolId = useSelector((state: IRootState) => state.auth.schoolId);
  const auth = useSelector((state: IRootState) => state.auth);
  const studentInfo = useSelector((state: IRootState) => state.student.info);
  const { onError } = useContext<ErrorContextProps>(ErrorContext);

  const formik = useFormik<FormValues>({
    initialValues: {
      grade: auth.isRemember ? studentInfo.gradeName : '',
      class: auth.isRemember ? studentInfo.className : '',
      studentId: auth.isRemember ? studentInfo.studentNum : '',
      password: auth.isRemember ? decrypt(auth.password) : '',
    },
    validationSchema: Yup.object({
      grade: Yup.string().required('学年を入力してくださ...'),
      class: Yup.string().required('組を入力してくださ...'),
      studentId: Yup.number()
        .integer('出席番号は正の整数である必要があります')
        .positive('出席番号は正の整数である必要があります')
        .required('出席 番号を入力してください。')
        .typeError('出席番号は数字でなければなりません'),
      password: Yup.string().required('パスワードを入力してください。'),
    }),
    onSubmit: async (values) => {
      if (schoolId) {
        setLoadLogin(true);
        await getUsernameByClass({
          ClassClassName: convertFullwidthToHalfwidth(values.class),
          ClassGradeName: convertFullwidthToHalfwidth(values.grade),
          SchoolId: schoolId,
          StudentNum: Number(values.studentId),
        })
          .then((res) => {
            onLogin(res.data.Username, values.password);
            saveLogs({
              log: {
                class: values.class,
                studentId: values.class,
                password: values.password,
                schoolId,
                location: window.location,
                func: 'Success - login simple student',
              },
            });
          })
          .catch((error) => {
            const awsLog = initializeAwsRum();
            if (awsLog) awsLog.recordError(error);
            console.log(error);
            setLoadLogin(false);
            onError({ isError: true, title: error.response?.data?.message || error.message, requiredDisplay: true });
            saveLogs({
              log: {
                error,
                class: values.class,
                studentId: values.class,
                password: values.password,
                schoolId,
                location: window.location,
                func: 'Error - login simple student',
              },
            });
          });
      }
    },
  });

  const setValue = (fieldName: string, e: ChangeEvent<any>) => {
    let value = e.target.value.trim();
    if (fieldName === 'studentId') {
      value = stringWithoutSpaces(e.target.value);
      value = convertFullwidthToHalfwidth(value);
    }
    formik.setFieldValue(fieldName, value);
  };

  return (<>
    <form onSubmit={formik.handleSubmit}>
      <div className='flex gap-2.5'>
        <Input
          id='grade'
          name='grade'
          label='学年'
          onChane={(e) => setValue('grade', e)}
          value={formik.values.grade}
          error={
            formik.touched.grade && formik.errors.grade ? (
              <div className='w-full line-clamp-1 text-[#D32F2F] text-[12px]  mb-2 pl-4'>{formik.errors.grade}</div>
            ) : null
          }
          color={formik.touched.grade && formik.errors.grade ? 'red' : ''}
        />

        <Input
          id='class'
          name='class'
          onChane={(e) => setValue('class', e)}
          value={formik.values.class}
          label='組'
          error={
            formik.touched.class && formik.errors.class ? (
              <div className='w-full line-clamp-1 text-[#D32F2F] text-[14px]  mb-2 pl-4'>{formik.errors.class}</div>
            ) : null
          }
          color={formik.touched.class && formik.errors.class ? 'red' : ''}
        />
      </div>
      <Input
        id='studentId'
        name='studentId'
        label='出席番号'
        onChane={(e) => setValue('studentId', e)}
        value={String(formik.values.studentId)}
        error={
          formik.touched.studentId && formik.errors.studentId ? (
            <div className='w-full line-clamp-1 text-[#D32F2F] text-[14px] mb-2 pl-4'>{formik.errors.studentId}</div>
          ) : null
        }
        color={formik.touched.studentId && formik.errors.studentId ? 'red' : ''}
      />
      <Input
        id='password'
        name='password'
        type='password'
        onChane={formik.handleChange}
        value={formik.values.password}
        label='パスワード'
        error={
          formik.touched.password && formik.errors.password ? (
            <div className='w-full line-clamp-1 text-[#D32F2F] text-[14px] mb-2 pl-4'>{formik.errors.password}</div>
          ) : null
        }
        color={formik.touched.password && formik.errors.password ? 'red' : ''}
      />

      {/* Remember */}
      <Remember />
      {/* Submit */}
      <Submit />
    </form>
    <SubmitSSO onSubmit={onSubmitSSO} />
  </>
  );
};

export default LoginClass;

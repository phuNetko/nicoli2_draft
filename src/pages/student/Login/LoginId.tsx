import React, { ChangeEvent } from 'react';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { useSelector } from 'react-redux';
import Input from '@/components/Form/Input';
import Submit from '@/components/Button/Submit';
import { IRootState } from '@/store';
import Remember from './Remember';
import { decrypt } from '@/utils/helpers/Crypto';
import SubmitSSO from '@/components/Button/SubmitSSO';

interface FormValues {
  username: string;
  password: string;
}

interface LoginProps {
  onLogin: (username: string, password: string) => void;
  onSubmitSSO?: (provider: string) => void;
}

const LoginId: React.FC<LoginProps> = ({ onLogin, onSubmitSSO }) => {
  const auth = useSelector((state: IRootState) => state.auth);

  const formik = useFormik<FormValues>({
    initialValues: {
      username: auth.isRemember ? auth.username : '',
      password: auth.isRemember ? decrypt(auth.password) : '',
    },
    validationSchema: Yup.object({
      username: Yup.string().required('ログインIDを入力してください。'),
      password: Yup.string().required('パスワードを入力してください。'),
    }),
    onSubmit: (values) => {
      const { password, username } = values;
      onLogin(username, password);
    },
  });

  const setValue = (fieldName: string, e: ChangeEvent<any>) => {
    formik.setFieldValue(fieldName, e.target.value.trim());
  };

  return (<>
    <form onSubmit={formik.handleSubmit}>
      <Input
        id='username'
        name='username'
        onChane={(e) => setValue('username', e)}
        value={formik.values.username}
        label='ログインID'
        error={
          formik.touched.username && formik.errors.username ? (
            <div className='w-full line-clamp-1 text-[#D32F2F] text-[14px]  mb-2 pl-4'>{formik.errors.username}</div>
          ) : null
        }
        color={formik.touched.username && formik.errors.username ? 'red' : ''}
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
      <Remember />
      <Submit />
    </form>
    <SubmitSSO onSubmit={onSubmitSSO} />
  </>
  );
};

export default LoginId;

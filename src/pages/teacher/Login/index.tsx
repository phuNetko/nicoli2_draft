// import React, { ChangeEvent, useContext, useEffect, useState } from 'react';
// import * as Yup from 'yup';
// import { useFormik } from 'formik';
// import { useDispatch, useSelector } from 'react-redux';
// import Input from '@/components/Form/Input';
// import Submit from '@/components/Button/Submit';
// import store, { IRootState } from '@/store';
// import Remember from './Remember';
// import LinkNicolin from './LinkNicolin';
// import {
//   deleteSession,
//   saveToken,
//   setIsLogin,
//   setIsLoginSuccess,
//   setIsLogout,
//   setLoginFailed,
//   setPassword,
//   setSchoolId,
//   setUsername,
// } from '@/store/authConfigSlice';
// import QuestionModal from '@/components/Modal/Question';
// import LoadingLogin from '@/components/Loading/LoadingLogin';
// import { getTeacherInfo, getUserTeacherApi } from '@/services/teacherServices';
// import { deleteTeacher, setDefaultAvt, setFiscalYears, setGrades, setGroup } from '@/store/teacherConfigSlice';
// import TextNoPage from '@/components/Layouts/NoPage/TextNoPage';
// import { getSchoolId } from '@/utils/helpers/GetSchoolId';
// import { authenticate } from '@/utils/helpers/userAuthenticate';
// import { decrypt } from '@/utils/helpers/Crypto';
// import { saveLogs } from '@/services/bothServices';
// import { convertFullwidthToHalfwidth } from '@/utils/helpers/convertFullwidthToHalfwidth';
// import { isValidEmail } from '@/utils/helpers/isValidEmail';
// import { ErrorContext, ErrorContextProps } from '@/providers/Error';
// import { initializeAwsRum } from '@/utils/helpers/awsRum';

// interface FormValues {
//   username: string;
//   password: string;
// }

// const LoginId = () => {
//   const auth = useSelector((state: IRootState) => state.auth);
//   const dispatch = useDispatch();
//   const isLogout = useSelector((state: IRootState) => state.auth.isLogout);
//   const authConfig = useSelector((state: IRootState) => state.auth);
//   const [loadLogin, setLoadLogin] = useState<boolean>(false);
//   const [isError, setIsError] = useState<boolean>(false);
//   const isSchoolDisabledOrNotAvailable = useSelector((state: IRootState) => state.auth.isSchoolDisabledOrNotAvailable);
//   const loading = useSelector((state: IRootState) => state.theme.isLoading);
//   const { onError } = useContext<ErrorContextProps>(ErrorContext);

//   const onLogin = async (usernameRaw: string, passwordRaw: string, email?: string) => {
//     const username = convertFullwidthToHalfwidth(usernameRaw);
//     const password = convertFullwidthToHalfwidth(passwordRaw);
//     setLoadLogin(true);
//     try {
//       const result: any = await authenticate(username, password);
//       if (authConfig.isRemember) {
//         dispatch(setPassword(password));
//       }
//       const userName = result.idToken.payload['cognito:username'];
//       const res = await getTeacherInfo({ token: result.idToken.jwtToken });
//       const { grades, fiscal_years, group, defaultAvt } = res.data;

//       dispatch(setGrades(grades));
//       dispatch(setGroup(group));
//       dispatch(setFiscalYears(fiscal_years));
//       dispatch(setDefaultAvt(defaultAvt));
//       dispatch(setSchoolId(defaultAvt?.SchoolId));
//       localStorage.setItem('schoolId', defaultAvt?.SchoolId);

//       if (email) {
//         dispatch(setUsername(email));
//       } else {
//         dispatch(setUsername(result.idToken.payload['cognito:username']));
//       }
//       if (authConfig.isRemember) {
//         dispatch(saveToken(result.idToken.jwtToken));
//         sessionStorage.removeItem('token');
//         dispatch(setPassword(password));
//       } else {
//         sessionStorage.setItem('token', result.idToken.jwtToken);
//         dispatch(saveToken(''));
//       }
//       dispatch(setIsLoginSuccess(true));
//       dispatch(setIsLogin(true));
//       saveLogs({ log: { username, password, func: 'Success - login teacher', location: window.location } });
//     } catch (error: any) {
//       // AWS log
//       const awsLog = initializeAwsRum();
//       if (awsLog) awsLog.recordError(error);
//       saveLogs({ log: { error, username, password, func: 'Error - login teacher', location: window.location } });
//       console.log(error);
//       const isCognitoError = error == 'NotAuthorizedException: Incorrect username or password.';
//       if (isCognitoError) {
//         setIsError(true);
//       } else {
//         onError({ isError: true, title: error.response?.data?.message || error.message, requiredDisplay: true });
//       }
//       dispatch(setLoginFailed());
//       dispatch(setSchoolId(getSchoolId()));
//       sessionStorage.removeItem('token');
//       store.dispatch(deleteSession());
//       store.dispatch(deleteTeacher());
//     } finally {
//       setLoadLogin(false);
//     }
//   };

//   const getUserTeacher = async (username: string) => {
//     setLoadLogin(true);
//     try {
//       const result: any = await getUserTeacherApi(username);
//       return result.data.TeacherUsername;
//     } catch (error: any) {
//       // AWS log
//       const awsLog = initializeAwsRum();
//       if (awsLog) awsLog.recordError(error);
//       onError({ isError: true, title: error.response?.data?.message || error.message, requiredDisplay: true });
//     } finally {
//       setLoadLogin(false);
//     }
//   };

//   const formik = useFormik<FormValues>({
//     initialValues: {
//       username: auth.isRemember ? auth.username : '',
//       password: auth.isRemember ? decrypt(auth.password) : '',
//     },
//     validationSchema: Yup.object({
//       username: Yup.string().required('ログインIDまたはメールアドレスを入力してください。'),
//       password: Yup.string().required('パスワードを入力してください。'),
//     }),
//     onSubmit: async (values) => {
//       const { password, username } = values;
//       if (isValidEmail(username)) {
//         const userNameTeacher = await getUserTeacher(username);
//         await onLogin(userNameTeacher, password, username);
//       } else {
//         onLogin(username, password);
//       }
//       const awsLog = initializeAwsRum();
//       if (awsLog)
//         awsLog.recordEvent('onSubmitLogin', { username: username, password: password, buttonName: ' ログイン' });
//     },
//   });

//   const setValue = (fieldName: string, e: ChangeEvent<any>) => {
//     formik.setFieldValue(fieldName, e.target.value.trim());
//   };

//   useEffect(() => {
//     if (!authConfig.isRemember) {
//       dispatch(deleteSession());
//     }
//     if (isLogout) {
//       setTimeout(() => {
//         dispatch(setIsLogout(false));
//       }, 1500);
//     }
//   }, []);

//   if (loading) return null;

//   return (
//     <>
//       {isSchoolDisabledOrNotAvailable ? (
//         <TextNoPage />
//       ) : (
//         <>
//           <form onSubmit={formik.handleSubmit}>
//             <Input
//               id='username'
//               name='username'
//               onChane={(e) => setValue('username', e)}
//               value={formik.values.username}
//               label='ユーザー名 or メールアドレス'
//               error={
//                 formik.touched.username && formik.errors.username ? (
//                   <div className='w-full line-clamp-1 text-[#FF0000] text-[12px] mb-2 pl-4'>
//                     {formik.errors.username}
//                   </div>
//                 ) : null
//               }
//               color={formik.touched.username && formik.errors.username ? 'red' : ''}
//             />
//             <Input
//               id='password'
//               name='password'
//               type='password'
//               onChane={formik.handleChange}
//               value={formik.values.password}
//               label='パスワード'
//               error={
//                 formik.touched.password && formik.errors.password ? (
//                   <div className='w-full line-clamp-1 text-[#FF0000] text-[12px] mb-2 pl-4'>
//                     {formik.errors.password}
//                   </div>
//                 ) : null
//               }
//               color={formik.touched.password && formik.errors.password ? 'red' : ''}
//             />
//             <Remember />
//             <Submit />
//             {/* <LinkNicolin /> */}
//             {loadLogin && <LoadingLogin />}
//             <QuestionModal
//               body={
//                 <div className='text-center'>
//                   <p>ログインできません</p>
//                   <p>ユーザー名とパスワードを確認してください</p>
//                   <p>(Cognito Error Message)</p>
//                 </div>
//               }
//               rightLabel='もどる'
//               open={isError}
//               handleClose={() => setIsError((curr) => !curr)}
//               handleRight={() => setIsError((curr) => !curr)}
//             />
//           </form>
//           {isLogout && (
//             <div className='absolute z-20 bottom-0 left-0 right-0 bg-black text-white py-5 px-6'>
//               ロ グ ア ウ ト し ま し た
//             </div>
//           )}
//         </>
//       )}
//     </>
//   );
// };

// export default LoginId;

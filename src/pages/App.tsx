// import React, { useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import { useDispatch, useSelector } from 'react-redux';
// import { createBrowserRouter, RouteObject, RouterProvider } from 'react-router-dom';
//   // import DefaultLayout from '../components/Layouts/DefaultLayout';
//   // import { studentRoutes } from '@/router/student';
//   // import { teacherRoutes } from '@/router/teacher';
// // import {
// //   changeIsRemember,
// //   setIsSchoolDisabledOrNotAvailable,
// //   setMunicipalityCode,
// //   setRole,
// //   setSavePassword,
// //   setSchoolId,
// //   setSchoolIdNotSave,
// //   setSimpleLogin,
// //   setMessageErrorPage,
// // } from '@/store/authConfigSlice';
// import { IRootState } from '../store';
// import 'buffer';
// // import { toggleLoading } from '@/store/themeConfigSlice';
// import Redirect from '../components/Layouts/Redirect';
// // import { getMunicipality } from '@/utils/helpers/GetMunicipality';
// // import { getSchoolId } from '@/utils/helpers/GetSchoolId';
// // import { municipalitySuita, oldMunicipalitySuita } from '@/utils/constants';
// // import { checkIsStudent } from '@/utils/helpers/CheckIsStudent';
// // import { checkTypeUrl, checkTypeUrlSimple } from '@/services/bothServices';
// // import { logout, userPool } from '@/utils/helpers/userAuthenticate';
// // import { initializeAwsRum } from '@/utils/helpers/awsRum';
// // import { ErrorMessages } from '@/utils/data/data';
// const App: React.FC = () => {
//   const dispatch = useDispatch();
//   const { t, i18n } = useTranslation();
//   // const locale = useSelector((state: IRootState) => state.auth.locale);
//   // const isStudent = checkIsStudent();
//   // const routes = isStudent ? [...studentRoutes] : [...teacherRoutes];
//   // dispatch(setRole(isStudent ? 'student' : 'teacher'));
//   // const location = window.location;
//   // const hash = location.hash;
//   // const oldUrl = hash.includes('#') && hash.split('/').length === 4;
//   // const auth = useSelector((state: IRootState) => state.auth);

//   // const municipalityCodeParam = getMunicipality();

//   // const checkLogin = async () => {
//   //   const schoolId = getSchoolId();
//   //   dispatch(toggleLoading(true));
//   //   try {
//   //     if (!isStudent && municipalityCodeParam === oldMunicipalitySuita) {
//   //       let urlRedirect = `https://${municipalitySuita}.${import.meta.env.VITE_APP_TEACHER_URL}`;
//   //       if (schoolId) urlRedirect += `/${schoolId}`;
//   //       return (window.location.href = urlRedirect);
//   //     }

//   //     const res = isStudent
//   //       ? oldUrl
//   //         ? await checkTypeUrl({ schoolId })
//   //         : await checkTypeUrl({ schoolId, municipalityCode: municipalityCodeParam })
//   //       : schoolId !== 'login'
//   //         ? await checkTypeUrl({ schoolId, municipalityCode: municipalityCodeParam })
//   //         : await checkTypeUrlSimple({ municipalityCode: municipalityCodeParam });

//   //     const { MunicipalityCode, StudentSimpleLogin, SavePasswordStudent, SavePasswordTeacher, EnableNicoli } =
//   //       res.data?.data;

//   //     if (!EnableNicoli) {
//   //       dispatch(setMessageErrorPage(ErrorMessages.ADMIN_OFF_SYSTEM));
//   //       dispatch(setIsSchoolDisabledOrNotAvailable(true));
//   //       return;
//   //     }

//   //     if (oldUrl) {
//   //       window.location.href = `https://${MunicipalityCode}.${import.meta.env.VITE_APP_STUDENT_URL}/${schoolId}`;
//   //     } else {
//   //       dispatch(setSimpleLogin(!!StudentSimpleLogin));
//   //       dispatch(setSchoolId(schoolId));
//   //       sessionStorage.setItem('schoolId', schoolId);
//   //       dispatch(setMunicipalityCode(municipalityCodeParam));
//   //       if (isStudent) {
//   //         if (!SavePasswordStudent) dispatch(changeIsRemember(false));
//   //         dispatch(setSavePassword(SavePasswordStudent));
//   //       } else {
//   //         if (!SavePasswordTeacher) dispatch(changeIsRemember(false));
//   //         dispatch(setSavePassword(SavePasswordTeacher));
//   //       }
//   //     }
//   //   } catch (err: any) {
//   //     const awsLog = initializeAwsRum();
//   //     if (awsLog) awsLog.recordError(err);
//   //     console.log(err);
//   //     dispatch(setIsSchoolDisabledOrNotAvailable(true));
//   //     dispatch(setMessageErrorPage(err.response.data.message || ErrorMessages.NOT_FOUND));
//   //     dispatch(setSimpleLogin(null));
//   //   } finally {
//   //     dispatch(toggleLoading(false));
//   //   }
//   // };

//   const finalRoutes: RouteObject[] = routes.map((route) => {
//     return {
//       ...route,
//       element: <DefaultLayout>{route.element}</DefaultLayout>,
//     };
//   });

//   const router = createBrowserRouter(finalRoutes);

//   useEffect(() => {
//     // if (window.location.pathname.includes('/handle-login')) {
//     //   return;
//     // } else {
//     //   checkLogin();
//     // }
//     // if (!auth.isRemember && !userPool.getCurrentUser()) {
//     //   logout();
//     // }
//   }, []);

//   useEffect(() => {
//     i18n.changeLanguage(locale);
//   }, []);

//   return <RouterProvider router={router} />;
// };

// export default App;

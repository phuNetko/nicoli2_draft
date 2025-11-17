// import { lazy } from 'react';
// import { RouteObject } from 'react-router';
// import PrivateRoute from './PrivateRoute';
// import PublicRoute from './PublicRoute';
// import { Navigate } from 'react-router-dom';

// const StudentHome = lazy(() => import('../pages/student'));
// const LoginLayout = lazy(() => import('../components/Layouts/LoginLayout'));
// const SurveyNoticeLayout = lazy(() => import('../components/Layouts/SurveyNoticeLayout'));
// const Login = lazy(() => import('../pages/student/Login'));
// const Notice = lazy(() => import('../pages/student/Notice'));
// const Survey = lazy(() => import('../pages/student/Survey'));
// const Feedback = lazy(() => import('../pages/student/Feedback'));
// const NoPage = lazy(() => import('../components/Layouts/NoPage'));
// const HandleLogin = lazy(() => import('../pages/student/HandleLogin'));

// const studentRoutes: RouteObject[] = [
//   {
//     path: '/',
//     element: <PrivateRoute />,
//     children: [
//       {
//         index: true,
//         element: (
//           <LoginLayout>
//             <StudentHome />
//           </LoginLayout>
//         ),
//       },
//       {
//         element: <SurveyNoticeLayout />,
//         children: [
//           {
//             path: '/SurveyNotice',
//             element: <Notice />,
//           },
//           {
//             path: '/Survey',
//             element: <Survey />,
//           },
//         ],
//       },
//       {
//         path: '/Feedback',
//         element: <Feedback />,
//       },
//       {
//         path: '*',
//         element: <Navigate to='/' />,
//       },
//     ],
//   },
//   {
//     element: <PublicRoute />,
//     children: [
//       {
//         path: '/:schoolId',
//         element: (
//           <LoginLayout>
//             <Login />
//           </LoginLayout>
//         ),
//       },
//       {
//         path: '/handle-login',
//         element: <HandleLogin />,
//       },
//     ],
//   },
//   {
//     path: '/404',
//     element: <NoPage />,
//   },
//   {
//     path: '*',
//     element: <NoPage />,
//   },
// ];

// export { studentRoutes };

// import { lazy } from 'react';
// import { RouteObject } from 'react-router';
// import PrivateRoute from './PrivateRoute';
// import PublicRoute from './PublicRoute';

// const Login = lazy(() => import('../pages/teacher/Login'));
// const LoginLayout = lazy(() => import('../components/Layouts/LoginLayout'));
// const ClassSelection = lazy(() => import('../pages/teacher/Selection'));
// const ClassFeedbackList = lazy(() => import('../pages/teacher/FeedbackList'));
// const Feedback = lazy(() => import('../pages/teacher/Feedback'));
// const NoPage = lazy(() => import('../components/Layouts/NoPage'));

// const teacherRoutes: RouteObject[] = [
//   {
//     path: '/',
//     element: <PrivateRoute />,
//     children: [
//       {
//         index: true,
//         element: <ClassSelection />,
//       },
//       {
//         path: '/ClassFeedbackList',
//         element: <ClassFeedbackList />,
//       },
//       {
//         path: '/GroupFeedbackList',
//         element: <ClassFeedbackList />,
//       },
//       {
//         path: '/Feedback',
//         element: <Feedback />,
//       },
//       {
//         path: '*',
//         element: <NoPage />,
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

// export { teacherRoutes };

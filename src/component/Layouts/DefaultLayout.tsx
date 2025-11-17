import { PropsWithChildren, Suspense, useContext, useEffect } from "react";
import Header from "./Header";
import { useDispatch, useSelector } from "react-redux";
import { IRootState } from "../../store";
// import { checkIsStudent } from '../../utils/helpers/CheckIsStudent';
import { useLocation } from "react-router-dom";
import { scrollTop } from "../../utils/helpers/ScrollTop";
// import { IRootState } from '@/store';
// import { useLocation } from 'react-router-dom';
// import { scrollTop } from '@/utils/helpers/ScrollTop';
// import { checkIsStudent } from '@/utils/helpers/CheckIsStudent';
// import { getInfo } from '@/services/studentServices';
// import { setInfo } from '@/store/studentConfigSlice';
// import { ErrorContext, ErrorContextProps } from '@/providers/Error';

const DefaultLayout = ({ children }: PropsWithChildren) => {
  // const isLoginSuccess = useSelector((state: IRootState) => state.auth.isLoginSuccess);
  // const isStudent = checkIsStudent();
  const student = useSelector((state: IRootState) => state.student);
  const auth = useSelector((state: IRootState) => state.auth);
  const token = sessionStorage.getItem("token") || auth.token;
  const dispatch = useDispatch();
  // const { onError } = useContext<ErrorContextProps>(ErrorContext);
  const { pathname } = useLocation();
  useEffect(() => {
    scrollTop();
  }, [pathname]);

  //   const getInfoStudent = async () => {
  //     try {
  //       const res = await getInfo({ usename: student.info.studentId.toString() });
  //       dispatch(setInfo(res.data));
  //     } catch (error: any) {
  //       console.log(error);
  //       onError({ isError: true, title: error.response?.data?.message || error.message });
  //     }
  //   };

  useEffect(() => {
    // const userName = student.info.studentId?.toString();
    // if (isStudent && token) {
    //   getInfoStudent();
    // }
  }, []);

  return (
    <div className="relative ">
      <div className="min-h-screen">
        <Header />
        <Suspense>
          <div className="flex-1 pt-[56px]">{children}</div>
        </Suspense>
      </div>
      {/* {isLoginSuccess && (
        <div className='absolute z-20 bottom-0 left-0 right-0 bg-black text-white py-5 px-6'>ログ イン し まし た</div>
      )} */}
    </div>
  );
};

export default DefaultLayout;

import { FC } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { IRootState } from '../store';

const PrivateRoute: FC = () => {
  const auth = useSelector((state: IRootState) => state.auth);
  const token = sessionStorage.getItem('token') || auth.token;
  const schoolId = auth.schoolId;

  return token ? <Outlet /> : <Navigate to={schoolId ? `${schoolId}` : 'login'} replace />;
};

export default PrivateRoute;

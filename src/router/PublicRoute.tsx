import { FC, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { IRootState } from '../store';
import { getSchoolId } from '../utils/helpers/GetSchoolId';

const PublicRoute: FC = () => {
  const navigate = useNavigate();
  const auth = useSelector((state: IRootState) => state.auth);
  const token = sessionStorage.getItem('token') || auth.token;
  const schoolIdParam = getSchoolId();
  const schoolId = localStorage.getItem('schoolId') || '';

  useEffect(() => {
    if (token) {
      navigate('/', { replace: true });
    }
    if (schoolId && !token && schoolIdParam === 'login') {
      navigate(`/${schoolId}`, { replace: true });
    }
  }, [token, navigate, schoolId, schoolIdParam]);

  return !token ? <Outlet /> : <Navigate to={'/'} replace />;
};

export default PublicRoute;

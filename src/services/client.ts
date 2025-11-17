import axios from 'axios';
import store from '../store';
  import { getMunicipality } from '../utils/helpers/GetMunicipality';
import { getIdToken, logout } from '../utils/helpers/userAuthenticate';
import { saveToken } from '../store/authConfigSlice';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

client.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('token') ?? store.getState().auth.token;
    const schoolId = store.getState().auth.schoolId || '';
    const municipalityCode = getMunicipality();
    if (token) {
      config.headers.authorization = `Bearer ${token}`;
    }
    if (schoolId !== 'login') {
      config.headers.schoolId = schoolId;
    }
    if (municipalityCode) {
      config.headers.municipalityCode = municipalityCode;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

let requestsToRefresh: any = [];
let isRefreshToken = false;

client.interceptors.response.use(
  (res) => res,
  (error) => {
    const { response, config } = error;
    const status = response?.status;
    const isRemember = store.getState().auth.isRemember;

    if (status === 403) {
      logout();
      return Promise.reject(error);
    }

    if (status === 401) {
      if (isRemember) {
        if (!isRefreshToken) {
          isRefreshToken = true;

          getIdToken(true)
            .then((access_token) => {
              store.dispatch(saveToken(access_token));
              requestsToRefresh.forEach((callback: any) => {
                callback(access_token);
              });
            })
            .catch((error: any) => {
              console.log(error);
              requestsToRefresh.forEach((cb: any) => cb(null));
            })
            .finally(() => {
              isRefreshToken = false;
              requestsToRefresh = [];
            });
        }

        return new Promise((resolve, reject) => {
          requestsToRefresh.push((token: string) => {
            if (token) {
              config.headers.Authorization = `Bearer ${token}`;
              resolve(client(config));
            }

            reject(error);
          });
        });
      } else {
        if (window.location.pathname !== '/SurveyNotice') {
          logout();
        }
        return Promise.reject(error);
      }
    }
    return Promise.reject(error);
  },
);

export default client;

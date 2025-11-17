import client from './client';

export const checkTypeUrl = async ({
  schoolId,
  municipalityCode,
}: {
  schoolId?: string | null;
  municipalityCode?: string;
}) => {
  return await client.get(`/app/setting/school/${schoolId}?municipalityCode=${municipalityCode || ''}`);
};

export const checkTypeUrlSimple = async ({ municipalityCode }: { municipalityCode: string }) => {
  return await client.get(`/app/setting/teacher/${municipalityCode || ''}`);
};

export const saveLogs = async ({ log }: { log: any }) => {
  return await client.post(`/app/setting/save-log`, {
    data: log,
  });
};
export const getUrlSSO = async (body: any, provider: string) => {
  return await client.post(`/app/sso/${provider}/url`, body);
};

export const getInfoSSO = async (body: any, provider: string) => {
  return await client.post(`/app/sso/${provider}/token`, body);
};

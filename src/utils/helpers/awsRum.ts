import { AwsRum, AwsRumConfig } from 'aws-rum-web';
import { checkIsStudent } from './CheckIsStudent';

export function initializeAwsRum(): AwsRum | undefined {
  const isStudent = checkIsStudent();
  const keyIdentityPoolId = isStudent ? "VITE_IDENTITY_POOL_ID_ST" : "VITE_IDENTITY_POOL_ID_TEA"
  const keyApplicationId = isStudent ? "VITE_APPLICATION_ID_ST" : "VITE_APPLICATION_ID_TEA"
  try {
    const {
      VITE_ENDPOINT: endpoint,
      VITE_APPLICATION_VERSION: applicationVersion,
      VITE_APPLICATION_REGION: applicationRegion
    } = import.meta.env;
    const identityPoolId = import.meta.env[keyIdentityPoolId];
    const applicationId = import.meta.env[keyApplicationId];
    if (!identityPoolId || !endpoint || !applicationId || !applicationVersion || !applicationRegion) {
      console.error('Missing required environment variables for AWS RUM initialization');
      return undefined;
    }

    const config: AwsRumConfig = {
      sessionSampleRate: 1,
      identityPoolId,
      endpoint,
      telemetries: ['performance', 'errors', 'http'],
      allowCookies: true,
      enableXRay: false,
    };

    return new AwsRum(applicationId, applicationVersion, applicationRegion, config);
  } catch (error) {
    console.error('Error initializing AWS RUM:', error);
    return undefined;
  }
}

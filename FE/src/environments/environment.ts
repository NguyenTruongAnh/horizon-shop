import { Environment } from './environment.model';

// TODO: set the real API and site URLs before the first deployment.
export const environment: Environment = {
  production: true,
  apiUrl: 'http://localhost:5000/api',
  siteUrl: 'http://localhost:4000',
};

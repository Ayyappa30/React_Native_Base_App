import { BASE_API_URL } from '@env';
// import crashlytics from '@react-native-firebase/crashlytics';
import axios from 'axios';
import { getAuthStates } from '../redux/selectors';

function APIKit(url = BASE_API_URL, isMultipart = false) {
  const SERVER_API = (url ?? BASE_API_URL ?? '').trim();

  if (!SERVER_API) {
    throw new Error('BASE_API_URL is missing. Check your .env and restart Metro with --reset-cache.');
  }

  const Kit = axios.create({
    baseURL: SERVER_API,
    timeout: 30000,
  });

  const responseHandler = (response: any) => {
    if (response.status === 401) {
      console.log('Unauthorized request');
    }
    return response;
  };

  const errorHandler = async (error: any) => {
    const additionalInfo = {
      baseURL: error?.config?.baseURL,
      requestURL: error?.config?.url,
      status: error?.response?.status ?? null,
      payload: error?.config?.data ?? null,
    };
    // crashlytics().log(`API ERROR Info: ${JSON.stringify(additionalInfo)}`);
    // crashlytics().recordError(error);
    if (error.response) {
      console.log('API Error Response:', error.response.data);
      return Promise.reject(
        new Error(
          typeof error.response.data?.message === 'string'
            ? error.response.data?.message
            : JSON.stringify(error.response.data),
        ),
      );
    } else if (error.request) {
      console.log('No Response Received:', error?.request);
      return Promise.reject(new Error('No response from server'));
    } else {
      console.log('Request Error:', error?.message);
      return Promise.reject(new Error(error?.message));
    }
  };

  Kit.interceptors.request.use(async function (config: any) {
    let { accessToken }: any = getAuthStates();
    if (accessToken) {
      config.headers['authorization'] = `Bearer ${accessToken}`;
    }
    if (isMultipart) {
      config.headers['Content-Type'] = 'multipart/form-data';
    } else {
      config.headers['Content-Type'] = 'application/json';
    }
    const curlCommand = `curl -X ${config?.method?.toUpperCase()} "${
      config?.baseURL + config?.url
    }" ${
      config.headers
        ? Object.entries(config.headers)
            .map(([key, value]) => `-H "${key}: ${value}"`)
            .join(' ')
        : ''
    } ${
      config.data
        ? `-H "Content-Type: application/json" -d '${JSON.stringify(
            config.data,
          )}'`
        : ''
    }`;

    console.log('Generated cURL Command:', curlCommand);
    return config;
  });

  Kit.interceptors.response.use(
    response => responseHandler(response),
    error => errorHandler(error),
  );

  return Kit;
}

export default APIKit;

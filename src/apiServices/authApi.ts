import APIKit from '.';
import {API_END_POINTS} from './apiEndpoint';

export const authApi = {
  login: async (payload: {
    username: string;
    password: string;
    role: string;
  }) => {
    const response = await APIKit().post(API_END_POINTS.loginRequest, payload);
    return response.data;
  },

  forgotPassword: async (payload: {type: string; value: string}) => {
    const response = await APIKit().post(
      API_END_POINTS.forgotPasswordRequest,
      payload,
    );
    return response.data;
  },

  verifyOtp: async (payload: any[]) => {
    const response = await APIKit().post(API_END_POINTS.verifyOtpRequest, payload);
    return response.data;
  },

  resendOtp: async (payload: {type: string; value: string}) => {
    const response = await APIKit().post(API_END_POINTS.resendOtpRequest, payload);
    return response.data;
  },

  createOrResetPassword: async (payload: Record<string, any>) => {
    const response = await APIKit().put(
      API_END_POINTS.createOrResetPasswordRequest,
      payload,
    );
    return response.data;
  },

  changePassword: async (payload: Record<string, any>) => {
    const response = await APIKit().put(
      API_END_POINTS.changePasswordRequest,
      payload,
    );
    return response.data;
  },

  signupFarmer: async (payload: Record<string, any>) => {
    const response = await APIKit().post(
      API_END_POINTS.farmerSignupRequest,
      payload,
    );
    return response.data;
  },
};

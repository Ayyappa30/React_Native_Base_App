import {RouteProp} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import React from 'react';

import {useAppSelector} from '../redux/hooks';
import ScreenPath from './screenPath';

export type RootStackParamList = {
  biometrics: {screenType?: string} | undefined;
  createPassword_farmer: undefined;
  farmerBottomTab_farmer: undefined;
  farmer_editProfile: {data?: any} | undefined;
  forgotPassword_farmer: undefined;
  fpCodeVerification_farmer: {data?: {emailOrPhone?: string}} | undefined;
  login_farmer: undefined;
  login_fieldOfficer: undefined;
  onboarding: undefined;
  otpVerification_farmer:
    | {data?: {email?: string; mobileNumber?: string}}
    | undefined;
  resetPassword_farmer: undefined;
  role_selection: undefined;
  signup_farmer: undefined;
};

export type NavigationProp = NativeStackNavigationProp<any>;
export type BiometricsScreenRouteProp = RouteProp<
  RootStackParamList,
  'biometrics'
>;
export type OtpVerificationFarmerRouteProp = RouteProp<
  RootStackParamList,
  'otpVerification_farmer'
>;
export type FpCodeVerificationFarmerRouteProp = RouteProp<
  RootStackParamList,
  'fpCodeVerification_farmer'
>;
export type Farmer_EditProfileRouteProp = RouteProp<
  RootStackParamList,
  'farmer_editProfile'
>;

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RouteStack = ({initialRouteName}: {initialRouteName: string}) => {
  const {isAuthenticated} = useAppSelector(state => state.auth);

  return (
    <Stack.Navigator
      initialRouteName={
        (initialRouteName as keyof RootStackParamList) || 'role_selection'
      }
      screenOptions={{headerShown: false}}>
      {!isAuthenticated ? (
        <>
          <Stack.Screen
            name="role_selection"
            component={ScreenPath.RoleSelection}
          />
          <Stack.Screen name="onboarding" component={ScreenPath.Onboarding} />
          <Stack.Screen
            name="login_farmer"
            component={ScreenPath.LoginFarmer}
          />
          <Stack.Screen
            name="login_fieldOfficer"
            component={ScreenPath.FieldOfficerComingSoon}
          />
          <Stack.Screen
            name="signup_farmer"
            component={ScreenPath.SignupFarmer}
          />
          <Stack.Screen
            name="forgotPassword_farmer"
            component={ScreenPath.ForgotPassword}
          />
          <Stack.Screen
            name="fpCodeVerification_farmer"
            component={ScreenPath.FPCodeVerification}
          />
          <Stack.Screen
            name="otpVerification_farmer"
            component={ScreenPath.OtpVerificationFarmer}
          />
          <Stack.Screen
            name="createPassword_farmer"
            component={ScreenPath.CreatePassword}
          />
          <Stack.Screen
            name="resetPassword_farmer"
            component={ScreenPath.ResetPassword}
          />
          <Stack.Screen name="biometrics" component={ScreenPath.Biometrics} />
        </>
      ) : (
        <Stack.Screen
          name="farmerBottomTab_farmer"
          component={ScreenPath.FarmerBottomTab}
        />
      )}
    </Stack.Navigator>
  );
};

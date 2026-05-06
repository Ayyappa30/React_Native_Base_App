import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import React from 'react';

import { useAppSelector } from '../redux/hooks';
import ScreenPath from './screenPath';

export type RootStackParamList = {
  biometrics: { screenType?: string } | undefined;
  userBottomTab: undefined;
  onboarding: undefined;
};

export type NavigationProp = NativeStackNavigationProp<any>;

const Stack = createNativeStackNavigator<RootStackParamList>();
const validInitialRoutes: Array<keyof RootStackParamList> = [
  'onboarding',
  'biometrics',
  'userBottomTab',
];

export const RouteStack = ({
  initialRouteName,
}: {
  initialRouteName: string;
}) => {
  const { isAuthenticated } = useAppSelector(state => state.common);

  const resolvedInitialRouteName = validInitialRoutes.includes(
    initialRouteName as keyof RootStackParamList,
  )
    ? (initialRouteName as keyof RootStackParamList)
    : isAuthenticated
    ? 'userBottomTab'
    : 'onboarding';

  return (
    <Stack.Navigator
      initialRouteName={resolvedInitialRouteName}
      screenOptions={{ headerShown: false, gestureEnabled: true }}
    >
      <Stack.Screen name="onboarding" component={ScreenPath.Onboarding} />
      <Stack.Screen name="biometrics" component={ScreenPath.Biometrics} />
      <Stack.Screen name="userBottomTab" component={ScreenPath.BottomTab} />
    </Stack.Navigator>
  );
};

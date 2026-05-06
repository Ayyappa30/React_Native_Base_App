// core
import {
  createNavigationContainerRef,
  RouteProp,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { addEventListener } from '@react-native-community/netinfo';
// import 'react-native-url-polyfill/auto';
import { default as ScreenPath, default as screenPath } from './screenPath';
import { useAppSelector } from '../redux/hooks';

export type RootStackParamList = {
  biometrics: { screenType?: string } | undefined;
  userBottomTab: undefined;
  onboarding: undefined;
  role_selection: undefined;
  tv_trace_traceToPlantation: { data?: any; type?: string };
  No_InternetScreen: undefined;
  home: undefined;
};

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

// =============== Props setup start ===============
// Common
export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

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
  const isOfflineRef = React.useRef(false);
  // const dispatch = useDispatch();
  // const { role } = useAppSelector(state => state.common);

  React.useEffect(() => {
    const unsubscribe = addEventListener(state => {
      const isOffline = !state.isConnected;
      if (isOffline && !isOfflineRef.current) {
        // Navigate to NoInternet screen
        if (navigationRef.isReady()) {
          navigationRef.navigate('No_InternetScreen');
        }
        isOfflineRef.current = true;
      } else if (!isOffline && isOfflineRef.current) {
        // Go back when internet is restored
        if (navigationRef.isReady() && navigationRef.canGoBack()) {
          navigationRef.goBack();
        }
        isOfflineRef.current = false;
      }
    });

    return () => unsubscribe();
  }, []);
  return (
    <Stack.Navigator
      initialRouteName={resolvedInitialRouteName}
      screenOptions={{ headerShown: false, gestureEnabled: true }}
    >
      {/* Common Screens */}
      <Stack.Screen name="onboarding" component={ScreenPath?.Onboarding} />
      <Stack.Screen name="home" component={ScreenPath?.Home} />
      <Stack.Screen name="biometrics" component={ScreenPath.Biometrics} />
      <Stack.Screen name="userBottomTab" component={ScreenPath.BottomTab} />
    </Stack.Navigator>
  );
};

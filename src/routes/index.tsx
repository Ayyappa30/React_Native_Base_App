import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { addEventListener } from '@react-native-community/netinfo';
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
  const isOfflineRef = React.useRef(false);
  const navigation = useNavigation<NavigationProp>();
  // const dispatch = useDispatch();
  // const { role } = useAppSelector(state => state.common);

  React.useEffect(() => {
    const unsubscribe = addEventListener(state => {
      const isOffline = !state.isConnected;
      if (isOffline && !isOfflineRef.current) {
        // Navigate to NoInternet screen
        navigation?.navigate('No_InternetScreen');
        isOfflineRef.current = true;
      } else if (!isOffline && isOfflineRef.current) {
        // Go back when internet is restored
        navigation?.goBack();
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
      <Stack.Screen name="onboarding" component={ScreenPath.Onboarding} />
      <Stack.Screen name="biometrics" component={ScreenPath.Biometrics} />
      <Stack.Screen name="userBottomTab" component={ScreenPath.BottomTab} />
    </Stack.Navigator>
  );
};

// core
import { RouteProp, useNavigation } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';
import * as React from 'react';

// services

// Constants
import { addEventListener } from '@react-native-community/netinfo';
import 'react-native-url-polyfill/auto';
import { default as ScreenPath, default as screenPath } from './screenPath';

// Define the navigation stack types
export type RootStackParamList = {
  // common
  onboarding: undefined;
  role_selection: undefined;
  tv_trace_traceToPlantation: { data?: any; type?: string };
  No_InternetScreen: undefined;
};

// =============== Props setup start ===============
// Common
export type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// props
export type CodeVerificationFieldOfficerRouteProp = RouteProp<
  RootStackParamList,
  'codeVerification_fieldOfficer'
>;

// =============== Props setup end ===============

// Define the RouteStack component
export const RouteStack = ({ initialRouteName }: { initialRouteName: any }) => {
  const Stack = createNativeStackNavigator<RootStackParamList>();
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

  // React.useEffect(() => {
  //   const handleURL = async (url: string | null) => {
  //     if (role !== STRINGS.farmer) return;
  //     if (!url) return;
  //     // Parse URL manually since Linking.parse doesn't exist
  //     const parseURL = (urlString: string) => {
  //       try {
  //         const urlObj = new URL(urlString);
  //         const path = urlObj.pathname.startsWith('/')
  //           ? urlObj.pathname.slice(1)
  //           : urlObj.pathname;
  //         console.log('queryParams', path);

  //         return { path };
  //       } catch (error) {
  //         console.error('Error parsing URL:', error);
  //         return { path: '', queryParams: {} };
  //       }
  //     };

  //     const parsed = parseURL(url);
  //     const path = parsed.path ?? '';

  //     // EXAMPLE LOGIC: detect URL pattern manually
  //     if (path.startsWith('event/')) {
  //       const eventId = path.split('/')[2];

  //       let { accessToken }: any = getAuthStates();
  //       console.log(
  //         "userType === 'farmer' && accessToken",
  //         // userType === 'farmer',
  //         accessToken,
  //         eventId,
  //       );
  //       dispatch(updateDeepLink(eventId));
  //       if (accessToken) {
  //         dispatch(updateInitialRouteName('farmerBottomTab_farmer'));
  //         navigation.reset({
  //           index: 0,
  //           routes: [{ name: 'farmerBottomTab_farmer' }],
  //         });
  //       } else {
  //         navigation.navigate('login_farmer');
  //       }
  //     }

  //     // You can also handle other routes like:
  //     else if (path.startsWith('survey/')) {
  //       const surveyId = path.split('/')[1];
  //       navigation.navigate('diffusion_surveyDetails_fieldOfficer', {
  //         data: { id: surveyId },
  //       });
  //     }

  //     // Add more path checks here as needed
  //     else {
  //       console.warn('Unknown path:', path);
  //       // optionally navigate to a fallback screen
  //     }
  //   };

  //   const onReceiveURL = ({ url }: { url: string }) => handleURL(url);

  //   // Initial app open
  //   const init = async () => {
  //     const initialUrl = await Linking.getInitialURL();
  //     if (initialUrl) await handleURL(initialUrl);
  //   };

  //   init();
  //   const sub = Linking.addEventListener('url', onReceiveURL);

  //   return () => sub.remove();
  // }, []);

  return (
    <Stack.Navigator
      initialRouteName={initialRouteName}
      screenOptions={{ gestureEnabled: true, headerShown: false }}
    >
      {/* Common Screens */}
      <Stack.Screen name="onboarding" component={ScreenPath?.Onboarding} />
    </Stack.Navigator>
  );
};

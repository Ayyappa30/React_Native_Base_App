import {NativeModules, Platform} from 'react-native';

const {GoogleMapsConfig} = NativeModules;

export const getGoogleMapsApiKey = async (): Promise<string> => {
  if (Platform.OS !== 'android') {
    throw new Error(
      'Google Maps route key lookup from gradle.properties is only implemented for Android.',
    );
  }

  const apiKey = await GoogleMapsConfig?.getApiKey?.();

  if (!apiKey || typeof apiKey !== 'string') {
    throw new Error(
      'Missing GOOGLE_MAPS_API_KEY in android/gradle.properties or native config module.',
    );
  }

  return apiKey;
};

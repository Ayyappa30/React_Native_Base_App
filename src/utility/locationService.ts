import { Alert, Linking, Platform } from 'react-native';
import { openSettings } from 'react-native-permissions';
import {
  checkLocationPermission,
  isDeviceLocationEnabled,
} from './permissions';
import Geolocation from '@react-native-community/geolocation';

const getCurrentPositionOptions = {
  enableHighAccuracy: true,
  timeout: 10000,
  maximumAge: 15000,
};

const watchPositionOptions = {
  interval: 10000,
  fastestInterval: 5000,
  timeout: 30000,
  maximumAge: 0,
  enableHighAccuracy: true,
  distanceFilter: 10,
  useSignificantChanges: false,
};

const openDeviceLocationSettings = async () => {
  try {
    if (Platform.OS === 'android') {
      await Linking.sendIntent('android.settings.LOCATION_SOURCE_SETTINGS');
      return;
    }
    await openSettings();
  } catch (error) {
    console.log('openDeviceLocationSettings error', error);
    await openSettings();
  }
};

export const fetchLocation = async () => {
  console.log('triggered');
  Geolocation.setRNConfiguration({
    skipPermissionRequests: true,
    locationProvider: 'auto',
  });

  const hasPermission = await checkLocationPermission();
  console.log('hasPermission', hasPermission);
  if (!hasPermission) return null;

  const locationEnabled = await isDeviceLocationEnabled();
  console.log('locationEnabled', locationEnabled);
  if (!locationEnabled) {
    Alert.alert('Location is turned off', 'Please enable location services.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Open Settings', onPress: openDeviceLocationSettings },
    ]);
    return null;
  }

  return new Promise(resolve => {
    let resolved = false;

    const finish = value => {
      if (resolved) {
        return;
      }
      resolved = true;
      resolve(value);
    };

    const onSuccess = (source, pos) => {
      const { latitude, longitude, accuracy } = pos.coords;
      console.log(`${source}_success accuracy:`, accuracy);

      if (source === 'balanced' || accuracy <= 500) {
        finish({ latitude, longitude });
        return;
      }

      console.log('High accuracy too low quality, waiting balanced result...');
    };

    Geolocation.getCurrentPosition(
      pos => onSuccess('high', pos),
      err => {
        console.log('high_accuracy_error', err);
        if (err?.code !== 2 && err?.code !== 3) {
          finish(null);
        }
      },
      getCurrentPositionOptions,
    );

    Geolocation.getCurrentPosition(
      pos => onSuccess('balanced', pos),
      err => {
        console.log('balanced_error', err);
        if (!resolved) {
          finish(null);
        }
      },
      {
        ...getCurrentPositionOptions,
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 60000,
      },
    );
  });
};

export const watchUserLocation = (success, error) => {
  Geolocation.setRNConfiguration({
    skipPermissionRequests: true,
    locationProvider: 'auto',
  });
  return Geolocation.watchPosition(success, error, watchPositionOptions);
};

export const stopWatchingLocation = (watchId: number) => {
  Geolocation.clearWatch(watchId);
};

const GOOGLE_API_KEY = 'AIzaSyAWUTFNE6n7uEuo99oBlQS4QBUXYzYpvG4';

export const reverseGeocode = async (lat, lng) => {
  try {
    const res = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_API_KEY}`,
    );

    const data = await res.json();

    // Check API response status
    if (data.status !== 'OK') {
      console.log('Geocode API error:', data.status);
      return null;
    }

    if (!data.results || data.results.length === 0) {
      return null;
    }

    return data.results[0].formatted_address;
  } catch (error) {
    console.log('reverseGeocode error:', error);
    return null;
  }
};

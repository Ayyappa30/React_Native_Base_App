import { Alert, Linking, Platform } from 'react-native';
import { openSettings } from 'react-native-permissions';
import BackgroundGeolocation, {
  Location,
  Subscription,
  State,
} from 'react-native-background-geolocation';
import {
  checkLocationPermission,
  isDeviceLocationEnabled,
} from './permissions';
import Geolocation from '@react-native-community/geolocation';
import BackgroundService from 'react-native-background-actions';
import axios from 'axios';

const API_URL = 'http://192.168.1.98:3000/location';

export const sendLocationToServer = async ({
  technicianId = 'TECH_123',
}: {
  technicianId?: string;
}) => {
  Geolocation.getCurrentPosition(
    async position => {
      const { latitude, longitude } = position.coords;

      try {
        await axios.post(API_URL, {
          technicianId,
          latitude,
          longitude,
          timestamp: Date.now(),
        });

        console.log('Location sent:', latitude, longitude);
      } catch (error) {
        console.log('API error:', error);
      }
    },
    error => console.log('Geo error:', error),
    { enableHighAccuracy: true },
  );
};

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
  distanceFilter: 0,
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

type RideLocationPayload = {
  latitude: number;
  longitude: number;
  accuracy?: number;
  heading?: number;
  speed?: number;
  timestamp: number;
};

type StartRideTrackingOptions = {
  onLocation: (payload: RideLocationPayload) => void;
  onError?: (error: any) => void;
};

let activeRideWatchId: number | null = null;
let bgGeoSubscriptions: Subscription[] = [];
let activeRideIntervalId: ReturnType<typeof setInterval> | null = null;

type StartBackgroundRideTrackingOptions = {
  technicianId: string;
  onLocation?: (payload: RideLocationPayload) => void;
  onError?: (error: any) => void;
};

export const startRideTracking = async ({
  onLocation,
  onError,
}: StartRideTrackingOptions) => {
  const hasPermission = await checkLocationPermission();
  if (!hasPermission) {
    onError?.({ message: 'Location permission not granted' });
    return null;
  }

  const locationEnabled = await isDeviceLocationEnabled();
  if (!locationEnabled) {
    onError?.({ message: 'Location service is disabled' });
    return null;
  }

  if (activeRideWatchId !== null) {
    Geolocation.clearWatch(activeRideWatchId);
    activeRideWatchId = null;
  }

  activeRideWatchId = watchUserLocation(
    position => {
      onLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        heading: position.coords.heading ?? undefined,
        speed: position.coords.speed ?? undefined,
        timestamp: position.timestamp,
      });
    },
    error => {
      onError?.(error);
    },
  );

  return activeRideWatchId;
};

export const stopRideTracking = () => {
  if (activeRideWatchId !== null) {
    Geolocation.clearWatch(activeRideWatchId);
    activeRideWatchId = null;
  }
};

const sleep = time => new Promise(resolve => setTimeout(resolve, time));

const backgroundTask = async () => {
  while (BackgroundService.isRunning()) {
    await sendLocationToServer({ technicianId: 'TECH_123' });

    await sleep(10000); // 10 seconds
  }
};

const options = {
  taskName: 'LocationTracking',
  taskTitle: 'Location Tracking Active',
  taskDesc: 'Fetching location every 5 seconds',
  taskIcon: {
    name: 'ic_launcher',
    type: 'mipmap',
  },
  color: '#ff0000',
  parameters: {
    delay: 5000,
  },
};

export const startBackgroundRideTracking = async ({
  technicianId,
  onLocation,
  onError,
}: StartBackgroundRideTrackingOptions) => {
  const hasPermission = await checkLocationPermission();
  if (!hasPermission) {
    onError?.({ message: 'Location permission not granted' });
    return false;
  }

  const locationEnabled = await isDeviceLocationEnabled();
  if (!locationEnabled) {
    onError?.({ message: 'Location service is disabled' });
    return false;
  }

  const initialLocation = await fetchLocation();
  if (
    typeof initialLocation?.latitude === 'number' &&
    typeof initialLocation?.longitude === 'number'
  ) {
    const initialPayload: RideLocationPayload = {
      latitude: initialLocation.latitude,
      longitude: initialLocation.longitude,
      timestamp: Date.now(),
    };
    await axios.post(API_URL, {
      technicianId,
      latitude: initialPayload.latitude,
      longitude: initialPayload.longitude,
      timestamp: initialPayload.timestamp,
    });
    onLocation?.(initialPayload);
  }

  if (activeRideWatchId !== null) {
    if (activeRideIntervalId === null) {
      activeRideIntervalId = setInterval(async () => {
        try {
          const periodicLocation = await fetchLocation();
          if (
            typeof periodicLocation?.latitude === 'number' &&
            typeof periodicLocation?.longitude === 'number'
          ) {
            const periodicPayload: RideLocationPayload = {
              latitude: periodicLocation.latitude,
              longitude: periodicLocation.longitude,
              timestamp: Date.now(),
            };
            await axios.post(API_URL, {
              technicianId,
              latitude: periodicPayload.latitude,
              longitude: periodicPayload.longitude,
              timestamp: periodicPayload.timestamp,
            });
            onLocation?.(periodicPayload);
          }
        } catch (error) {
          onError?.(error);
        }
      }, 10000);
    }
    return true;
  }

  activeRideWatchId = Geolocation.watchPosition(
    position => {
      const payload: RideLocationPayload = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        heading: position.coords.heading ?? undefined,
        speed: position.coords.speed ?? undefined,
        timestamp: position.timestamp,
      };

      axios
        .post(API_URL, {
          technicianId,
          latitude: payload.latitude,
          longitude: payload.longitude,
          timestamp: payload.timestamp,
        })
        .catch(error => {
          console.log('location post error', error);
        });
      onLocation?.(payload);
    },
    error => {
      console.log('startBackgroundRideTracking watch error', error);
      onError?.(error);
    },
    watchPositionOptions,
  );

  if (activeRideIntervalId === null) {
    activeRideIntervalId = setInterval(async () => {
      try {
        const periodicLocation = await fetchLocation();
        if (
          typeof periodicLocation?.latitude === 'number' &&
          typeof periodicLocation?.longitude === 'number'
        ) {
          const periodicPayload: RideLocationPayload = {
            latitude: periodicLocation.latitude,
            longitude: periodicLocation.longitude,
            timestamp: Date.now(),
          };
          await axios.post(API_URL, {
            technicianId,
            latitude: periodicPayload.latitude,
            longitude: periodicPayload.longitude,
            timestamp: periodicPayload.timestamp,
          });
          onLocation?.(periodicPayload);
        }
      } catch (error) {
        onError?.(error);
      }
    }, 10000);
  }

  return true;
};

export const stopLocationService = async () => {
  await BackgroundService.stop();
};

export const stopBackgroundRideTracking = async () => {
  if (activeRideWatchId !== null) {
    Geolocation.clearWatch(activeRideWatchId);
    activeRideWatchId = null;
  }
  if (activeRideIntervalId !== null) {
    clearInterval(activeRideIntervalId);
    activeRideIntervalId = null;
  }
  await stopLocationService();
  await BackgroundGeolocation.stop();
  bgGeoSubscriptions.forEach(subscription => subscription.remove());
  bgGeoSubscriptions = [];
};

export const startClosedStateHttpTracking = async ({
  technicianId,
  rideId,
  token,
}: {
  technicianId: string;
  rideId: string;
  token?: string;
}) => {
  const hasPermission = await checkLocationPermission();
  if (!hasPermission) {
    return false;
  }

  const locationEnabled = await isDeviceLocationEnabled();
  if (!locationEnabled) {
    return false;
  }

  const state = await BackgroundGeolocation.ready({
    desiredAccuracy: BackgroundGeolocation.DESIRED_ACCURACY_HIGH,
    distanceFilter: 10,
    stopOnTerminate: false,
    startOnBoot: true,
    foregroundService: true,
    enableHeadless: true,
    locationAuthorizationRequest: 'Always',
    url: API_URL,
    method: 'POST',
    autoSync: true,
    batchSync: false,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    params: {
      technicianId,
      rideId,
    },
  });

  if (!state.enabled) {
    await BackgroundGeolocation.start();
  }

  return true;
};

export const stopClosedStateHttpTracking = async () => {
  await BackgroundGeolocation.stop();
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

import { useEffect, useState } from 'react';
import Geolocation from '@react-native-community/geolocation';

type LatLng = {
  latitude: number;
  longitude: number;
};

const getRandomNearbyLocation = (base: LatLng): LatLng => {
  const radiusInKm = 5;
  const earthRadiusInKm = 6371;
  const distance = Math.sqrt(Math.random()) * radiusInKm;
  const bearing = Math.random() * 2 * Math.PI;
  const lat1 = (base.latitude * Math.PI) / 180;
  const lng1 = (base.longitude * Math.PI) / 180;
  const angularDistance = distance / earthRadiusInKm;

  const lat2 = Math.asin(
    Math.sin(lat1) * Math.cos(angularDistance) +
      Math.cos(lat1) * Math.sin(angularDistance) * Math.cos(bearing),
  );

  const lng2 =
    lng1 +
    Math.atan2(
      Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(lat1),
      Math.cos(angularDistance) - Math.sin(lat1) * Math.sin(lat2),
    );

  return {
    latitude: (lat2 * 180) / Math.PI,
    longitude: (lng2 * 180) / Math.PI,
  };
};

const buildRoutePoints = (
  start: LatLng,
  end: LatLng,
  steps: number = 18,
): LatLng[] => {
  const points: LatLng[] = [];

  for (let i = 0; i <= steps; i += 1) {
    const ratio = i / steps;
    points.push({
      latitude: start.latitude + (end.latitude - start.latitude) * ratio,
      longitude: start.longitude + (end.longitude - start.longitude) * ratio,
    });
  }

  return points;
};

const toRadians = (value: number) => (value * Math.PI) / 180;

const getDistanceInMeters = (from: LatLng, to: LatLng): number => {
  const earthRadius = 6371000;
  const latDiff = toRadians(to.latitude - from.latitude);
  const lngDiff = toRadians(to.longitude - from.longitude);
  const a =
    Math.sin(latDiff / 2) * Math.sin(latDiff / 2) +
    Math.cos(toRadians(from.latitude)) *
      Math.cos(toRadians(to.latitude)) *
      Math.sin(lngDiff / 2) *
      Math.sin(lngDiff / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadius * c;
};

export const useSimpleTracking = () => {
  const [userLocation, setUserLocation] = useState<LatLng | null>(null);
  const [technicianLocation, setTechnicianLocation] = useState<LatLng | null>(
    null,
  );
  const [technicianRouteCoordinates, setTechnicianRouteCoordinates] = useState<
    LatLng[]
  >([]);
  const [technicianRemainingCoordinates, setTechnicianRemainingCoordinates] =
    useState<LatLng[]>([]);
  const [remainingDistanceInMeters, setRemainingDistanceInMeters] = useState(0);

  useEffect(() => {
    // Get user current location
    Geolocation.getCurrentPosition(
      position => {
        const user = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        setUserLocation(user);

        // Fixed technician start point + fixed destination (user) for this trip
        const technicianStart = getRandomNearbyLocation(user);
        const route = buildRoutePoints(technicianStart, user);

        setTechnicianRouteCoordinates(route);
        setTechnicianLocation(route[0] ?? technicianStart);
        setTechnicianRemainingCoordinates(route);
        setRemainingDistanceInMeters(
          getDistanceInMeters(technicianStart, user),
        );
      },
      error => {
        console.log('Location error:', error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      },
    );
  }, []);

  useEffect(() => {
    if (!userLocation || technicianRouteCoordinates.length <= 1) return;

    let currentIndex = 0;

    // Update technician every 10 seconds
    const interval = setInterval(() => {
      currentIndex += 1;

      if (currentIndex >= technicianRouteCoordinates.length) {
        clearInterval(interval);
        return;
      }

      setTechnicianLocation(technicianRouteCoordinates[currentIndex]);
      const remainingRoute = technicianRouteCoordinates.slice(currentIndex);
      setTechnicianRemainingCoordinates(remainingRoute);
      setRemainingDistanceInMeters(
        getDistanceInMeters(
          technicianRouteCoordinates[currentIndex],
          userLocation,
        ),
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [technicianRouteCoordinates, userLocation]);

  return {
    userLocation,
    technicianLocation,
    technicianRouteCoordinates,
    technicianRemainingCoordinates,
    remainingDistanceInMeters,
  };
};

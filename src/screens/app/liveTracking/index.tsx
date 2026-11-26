import React, { useEffect, useRef } from 'react';
import { View } from 'react-native';

import BaseContainer from '../../../components/baseContainer';
import { NavigationHeader } from '../../../components/header';
import TrackingControls from '../../../components/liveTracking/TrackingControls';
import TrackingMap from '../../../components/liveTracking/TrackingMap';
import TrackingStats from '../../../components/liveTracking/TrackingStats';
import { useSimpleTracking } from '../../../utility/hooks/useLiveTracking';
import { styles } from './styles';

const LiveTrackingScreen: React.FC<any> = ({ navigation }) => {
  const mapRef = useRef<any>(null);
  const {
    userLocation,
    technicianLocation,
    technicianRemainingCoordinates,
  } = useSimpleTracking();
  const hasCenteredInitiallyRef = useRef(false);

  const recenterMap = () => {
    if (!mapRef.current) {
      return;
    }

    const focusPoint = userLocation || technicianLocation;

    if (!focusPoint) {
      return;
    }

    mapRef.current.animateCamera({
      center: {
        latitude: focusPoint.latitude,
        longitude: focusPoint.longitude,
      },
      zoom: 17,
    });
  };

  useEffect(() => {
    if (!mapRef.current || !userLocation || hasCenteredInitiallyRef.current) {
      return;
    }

    hasCenteredInitiallyRef.current = true;

    mapRef.current.animateCamera({
      center: {
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
      },
      zoom: 17,
    });
  }, [userLocation]);

  useEffect(() => {
    if (!mapRef.current || !userLocation || !technicianLocation) {
      return;
    }

    mapRef.current.fitToCoordinates([userLocation, technicianLocation], {
      animated: true,
      edgePadding: {
        top: 80,
        right: 80,
        bottom: 80,
        left: 80,
      },
    });
  }, [technicianLocation, userLocation]);

  // useEffect(() => {
  //   startTracking();

  //   return () => {
  //     stopTracking();
  //   };
  // }, []);
  console.log('testing');
  return (
    <BaseContainer
      headerChild={
        <NavigationHeader navigation={navigation} title="Live Tracking" />
      }
      headerChildStyle={{ flex: 0.1 }}
      bodyChildrenStyle={{ flex: 0.9 }}
      bodyChildren={
        <View style={styles.container}>
          <View style={styles.mapCard}>
            <TrackingMap
              // distanceInMeters={distanceInMeters}
              technicianLocation={technicianLocation}
              technicianRemainingCoordinates={technicianRemainingCoordinates}
              mapRef={mapRef}
              // technicianRouteCoordinates={technicianRouteCoordinates}
              userLocation={userLocation}
              style={styles.map}
            />
          </View>

          {/* <TrackingStats
            distanceInMeters={distanceInMeters}
            isTracking={isTracking}
            technicianLocation={technicianLocation}
            pointsCount={userLocation && technicianLocation ? 2 : 1}
            userLocation={userLocation}
          /> */}

          {/* <TrackingControls
            isTracking={isTracking}
            onClear={clearTracking}
            onRecenter={recenterMap}
            onStart={startTracking}
            onStop={stopTracking}
          /> */}
        </View>
      }
    />
  );
};

export default LiveTrackingScreen;

import React from 'react';
import { Platform, StyleProp, View, Text, ViewStyle } from 'react-native';

type LatLng = {
  latitude: number;
  longitude: number;
};

interface TrackingMapProps {
  userLocation: LatLng | null;
  technicianLocation: LatLng | null;
  technicianRemainingCoordinates?: LatLng[];
  mapRef: React.RefObject<any>;
  style?: StyleProp<ViewStyle>;
}

const TrackingMap: React.FC<TrackingMapProps> = ({
  userLocation,
  technicianLocation,
  technicianRemainingCoordinates = [],
  mapRef,
  style,
}) => {
  let MapViewModule: any = null;
  console.log('technicianRemainingCoordinates', technicianRemainingCoordinates);

  try {
    MapViewModule = require('react-native-maps');
  } catch {
    MapViewModule = null;
  }

  if (!MapViewModule?.default) {
    return (
      <View style={[style, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text>Map not available</Text>
      </View>
    );
  }

  if (!userLocation) {
    return (
      <View style={[style, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text>Fetching location...</Text>
      </View>
    );
  }

  const MapView = MapViewModule.default;
  const Marker = MapViewModule.Marker;
  const Polyline = MapViewModule.Polyline;
  const PROVIDER_GOOGLE = MapViewModule.PROVIDER_GOOGLE;

  const provider =
    Platform.OS === 'android' && PROVIDER_GOOGLE ? PROVIDER_GOOGLE : undefined;

  return (
    <MapView
      ref={mapRef}
      provider={provider}
      style={style}
      initialRegion={{
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    >
      {/* User */}
      <Marker coordinate={userLocation} title="You" pinColor="blue" />

      {/*  Technician */}
      {technicianLocation && (
        <Marker coordinate={technicianLocation} title="Technician">
          <View>
            <Text style={{ fontSize: 28 }}>🚗</Text>
          </View>
        </Marker>
      )}

      {/*  Polyline */}
      {technicianRemainingCoordinates.length > 1 && (
        <Polyline
          coordinates={technicianRemainingCoordinates}
          strokeWidth={4}
          strokeColor="blue"
        />
      )}
    </MapView>
  );
};

export default TrackingMap;

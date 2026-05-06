import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';

import DashboardScreen from '../../screens/app/dashboard';
import LiveTrackingScreen from '../../screens/app/liveTracking';
import ProfileScreen from '../../screens/app/profile';
import Onboarding from '../../screens/auth/common/onboarding';
import Home from '../../screens/home';

const Tab = createBottomTabNavigator();

const bottomTab: React.FC = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen
        name="dashboard"
        component={Home}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="live_tracking"
        component={LiveTrackingScreen}
        options={{ title: 'Tracking' }}
      />
      <Tab.Screen
        name="profile"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

export default bottomTab;

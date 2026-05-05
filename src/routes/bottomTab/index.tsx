import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React from 'react';

import FarmerAccount from '../../screens/app/farmerAccount';
import FarmerDashboard from '../../screens/app/farmerDashboard';

const Tab = createBottomTabNavigator();

const FarmerBottomTab: React.FC = () => {
  return (
    <Tab.Navigator screenOptions={{headerShown: false}}>
      <Tab.Screen
        name="farmer_home"
        component={FarmerDashboard}
        options={{title: 'Home'}}
      />
      <Tab.Screen
        name="farmer_account"
        component={FarmerAccount}
        options={{title: 'Account'}}
      />
    </Tab.Navigator>
  );
};

export default FarmerBottomTab;

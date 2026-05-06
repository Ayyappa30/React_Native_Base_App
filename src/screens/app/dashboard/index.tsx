import React from 'react';
import {Text, View} from 'react-native';

import {useAppSelector} from '../../../redux/hooks';

const FarmerDashboard: React.FC = () => {
  const {userDetails} = useAppSelector(state => state.common);

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}>
      <Text style={{fontSize: 24, fontWeight: '700', marginBottom: 12}}>
        Welcome
      </Text>
      <Text style={{fontSize: 16, textAlign: 'center'}}>
        {userDetails?.name || 'You are signed in successfully.'}
      </Text>
    </View>
  );
};

export default FarmerDashboard;

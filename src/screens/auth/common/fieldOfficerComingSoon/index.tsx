import React from 'react';
import {Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import Button from '../../../../components/button';
import {NavigationProp} from '../../../../routes';

const FieldOfficerComingSoon: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        padding: 24,
      }}>
      <Text style={{fontSize: 24, fontWeight: '700', marginBottom: 12}}>
        Field Officer Login
      </Text>
      <Text style={{fontSize: 16, marginBottom: 24}}>
        This flow is not wired yet in the current project. Farmer auth is ready.
      </Text>
      <Button
        label="Back to Role Selection"
        onPress={() => navigation.navigate('role_selection')}
      />
    </View>
  );
};

export default FieldOfficerComingSoon;

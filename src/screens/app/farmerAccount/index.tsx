import React from 'react';
import {Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import Button from '../../../components/button';
import {useAppDispatch, useAppSelector} from '../../../redux/hooks';
import {logoutRequest} from '../../../redux/slices/authSlice';
import {NavigationProp} from '../../../routes';

const FarmerAccount: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();
  const {userDetails, authIsLoading} = useAppSelector(state => state.auth);

  const handleLogout = async () => {
    await dispatch(logoutRequest());
    navigation.reset({
      index: 0,
      routes: [{name: 'role_selection'}],
    });
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        padding: 24,
      }}>
      <Text style={{fontSize: 22, fontWeight: '700', marginBottom: 8}}>
        Account
      </Text>
      <Text style={{fontSize: 16, marginBottom: 32}}>
        {userDetails?.email || userDetails?.mobile || 'Session active'}
      </Text>
      <Button
        label="Log Out"
        onPress={handleLogout}
        loader={authIsLoading}
      />
    </View>
  );
};

export default FarmerAccount;

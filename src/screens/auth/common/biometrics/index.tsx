import React, {useCallback} from 'react';
import {Alert, Platform, Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import BioMetrics from '../../../../assets/svg/login/bioMetrics.svg';
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';
import BaseContainer from '../../../../components/baseContainer';

import {useNavigation, useRoute} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import ReactNativeBiometrics from 'react-native-biometrics';
import {verticalScale} from 'react-native-size-matters';
import {useDispatch} from 'react-redux';
import Button from '../../../../components/button';
import {updateInitialRouteName} from '../../../../redux/slices/authSlice';
import {updateAppLockStatus} from '../../../../redux/slices/commonSlice';
import {BiometricsScreenRouteProp, NavigationProp} from '../../../../routes';
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

const rnBiometrics = new ReactNativeBiometrics({
  allowDeviceCredentials: true,
});
type Props = {};

const Biometrics: React.FC = () => {
  const {t} = useTranslation();

  const dispatch = useDispatch();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<BiometricsScreenRouteProp>();

  const screenType = route?.params?.screenType;
  const onPressSkip = () => {
    if (screenType === 'farmer') {
      dispatch(updateInitialRouteName('farmerBottomTab_farmer'));
      navigation.reset({
        index: 0,
        routes: [{name: 'farmerBottomTab_farmer'}],
      });
    } else {
      dispatch(updateInitialRouteName('home'));
      navigation.reset({
        index: 0,
        routes: [{name: 'home'}],
      });
    }
  };
  const onPressEnableTouchId = useCallback(async () => {
    try {
      const {available} = await rnBiometrics.isSensorAvailable();
      if (!available) {
        console.warn('Biometrics not available');
        return false;
      }

      const result = await rnBiometrics.simplePrompt({
        promptMessage: 'Please enter passcode',
        fallbackPromptMessage: 'Enter Passcode',
        cancelButtonText: 'Close',
      });
      if (result.success) {
        dispatch(updateAppLockStatus(true));
        if (screenType === 'farmer') {
          dispatch(updateInitialRouteName('farmerBottomTab_farmer'));
          navigation.reset({
            index: 0,
            routes: [{name: 'farmerBottomTab_farmer'}],
          });
        } else {
          dispatch(updateInitialRouteName('home'));
          navigation.reset({
            index: 0,
            routes: [{name: 'home'}],
          });
        }
        return result.success;

        // User successfully authenticated
      } else {
        Alert.alert('Failed to enable biometric login');
        return false;
        // User failed to authenticate
      }
    } catch (error) {
      console.error('Authentication error: ', error);
      Alert.alert('Failed to enable biometric login');

      return false;
    }
  }, [screenType]);

  return (
    <BaseContainer
      headerChild={
        <View style={styles.appLogoContainer}>
          <AppLogo1 />
        </View>
      }
      headerChildStyle={{flex: 0.25}}
      bodyChildrenStyle={{flex: 0.65}}
      bodyChildren={
        <KeyboardAwareScrollView
          style={styles.bodyContainer}
          contentContainerStyle={styles.bodyContentContainer}
          extraScrollHeight={0}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid={true}>
          <Text
            style={[
              styles.heading,
              FONTS.txtStyleFuturaSemiBold(22, COLORS.black_1),
            ]}>
            {t('allow_app_to_use_device_lock')}
          </Text>
          <Text
            style={[
              styles.subHeading,
              FONTS.txtStyleFuturaRegular(16, COLORS.gray_1),
            ]}>
            {t('use_touch_id_for_faster_and_easier')}
          </Text>
          <View
            style={{
              alignSelf: 'center',
              marginVertical: verticalScale(50),
            }}>
            <BioMetrics />
          </View>
          <Button
            label={
              Platform.OS === 'android' ? t('enableTouchId') : 'Enable Face ID'
            }
            onPress={() => {
              onPressEnableTouchId();
            }}
          />
          <TouchableOpacity
            onPress={() => {
              onPressSkip();
            }}
            hitSlop={15}
            style={{alignSelf: 'center', marginTop: 35}}>
            <Text
              style={[
                {textDecorationLine: 'underline'},
                FONTS.txtStyleFuturaSemiBold(16, COLORS.primary),
              ]}>
              {t('skip')}
            </Text>
          </TouchableOpacity>
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default Biometrics;

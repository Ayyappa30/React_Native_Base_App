import React, {useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

// svg icons
import Email from '../../../../assets/svg/login/email.svg';
import Group from '../../../../assets/svg/login/group.svg';
import Lock from '../../../../assets/svg/login/lock.svg';
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';
import Fb from '../../../../assets/svg/signup/fb.svg';
import Phone from '../../../../assets/svg/signup/phone.svg';

// utility
import {
  validateEmailOrPhoneNumber,
  validatePassword,
} from '../../../../utility/inputValidations';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../routes';

// locales
import {useTranslation} from 'react-i18next';

// custom components
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';
import InputField from '../../../../components/inputField';
import IntimationText from '../../../../components/intimationText';
import {useAppDispatch, useAppSelector} from '../../../../redux/hooks';
import {
  loginRequest,
  updateInitialRouteName,
} from '../../../../redux/slices/authSlice';
import {checkBiometricAvailability} from '../../../../utility/biometrics';

const Login: React.FC = () => {
  const {t} = useTranslation();

  const navigation = useNavigation<NavigationProp>();
  const {deeplink, authIsLoading} = useAppSelector(state => state.auth);

  const dispatch = useAppDispatch();

  // states
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [emailOrPhoneError, setemailOrPhoneError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const {isAppLockEnabled} = useAppSelector(state => state.common);

  const handleLogin = async () => {
    const emailOrPhoneNumberValidation = validateEmailOrPhoneNumber(
      emailOrPhone,
      t,
    );
    const passwordValidation = validatePassword(password, t);

    setemailOrPhoneError(emailOrPhoneNumberValidation);
    setPasswordError(passwordValidation);
    const ifNotDeepLink = (availableBiometry: any) => {
      if (availableBiometry && !isAppLockEnabled) {
        navigation?.navigate('biometrics', {screenType: 'farmer'});
      } else {
        dispatch(updateInitialRouteName('farmerBottomTab_farmer'));
        navigation.reset({
          index: 0,
          routes: [{name: 'farmerBottomTab_farmer'}],
        });
      }
    };
    if (!emailOrPhoneNumberValidation && !passwordValidation) {
      dispatch(
        loginRequest({
          data: {
            username: emailOrPhone,
            password: password,
            role: 'farmer',
          },
          async callBack(response: any) {
            const availableBiometry = await checkBiometricAvailability();
            if (deeplink) {
              dispatch(updateInitialRouteName('farmerBottomTab_farmer'));
              navigation.reset({
                index: 0,
                routes: [{name: 'farmerBottomTab_farmer'}],
              });
            } else {
              ifNotDeepLink(availableBiometry);
            }
          },
          async errCallBack(response: any) {
            if (response === 'Invalid Password.') {
              setPasswordError(response);
            } else {
              setemailOrPhoneError(response);
            }
          },
        }),
      );
    }
  };

  // const getParticipantsDetails = () => {
  //   dispatch(
  //     getParticipantsDetails_Farmer({
  //       data: {},
  //       async callBack(response: any) {

  //       },
  //       async errCallBack(response: any) {
  //         alert(response)
  //       },
  //     }),
  //   );
  // };

  // dynamically Choose Icon
  const getLeftIcon = () => {
    if (emailOrPhone.includes('@')) {
      return <Email />;
    } else if (/^\+?\d{8,15}$/.test(emailOrPhone)) {
      return <Phone />;
    }
    return <Email />;
  };

  return (
    <BaseContainer
      headerChild={
        <View style={styles.appLogoContainer}>
          <AppLogo1 />
        </View>
      }
      headerChildStyle={{flex: 0.12}}
      bodyChildrenStyle={{flex: 0.81}}
      bodyChildren={
        <KeyboardAwareScrollView
          style={styles.bodyContainer}
          contentContainerStyle={styles.bodyContentContainer}
          extraScrollHeight={0}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid={true}>
          <Text numberOfLines={1} style={styles.welcomeText}>
            Welcome to ASB
          </Text>
          <Text style={[styles.subHeading]}>
            Please fill out the below details to login your account.
          </Text>

          <InputField
            maxLength={50}
            label="Email / Mobile Number"
            placeholder="Email / Mobile Number"
            placeholderTextColor={COLORS.gray_1}
            isRequired={true}
            inputBoxStyle={
              emailOrPhoneError ? {borderColor: COLORS.primary} : {}
            }
            value={emailOrPhone?.toLowerCase()}
            keyboardType="email-address"
            autoCapitalize="none"
            onChange={value => {
              const cleanedValue = value.replace(/\s/g, '');
              setEmailOrPhone(cleanedValue);
              setemailOrPhoneError(validateEmailOrPhoneNumber(cleanedValue, t));
            }}
            labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1)]}
            leftIcon={emailOrPhone ? getLeftIcon() : <Group />}
          />
          <IntimationText message={emailOrPhoneError} type={'error'} />

          <View style={styles.spacer_1} />

          <InputField
            maxLength={30}
            label="Password"
            isRequired={true}
            secureTextEntry={true}
            inputBoxStyle={passwordError ? {borderColor: COLORS.primary} : {}}
            placeholder={'Password'}
            placeholderTextColor={COLORS.gray_1}
            value={password}
            onChange={value => {
              setPassword(value);
              setPasswordError(validatePassword(value, t));
            }}
            labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1)]}
            leftIcon={<Lock />}
          />
          <IntimationText message={passwordError} type={'error'} />
          <TouchableOpacity
            onPress={() => {
              navigation?.navigate('forgotPassword_farmer');
            }}
            style={{alignSelf: 'flex-start'}}>
            <Text
              style={{
                marginTop: 15,
                marginBottom: 10,
                ...FONTS.txtStyleFuturaSemiBold(14, COLORS.primary),
              }}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <Button
            buttonStyle={styles.btnStyle}
            label={authIsLoading ? 'Logging in...' : 'Login'}
            onPress={handleLogin}
            loader={authIsLoading}
          />
          <View style={styles.footerDivider}>
            <View style={styles.footerDividerHr} />
            <View>
              <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_1)]}>
                Or
              </Text>
            </View>
            <View style={styles.footerDividerHr} />
          </View>

          {/* <TouchableOpacity style={styles.fbBtn}>
            <Fb />
            <Text style={[FONTS.txtStyleFuturaSemiBold(16, COLORS.white)]}>
              Continue With Facebook
            </Text>
          </TouchableOpacity> */}

          <TouchableOpacity
            onPress={() => {
              navigation?.navigate('signup_farmer');
            }}
            style={styles.loginText}>
            <Text style={{...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1)}}>
              Don’t have an account?{' '}
              <Text style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.primary)]}>
                Sign Up
              </Text>
            </Text>
          </TouchableOpacity>
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default Login;

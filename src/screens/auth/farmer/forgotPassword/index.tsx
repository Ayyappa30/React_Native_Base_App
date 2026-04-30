import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Keyboard, Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

// redux
import {useAppDispatch} from '../../../../redux/hooks';
import {forgotPasswordRequest} from '../../../../redux/slices/authSlice';

// svg icons
import LeftChevron from '../../../../assets/svg/common/leftChevron.svg';
import Email from '../../../../assets/svg/login/email.svg';
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';
import Phone from '../../../../assets/svg/signup/phone.svg';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../routes';

// custom components
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';
import InputField from '../../../../components/inputField';
import IntimationText from '../../../../components/intimationText';
import {showToast} from '../../../../components/toastMessage';

const ForgotPassword: React.FC = () => {
  const {t} = useTranslation();

  const navigation = useNavigation<NavigationProp>();

  const dispatch = useAppDispatch();

  // states
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [emailOrPhoneError, setEmailOrPhoneError] = useState('');

  // Keyboard visibility state
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setIsKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setIsKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  const localValidateEmailOrPhoneNumber = (
    input: string,
    t: (key: string) => string,
  ) => {
    if (!input) return 'Email/Mobile Number is required';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?\d{11}$/; // Allows optional "+" at the start, followed by 8-15 digits

    if (emailRegex.test(input) || phoneRegex.test(input)) {
      return ''; // Valid input
    }

    return 'Invalid Email/Mobile Number';
  };

  const forgotPassword = () => {
    const emailOrPhoneValidation = localValidateEmailOrPhoneNumber(
      emailOrPhone,
      t,
    );
    setEmailOrPhoneError(emailOrPhoneValidation);
    if (!emailOrPhoneValidation) {
      dispatch(
        forgotPasswordRequest({
          data: {
            type: /^\+?\d{8,11}$/.test(emailOrPhone) ? 'mobile' : 'email',
            value: emailOrPhone,
          },
          async callBack(response: any) {
            console.log('response forgotPassword', response);

            showToast('success', response?.message, '');
            navigation?.navigate('fpCodeVerification_farmer', {
              data: {emailOrPhone: emailOrPhone},
            });
          },
          async errCallBack(response: any) {
            if (/^\+?\d{8,11}$/.test(emailOrPhone)) {
              setEmailOrPhoneError('Invalid mobile');
            } else {
              setEmailOrPhoneError(response);
            }
          },
        }),
      );
    }
  };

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
        <View style={styles.headerContainer}>
          <TouchableOpacity
            style={styles.backButton}
            hitSlop={15}
            activeOpacity={0.5}
            onPress={() => {
              navigation?.goBack();
            }}>
            <LeftChevron />
          </TouchableOpacity>
          <View style={styles.appLogoContainer}>
            <AppLogo1 />
          </View>
        </View>
      }
      headerChildStyle={{flex: isKeyboardVisible ? 0.3 : 0.5}}
      bodyChildrenStyle={{flex: isKeyboardVisible ? 0.7 : 0.5}}
      bodyChildren={
        <KeyboardAwareScrollView
          style={styles.bodyContainer}
          contentContainerStyle={styles.bodyContentContainer}
          extraScrollHeight={0}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid={true}>
          <Text
            numberOfLines={1}
            style={[
              styles.welcomeText,
              FONTS.txtStyleFuturaSemiBold(24, COLORS.black_1),
            ]}>
            {t('forgot_your_password')}
          </Text>
          <Text
            style={[
              styles.subHeading,
              FONTS.txtStyleFuturaRegular(15, COLORS.gray_1),
            ]}>
            Enter your email/mobile number and we will send you a code to reset
            your password.
          </Text>

          <InputField
            label="Email/Mobile Number"
            placeholder="Email/Mobile Number"
            inputBoxStyle={
              emailOrPhoneError ? {borderColor: COLORS.primary} : {}
            }
            placeholderTextColor={COLORS.gray_1}
            value={emailOrPhone}
            onChange={value => {
              setEmailOrPhone(value?.toLowerCase());
              setEmailOrPhoneError(localValidateEmailOrPhoneNumber(value, t));
            }}
            labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1)]}
            leftIcon={getLeftIcon()}
          />
          <IntimationText message={emailOrPhoneError} type={'error'} />

          <Button
            buttonStyle={styles.button}
            label={t('send_code')}
            onPress={forgotPassword}
          />
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default ForgotPassword;

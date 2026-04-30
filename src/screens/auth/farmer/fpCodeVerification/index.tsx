import React, {useCallback, useEffect, useState} from 'react';
import {Keyboard, Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

// svg icons
import LeftChevron from '../../../../assets/svg/common/leftChevron.svg';
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';

// routes
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  FpCodeVerificationFarmerRouteProp,
  NavigationProp,
} from '../../../../routes';

// custom components
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';
import OtpInput from '../../../../components/otpInput';
import {showToast} from '../../../../components/toastMessage';
import {useAppDispatch} from '../../../../redux/hooks';
import {
  resendOtpRequest,
  verifyOtpRequest,
} from '../../../../redux/slices/authSlice';
import {maskSensitiveInfo} from '../../../../utility/inputValidations';

const FPCodeVerification: React.FC = () => {
  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<FpCodeVerificationFarmerRouteProp>();
  const {emailOrPhone} = route?.params?.data ?? {};

  // states
  const [resend, setResend] = useState(true);
  const [resendTime, setResendTime] = useState(60);
  const [otp, setOtp] = useState(''); // To store each OTP digit
  const [isValid, setIsValid] = useState(true);
  const [errMessage, setErrMessage] = useState('');
  const [resetOtpTrigger, setResetOtpTrigger] = useState(0);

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

  useEffect(() => {
    if (resendTime > 0) {
      const timer = setInterval(() => {
        setResendTime(pre => pre - 1);
      }, 1000);

      return () => clearInterval(timer);
    } else {
      setResend(false);
    }
  }, [resendTime]);

  const verifyCode = useCallback(() => {
    if (otp.length !== 4) {
      setErrMessage('Otp is Required');
      setIsValid(false);
      return;
    }
    setIsValid(true);
    dispatch(
      verifyOtpRequest({
        data: [
          {
            type: /^\+?\d{8,15}$/.test(emailOrPhone) ? 'mobile' : 'email',
            value: emailOrPhone,
            code: parseInt(otp),
            isFirstTimeVerification: false,
            isUpdateVerification: true,
          },
        ],
        async callBack(response: any) {
          showToast('success', 'OTP has been verified!', '');
          navigation?.replace('resetPassword_farmer');
        },
        async errCallBack(response: any) {
          setIsValid(false);
          setErrMessage('Incorrect code. Please try again.');
        },
      }),
    );
  }, [otp]);

  const resendOtp = useCallback(() => {
    setResetOtpTrigger(prev => prev + 1);

    dispatch(
      resendOtpRequest({
        data: {
          type: /^\+?\d{8,15}$/.test(emailOrPhone) ? 'mobile' : 'email',
          value: emailOrPhone,
        },
        async callBack(response: any) {
          setOtp('');
          showToast('success', 'OTP sent!', '');
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );

    setResend(true);
    setResendTime(60);
  }, []);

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
          <Text numberOfLines={1} style={[styles.welcomeText]}>
            Code Verification
          </Text>
          <Text style={[styles.subHeading]}>
            Please enter the 4-digit code sent to your{' '}
            <Text style={[FONTS.txtStyleFuturaSemiBold(15, COLORS.primary)]}>
              {/^\+?\d{8,15}$/.test(emailOrPhone) ? 'Phone' : 'Email'}{' '}
            </Text>
            at {maskSensitiveInfo(emailOrPhone)}
          </Text>
          <OtpInput
            resetTrigger={resetOtpTrigger}
            otpValue={setOtp}
            error={isValid}
            errMessage={errMessage}
            setErrMessage={setErrMessage}
          />
          <TouchableOpacity disabled={resend} onPress={resendOtp}>
            <Text
              style={[
                styles.resendTitle,
                {color: resend ? COLORS.gray_35 : COLORS.primary},
              ]}>
              Resend Code{' '}
              {resend && (
                <Text style={[styles.resendTimer]}>{`in ${resendTime}s`}</Text>
              )}
            </Text>
          </TouchableOpacity>
          <Button
            buttonStyle={styles.button}
            label="Verify Code"
            onPress={verifyCode}
          />
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default FPCodeVerification;

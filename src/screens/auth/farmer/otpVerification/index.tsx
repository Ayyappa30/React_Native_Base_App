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
  NavigationProp,
  OtpVerificationFarmerRouteProp,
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
import {maskMobileNumber} from '../../../../utility/inputValidations';

const OtpVerification: React.FC = () => {
  const dispatch = useAppDispatch();

  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<OtpVerificationFarmerRouteProp>();
  const {mobileNumber} = route?.params?.data ?? {};

  // states
  const [emailCode] = useState('');
  const [mobileCode, setMobileCode] = useState('');
  const [isMobileValid, setIsMobileValid] = useState(true);
  const [resend, setResend] = useState(true);
  const [resendTime, setResendTime] = useState(60);
  const [errMessage, setErrMessage] = useState('');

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
    if (mobileCode.length < 4) {
      setErrMessage('Otp is Required');

      setIsMobileValid(false);
      return;
    }
    setIsMobileValid(true);

    let bodyData = [
      {
        type: 'mobile',
        value: mobileNumber,
        code: parseInt(mobileCode),
        isFirstTimeVerification: true,
        isUpdateVerification: false,
      },
    ];

    dispatch(
      verifyOtpRequest({
        data: bodyData,
        async callBack(response: any) {
          showToast('success', 'OTP has been verified!', '');
          navigation.reset({
            index: 0,
            routes: [{name: 'createPassword_farmer'}],
          });
        },
        async errCallBack(response: any) {
          setIsMobileValid(false);
          setErrMessage('Incorrect code. Please try again.');
          showToast('error', response, '');
        },
      }),
    );
  }, [mobileCode, emailCode]);

  const resendOtp = useCallback(() => {
    dispatch(
      resendOtpRequest({
        data: {
          type: 'mobile',
          value: mobileNumber,
        },
        async callBack(response: any) {
          setMobileCode('');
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
      bodyChildrenStyle={{flex: isKeyboardVisible ? 0.7 : 0.6}}
      bodyChildren={
        <KeyboardAwareScrollView
          style={styles.bodyContainer}
          contentContainerStyle={styles.bodyContentContainer}
          extraScrollHeight={0}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid={true}>
          <Text numberOfLines={1} style={[styles.welcomeText]}>
            Mobile Verification
          </Text>
          <Text style={[styles.subHeading]}>
            Please enter the 4-digit code sent to your{' '}
            <Text style={[FONTS.txtStyleFuturaSemiBold(15, COLORS.primary)]}>
              mobile number
            </Text>{' '}
            at {maskMobileNumber(mobileNumber)}
          </Text>
          <OtpInput
            otpValue={setMobileCode}
            error={isMobileValid}
            errMessage={errMessage}
            setErrMessage={setErrMessage}
            clearOtp={mobileCode}
          />

          <Button
            buttonStyle={styles.button}
            label="Verify"
            onPress={verifyCode}
          />
          <TouchableOpacity
            disabled={resend}
            onPress={() => {
              setMobileCode(''); // Clear the entered OTP
              resendOtp(); // Call the resendOtp function
            }}>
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
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default OtpVerification;

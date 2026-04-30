import {useNavigation} from '@react-navigation/native';
import {useFormik} from 'formik';
import React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {moderateScale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

// svg icons
import Email from '../../../../assets/svg/login/email.svg';
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';
import Fb from '../../../../assets/svg/signup/fb.svg';
import Phone from '../../../../assets/svg/signup/phone.svg';
import User from '../../../../assets/svg/signup/user.svg';

// utility

// routes
import {NavigationProp} from '../../../../routes';

// locales
import {useTranslation} from 'react-i18next';

// custom components
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';
import InputField from '../../../../components/inputField';
import {showToast} from '../../../../components/toastMessage';
import {getFarmerSignUpValidationSchema} from '../../../../validationSchemas/farmer/farmerSignup';

// redux
import {useAppDispatch} from '../../../../redux/hooks';
import {
  farmerSignupRequest,
  resetTokenAndUserState,
} from '../../../../redux/slices/authSlice';

type FormValues = {
  name: string;
  email: string;
  mobile: string;
};
const Signup: React.FC = () => {
  const {t} = useTranslation();

  const navigation = useNavigation<NavigationProp>();

  const dispatch = useAppDispatch();

  // states
  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      mobile: '',
    },
    validationSchema: getFarmerSignUpValidationSchema(t),
    onSubmit: values => {
      handleSignup(values);
    },
  });
  const handleSignup = (values: FormValues) => {
    dispatch(
      farmerSignupRequest({
        data: {
          ...values,
          email: formik?.values?.email || null,
          roles: 'farmer',
          pillar: 'diffusion',
          // icNumber: parseInt(icNumber),
        },
        async callBack(response: any) {
          if (
            response?.message ===
            "You haven't set your password yet. Please create a password to continue."
          ) {
            showToast(
              'success',
              response?.message,
              '',
            );
            dispatch(resetTokenAndUserState(response));
            navigation.reset({
              index: 0,
              routes: [{name: 'createPassword_farmer'}],
            });
          } else {
            navigation?.navigate('otpVerification_farmer', {
              data: {email: values?.email, mobileNumber: values?.mobile},
            });
          }
        },
        async errCallBack(response: any) {
          if (response == 'Mobile number is not yet verified.') {
            showToast(
              'success',
              'User already exist. Please verify the otp',
              '',
            );
            navigation?.navigate('otpVerification_farmer', {
              data: {email: values?.email, mobileNumber: values?.mobile},
            });
          } else {
            showToast('error', response, '');
          }
        },
      }),
    );
  };
  const onFocus = (fieldName: string) => {
    formik.setFieldTouched(fieldName, true);
  };
  const handleBlur = (fieldName: string) => {
    formik.handleBlur(fieldName);
  };
  const onChangeText = (value: string, fieldName: string) => {
    formik.setFieldValue(fieldName, value);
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
          <Text
            numberOfLines={1}
            style={[
              {marginTop: moderateScale(25)},
              FONTS.txtStyleFuturaSemiBold(24, COLORS.black_1),
            ]}>
            Welcome to ASB
          </Text>
          <Text
            style={[
              styles.subHeading,
              FONTS.txtStyleFuturaRegular(15, COLORS.gray_1),
            ]}>
            {`Please fill out the below details to create your\naccount`}
          </Text>

          <InputField
            maxLength={50}
            label="Name"
            isRequired={true}
            placeholder={'Name'}
            placeholderTextColor={COLORS.gray_1}
            value={formik?.values?.name}
            onFocus={() => {
              onFocus('name');
            }}
            onBlur={() => {
              handleBlur('name');
            }}
            onChange={value => {
              onChangeText(value, 'name');
            }}
            leftIcon={<User />}
            error={
              formik?.touched?.name && formik?.errors?.name
                ? formik?.errors?.name
                : ''
            }
          />

          <InputField
            maxLength={50}
            label="Email"
            placeholder="Email"
            keyboardType="email-address"
            placeholderTextColor={COLORS.gray_1}
            value={formik?.values?.email?.toLowerCase()}
            autoCapitalize="none"
            onFocus={() => {
              onFocus('email');
            }}
            onBlur={() => {
              handleBlur('email');
            }}
            onChange={value => {
              onChangeText(value, 'email');
            }}
            leftIcon={<Email />}
            error={
              formik?.touched?.email && formik?.errors?.email
                ? formik?.errors?.email
                : ''
            }
          />
          <View style={styles.spacer_1} />

          <InputField
            maxLength={11}
            label="Mobile Number"
            isRequired={true}
            keyboardType="number-pad"
            placeholder={'Mobile Number'}
            placeholderTextColor={COLORS.gray_1}
            value={formik?.values?.mobile}
            onFocus={() => {
              onFocus('mobile');
            }}
            onBlur={() => {
              handleBlur('mobile');
            }}
            onChange={value => {
              onChangeText(value, 'mobile');
            }}
            error={
              formik?.touched?.mobile && formik?.errors?.mobile
                ? formik?.errors?.mobile
                : ''
            }
            leftIcon={<Phone />}
          />
          {/* <IntimationText message={'mobileNumberError'} type={'error'} /> */}

          {/* <InputField
            label="IC Number"
            isRequired={true}
            inputBoxStyle={icNumberError ? {borderColor: COLORS.primary} : {}}
            placeholder={'Ic Number'}
            placeholderTextColor={COLORS.gray_1}
            value={icNumber}
            onChange={value => {
              setIcNumber(value);
              setIcNumberError(validateEmptyField(value, t));
            }}
            leftIcon={<ICNUMBER />}
          />
          <IntimationText message={icNumberError} type={'error'} /> */}

          <Button
            buttonStyle={{marginTop: moderateScale(40)}}
            label={'Verify'}
            onPress={() => {
              formik.handleSubmit();
            }}
          />
          <View style={styles.footerDivider}>
            <View style={styles.footerDividerHr} />
            <View>
              <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_1)]}>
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
              navigation?.navigate('login_farmer');
            }}
            style={styles.loginText}>
            <Text style={{...FONTS.txtStyleFuturaSemiBold(18, COLORS.gray_1)}}>
              Already have an account?{' '}
              <Text style={[FONTS.txtStyleFuturaSemiBold(18, COLORS.primary)]}>
                Login
              </Text>
            </Text>
          </TouchableOpacity>
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default Signup;

import React, {useEffect, useState} from 'react';
import {Keyboard, Text, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

// svg icons
import Lock from '../../../../assets/svg/login/lock.svg';
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';

// utility

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../routes';

// custom components
import {useFormik} from 'formik';
import {useTranslation} from 'react-i18next';
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';
import InputField from '../../../../components/inputField';
import IntimationText from '../../../../components/intimationText';
import {showToast} from '../../../../components/toastMessage';
import {useAppDispatch, useAppSelector} from '../../../../redux/hooks';
import {
  createOrResetPasswordRequest,
  updateInitialRouteName,
} from '../../../../redux/slices/authSlice';
import {getConfirmPasswordValidationSchema} from '../../../../validationSchemas/farmer/confirmPassword';
type FormValues = {
  password: string;
  confirmPassword: string;
};
const ResetPassword: React.FC = () => {
  const {t} = useTranslation();

  const {accessToken} = useAppSelector(state => state?.auth);

  const dispatch = useAppDispatch();
  const navigation = useNavigation<NavigationProp>();

  // states
  const [passwordError] = useState('');

  // Keyboard visibility state
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const formik = useFormik({
    initialValues: {
      password: '',
      confirmPassword: '',
    },
    validationSchema: getConfirmPasswordValidationSchema(t),
    onSubmit: values => {
      reset(values);
    },
  });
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

  const reset = (values: FormValues) => {
    dispatch(
      createOrResetPasswordRequest({
        data: {
          ...values,
          token: accessToken,
          isFirstTimePasswordCreation: false,
        },
        async callBack(response: any) {
          showToast('success', response?.message, '');
          dispatch(updateInitialRouteName('login_farmer'));
          navigation.reset({
            index: 0,
            routes: [{name: 'login_farmer'}],
          });
        },
        async errCallBack(response: any) {},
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
        <View style={styles.headerContainer}>
          <View style={styles.appLogoContainer}>
            <AppLogo1 />
          </View>
        </View>
      }
      headerChildStyle={{flex: isKeyboardVisible ? 0.3 : 0.4}}
      bodyChildrenStyle={{flex: isKeyboardVisible ? 0.7 : 0.6}}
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
            Create New Password
          </Text>
          <Text
            style={[
              styles.subHeading,
              FONTS.txtStyleFuturaRegular(15, COLORS.black_1),
            ]}>
            You can reset your password by entering a new password below
          </Text>

          <InputField
            maxLength={30}
            label="New Password"
            secureTextEntry={true}
            placeholder="New Password"
            placeholderTextColor={COLORS.gray_1}
            labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1)]}
            leftIcon={<Lock />}
            value={formik?.values?.password}
            onFocus={() => {
              onFocus('password');
            }}
            onBlur={() => {
              handleBlur('password');
            }}
            onChange={value => {
              onChangeText(value, 'password');
            }}
            error={
              formik?.touched?.password && formik?.errors?.password
                ? formik?.errors?.password
                : ''
            }
          />
          <IntimationText message={passwordError} type={'error'} />
          <View style={styles.spacer_1} />
          <InputField
            maxLength={30}
            label="Confirm Password"
            secureTextEntry={true}
            placeholder="Confirm Password"
            placeholderTextColor={COLORS.gray_1}
            labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1)]}
            leftIcon={<Lock />}
            value={formik?.values?.confirmPassword}
            onFocus={() => {
              onFocus('confirmPassword');
            }}
            onBlur={() => {
              handleBlur('confirmPassword');
            }}
            onChange={value => {
              onChangeText(value, 'confirmPassword');
            }}
            error={
              formik?.touched?.confirmPassword &&
              formik?.errors?.confirmPassword
                ? formik?.errors?.confirmPassword
                : ''
            }
          />
          <View style={styles.spacer_2} />
          <Button
            label="Confirm"
            onPress={() => {
              formik.handleSubmit();
            }}
          />
          <View style={styles.spacer_2} />
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default ResetPassword;

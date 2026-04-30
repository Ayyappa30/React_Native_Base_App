import React, { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, Text, TouchableOpacity, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

// redux
import { useAppDispatch, useAppSelector } from '../../../../redux/hooks';
import {
  createOrResetPasswordRequest,
  updateInitialRouteName,
} from '../../../../redux/slices/authSlice';

// styles and themes
import { COLORS, FONTS } from '../../../../themes';
import { styles } from './styles';

// svg icons
// import Close from '../../../../assets/svg/common/close.svg';
// import Success from '../../../../assets/svg/farmerProfileSuccess/success.svg';
// import Lock from '../../../../assets/svg/login/lock.svg';
// import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';

// utility

// routes
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '../../../../routes';

// custom components
import { useFormik } from 'formik';
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';
import CrazyModal from '../../../../components/crazyModal';
import InputField from '../../../../components/inputField';
import IntimationText from '../../../../components/intimationText';
import { showToast } from '../../../../components/toastMessage';
// import {getConfirmPasswordValidationSchema} from '../../../../validationSchemas/farmer/confirmPassword';

type FormValues = {
  password: string;
  confirmPassword: string;
};

const CreatePassword: React.FC = () => {
  const { t } = useTranslation();

  const { accessToken } = useAppSelector(state => state?.auth);

  const navigation = useNavigation<NavigationProp>();

  const dispatch = useAppDispatch();

  // states
  const [confirmPasswordError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const formik = useFormik({
    initialValues: {
      password: '',
      confirmPassword: '',
    },
    validationSchema: getConfirmPasswordValidationSchema(t),
    onSubmit: values => {
      createPassword(values);
    },
  });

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

  const createPassword = (values: FormValues) => {
    dispatch(
      createOrResetPasswordRequest({
        data: {
          ...values,
          token: accessToken,
          isFirstTimePasswordCreation: true,
        },
        async callBack(response: any) {
          setIsSuccess(true);
        },
        async errCallBack(response: any) {
          showToast('error', response, '');
        },
      }),
    );
  };

  const onSubmit = useCallback(() => {
    setIsSuccess(false);
    dispatch(updateInitialRouteName('login_farmer'));
    navigation.reset({
      index: 0,
      routes: [{ name: 'login_farmer' }],
    });
  }, []);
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
      headerChildStyle={{ flex: isKeyboardVisible ? 0.3 : 0.4 }}
      bodyChildrenStyle={{ flex: isKeyboardVisible ? 0.7 : 0.6 }}
      bodyChildren={
        <>
          <KeyboardAwareScrollView
            style={styles.bodyContainer}
            contentContainerStyle={styles.bodyContentContainer}
            extraScrollHeight={0}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={true}
          >
            <Text
              numberOfLines={1}
              style={[
                styles.welcomeText,
                FONTS.txtStyleFuturaSemiBold(24, COLORS.black_1),
              ]}
            >
              Create Your Password
            </Text>
            <Text
              style={[
                styles.subHeading,
                FONTS.txtStyleFuturaRegular(15, COLORS.black_1),
              ]}
            >
              You can create your password here.
            </Text>

            <InputField
              maxLength={50}
              label="Password"
              secureTextEntry={true}
              placeholder="Password"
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
            <View style={styles.spacer_1} />
            <InputField
              maxLength={50}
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
            <IntimationText message={confirmPasswordError} type={'error'} />
            <View style={styles.spacer_2} />
            <Button
              label="Create Password"
              onPress={() => {
                formik.handleSubmit();
              }}
            />
            <View style={styles.spacer_2} />
          </KeyboardAwareScrollView>
          <CrazyModal
            isVisible={isSuccess}
            modalContainerStyle={styles.modalContainer}
          >
            <Success height={250} width={236} />
            <View style={styles.closeContainer}>
              <TouchableOpacity onPress={onSubmit}>
                <Close />
              </TouchableOpacity>
            </View>
            <Text style={styles.successHeader}>
              Your account has been sent for verification.
            </Text>
            <Text style={styles.successContent}>
              Someone from our team will reach out to you for further details.
            </Text>
            <Button
              buttonStyle={styles.SuccessButton}
              label="Next"
              onPress={onSubmit}
            />
          </CrazyModal>
        </>
      }
    />
  );
};

export default CreatePassword;

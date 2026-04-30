import React, {useCallback, useState} from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// custom components
import BaseContainer from '../../../../components/baseContainer';
import InputField from '../../../../components/inputField';

// styles and themes
import {COLORS, FONTS, IMAGES} from '../../../../themes';
import {styles} from './styles';

// svg icons
import Close from '../../../../assets/svg/common/close.svg';
import Success from '../../../../assets/svg/farmerProfileSuccess/success.svg';
import Email from '../../../../assets/svg/login/email.svg';
import EmployeeId from '../../../../assets/svg/login/employeeId.svg';
import Eye from '../../../../assets/svg/login/eye.svg';
import UserName from '../../../../assets/svg/login/user.svg';
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';
import Location from '../../../../assets/svg/profile/location.svg';
import Phone from '../../../../assets/svg/signup/phone.svg';

import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import Button from '../../../../components/button';
import CrazyModal from '../../../../components/crazyModal';
import {NavigationProp} from '../../../../routes';
import {validateMobileNumber} from '../../../../utility/inputValidations';

interface TrainingMode {
  mode: (val: string) => void;
  label: string;
  isSelected: boolean;
}

const TrainingMode = ({mode, label, isSelected}: TrainingMode) => {
  return (
    <TouchableOpacity
      style={styles.trainingModeContainer}
      onPress={() => {
        mode(label);
      }}>
      <View
        style={[styles.trainingModeSwitch, isSelected && styles.activeRadio]}
      />
      <Text style={styles.trainingModeText}>{label}</Text>
    </TouchableOpacity>
  );
};
const ProfileSubmission: React.FC = () => {
  const {t} = useTranslation();
  const navigation = useNavigation<NavigationProp>();

  // states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [mobileNumberError, setMobileNumberError] = useState('');
  const [icNumber, setIcNumber] = useState('');
  const [location, setLocation] = useState('');
  const [trainingMode, setTrainingMode] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleLogin = useCallback(() => {
    const mobileNumberValidation = validateMobileNumber(mobileNumber, t);

    setMobileNumberError(mobileNumberValidation);
    setIsSuccess(true);
  }, [mobileNumber, t]);

  const onSubmit = useCallback(() => {
    setIsSuccess(false);
    navigation.navigate('farmerBottomTab_farmer');
  }, []);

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
        <>
          <KeyboardAwareScrollView
            style={styles.bodyContainer}
            contentContainerStyle={styles.bodyContentContainer}
            extraScrollHeight={0}
            keyboardShouldPersistTaps="handled"
            enableOnAndroid={true}>
            <Text
              numberOfLines={1}
              style={[
                {marginTop: 10},
                FONTS.txtStyleFuturaSemiBold(24, COLORS.black_1),
              ]}>
              Welcome to ASB
            </Text>
            <Text
              style={[
                styles.subHeading,
                FONTS.txtStyleFuturaRegular(15, COLORS.gray_1),
              ]}>
              Please fill out the below details to sign-up.
            </Text>
            <View style={styles.profileImageContainer}>
              <View style={styles.profileImage} />
              <Image source={IMAGES.EditProfile} style={styles.imgStyle} />
            </View>

            <InputField
              label="Name"
              placeholder="Name"
              isRequired={true}
              placeholderTextColor={COLORS.gray_1}
              value={name}
              onChange={value => {
                setName(value);
              }}
              labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}
              leftIcon={<UserName />}
            />

            <InputField
              label="Email"
              placeholder="Email"
              keyboardType="email-address"
              isRequired={true}
              placeholderTextColor={COLORS.gray_1}
              value={email}
              onChange={value => {
                setEmail(value);
              }}
              labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}
              leftIcon={<Email />}
            />

            <InputField
              label="Mobile Number"
              isRequired={true}
              editable={false}
              inputBoxStyle={[
                mobileNumberError ? {borderColor: COLORS.primary} : {},
                styles.inputBoxStyle,
              ]}
              placeholder={'Mobile Number'}
              placeholderTextColor={COLORS.gray_1}
              value={mobileNumber}
              maxLength={11}
              onChange={value => {
                setMobileNumber(value);
                setMobileNumberError(validateMobileNumber(value, t));
              }}
              labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}
              leftIcon={<Phone />}
            />
            <InputField
              label="IC Number"
              placeholder="IC Number"
              isRequired={true}
              placeholderTextColor={COLORS.gray_1}
              value={icNumber}
              onChange={value => {
                setIcNumber(value);
              }}
              labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}
              leftIcon={<EmployeeId />}
              rightIcon={<Eye />}
            />
            <InputField
              label="Location"
              placeholder="Location"
              isRequired={true}
              placeholderTextColor={COLORS.gray_1}
              value={location}
              onChange={value => {
                setLocation(value);
              }}
              labelStyle={[FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1)]}
              leftIcon={<Location />}
            />
            <Text style={styles.labelStyle}>
              Training mode <Text style={styles.required}>*</Text>
            </Text>
            <View style={styles.trainingModeMainContainer}>
              <TrainingMode
                mode={setTrainingMode}
                label="Online"
                isSelected={trainingMode === 'Online'}
              />
              <TrainingMode
                mode={setTrainingMode}
                label="Offline"
                isSelected={trainingMode === 'Offline'}
              />
            </View>
            <Button
              buttonStyle={styles.btnStyle}
              label={'Submit'}
              onPress={handleLogin}
            />
            <TouchableOpacity
              onPress={() => {
                navigation?.navigate('login_farmer');
              }}
              style={styles.loginText}>
              <Text
                style={{...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1)}}>
                Already have an account?{' '}
                <Text
                  style={[FONTS.txtStyleFuturaSemiBold(14, COLORS.primary)]}>
                  Login
                </Text>
              </Text>
            </TouchableOpacity>
          </KeyboardAwareScrollView>

          <CrazyModal
            isVisible={isSuccess}
            modalContainerStyle={styles.modalContainer}>
            <Success height={250} width={236} />
            <View style={styles.closeContainer}>
              <TouchableOpacity onPress={() => setIsSuccess(false)}>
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

export default ProfileSubmission;

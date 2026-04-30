import React, {useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// styles and themes
import {COLORS, FONTS} from '../../../../themes';
import {styles} from './styles';

// redux
import {useAppDispatch} from '../../../../redux/hooks';
import {updateRole} from '../../../../redux/slices/commonSlice';

// constants
import {STRINGS} from '../../../../constants/strings';

// svg icons
import AppLogo1 from '../../../../assets/svg/logo/appLogo_1.svg';
import Farmer from '../../../../assets/svg/roleSelection/farmer.svg';
import FieldOfficer from '../../../../assets/svg/roleSelection/fieldOfficer.svg';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../routes';

// locales
import {useTranslation} from 'react-i18next';

// custom components
import BaseContainer from '../../../../components/baseContainer';
import Button from '../../../../components/button';

type RoleType = {
  logo: any;
  title: string;
  description: string;
  onPress: () => void;
  role: string;
};

const RoleSelection: React.FC = () => {
  const {t} = useTranslation();
  const navigation = useNavigation<NavigationProp>();

  const dispatch = useAppDispatch();

  const [role, setRole] = useState('');

  const farmer: RoleType = {
    logo: <Farmer />,
    title: t('i_am_a_farmer'),
    description: t('i_grow_palm_trees'),
    onPress: () => {
      setRole(STRINGS.farmer);
    },
    role: STRINGS.farmer,
  };

  const fieldOfficer: RoleType = {
    logo: <FieldOfficer />,
    title: t('i_am_a_field_officer'),
    description: t('i_connect_with_farmers'),
    onPress: () => {
      setRole(STRINGS.fieldOfficer);
    },
    role: STRINGS.fieldOfficer,
  };

  const renderRole = (roleData: RoleType) => (
    <TouchableOpacity
      onPress={roleData.onPress}
      style={[
        styles.roleContainer,
        roleData?.role === role && {backgroundColor: COLORS.red_2},
      ]}>
      {roleData?.logo}
      <View style={styles.roleTitle}>
        <Text style={{...FONTS.txtStyleFuturaSemiBold(19, COLORS.black_1)}}>
          {roleData.title}
        </Text>

        <Text style={styles.roleDescription}>{roleData.description}</Text>
      </View>
    </TouchableOpacity>
  );

  const selectRole = () => {
    dispatch(updateRole(role));
    navigation?.navigate('onboarding');
  };

  return (
    <BaseContainer
      headerChild={
        <View style={styles.appLogoContainer}>
          <AppLogo1 />
        </View>
      }
      headerChildStyle={{flex: 0.15}}
      bodyChildrenStyle={{flex: 0.8}}
      bodyChildren={
        <KeyboardAwareScrollView
          style={styles.bodyContainer}
          contentContainerStyle={styles.bodyContentContainer}
          extraScrollHeight={0}
          keyboardShouldPersistTaps="handled"
          enableOnAndroid={true}>
          <Text style={styles.welcomeText}>{t('welcome_to_sawit_360')}</Text>
          <Text style={styles.description}>
            {t('start_sustainability_journey')}
          </Text>
          <View style={styles.flex1}>
            {renderRole(farmer)}
            {renderRole(fieldOfficer)}
          </View>

          <Button
            disabled={!role}
            label={t('continue')}
            buttonStyle={styles.btnStyle}
            onPress={selectRole}
          />
        </KeyboardAwareScrollView>
      }
    />
  );
};

export default RoleSelection;

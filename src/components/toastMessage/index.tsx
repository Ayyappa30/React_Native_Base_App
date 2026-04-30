import React from 'react';
import {Text, View} from 'react-native';
import Toast from 'react-native-toast-message';

import WhiteClose from '../../assets/svg/common/white_close.svg';
import Close from '../../assets/svg/toast/close.svg';
import CloseRed from '../../assets/svg/toast/closeRed.svg';
import Tick from '../../assets/svg/toast/tick.svg';

import {COLORS} from '../../themes';
import {styles} from './styles';

const toastConfig = {
  success: ({text1, text2, props}: any) => (
    <View style={styles.successContainer}>
      <View style={styles.iconContainer}>
        <Tick />
      </View>
      <View style={styles.textContainer}>
        <Text numberOfLines={2} style={styles.successText}>
          {text1}
        </Text>
        {!!text2 && (
          <Text numberOfLines={2} style={styles.descriptionText}>
            {text2}
          </Text>
        )}
      </View>
      <View style={styles.closeIconContainer}>
        <Close />
      </View>
    </View>
  ),
  error: ({text1, text2, props}: any) => (
    <View
      style={[
        styles.successContainer,
        {backgroundColor: COLORS.red_1, borderColor: COLORS.red_2},
      ]}>
      <View style={styles.iconContainer}>
        <CloseRed />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.successText, {color: COLORS.white}]}>{text1}</Text>
        {!!text2 && (
          <Text style={[styles.descriptionText, {color: COLORS.white}]}>
            {text2}
          </Text>
        )}
      </View>
      <View style={styles.closeIconContainer}>
        <WhiteClose />
      </View>
    </View>
  ),
  warning: ({text1, text2, props}: any) => (
    <View style={[styles.toast, styles.warning]}>
      <Text style={styles.text}>{text1}</Text>
    </View>
  ),
};

export const showToast = (type: any, message: any, description: any) => {
  Toast.show({
    type,
    text1: message,
    text2: description,
  });
};

export default function ToastMessage() {
  return <Toast config={toastConfig} />;
}

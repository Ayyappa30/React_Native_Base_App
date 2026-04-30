import {StyleSheet} from 'react-native';
import {moderateScale, scale, verticalScale} from 'react-native-size-matters';

import {COLORS, FONTS} from '../../themes';

export const styles = StyleSheet.create({
  modalContainer: {
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(22),
    borderRadius: scale(10),
    width: '85%',
  },
  contentContainer: {
    alignItems: 'center',
  },
  title: {
    ...FONTS.txtStyleFuturaMedium(20, COLORS.black),
    textAlign: 'center',
  },
  message: {
    ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_6),
    textAlign: 'center',
    marginTop: verticalScale(10),
    lineHeight: moderateScale(20),
  },
  buttonContainer: {
    width: '100%',
    marginTop: verticalScale(20),
  },
  button: {
    height: moderateScale(42),
  },
});

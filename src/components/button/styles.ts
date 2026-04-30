// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// Styles and themes
import {COLORS, FONTS} from '../../themes';

export const styles = StyleSheet.create({
  filledButton: {
    // height: verticalScale(40),
    height:moderateScale(40),
    width: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: scale(4),
    justifyContent: 'center',
    alignItems: 'center',
  },
  textStyle: {...FONTS.txtStyleFuturaRegular(16, COLORS.white)},
  outlinedButton: {
    // height: verticalScale(35),
    height:moderateScale(40),
    width: '100%',
    backgroundColor: COLORS.white,
    borderWidth: scale(1),
    borderColor: COLORS.primary,
    borderRadius: scale(4),
    justifyContent: 'center',
    alignItems: 'center',
  },
});

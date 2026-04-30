// core
import {StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
} from 'react-native-size-matters';

// styles and themes
import {COLORS} from '../../themes';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primary,
    height: moderateVerticalScale(80),
    width: '100%',
    paddingTop: moderateScale(8),
  },
  container_1: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  indicatorLine: {
    // marginBottom: moderateVerticalScale(-5),
    height: moderateVerticalScale(6),
    width: scale(48),
    backgroundColor: COLORS.white,
    borderTopRightRadius: scale(4),
    borderTopLeftRadius: scale(4),
  },
});

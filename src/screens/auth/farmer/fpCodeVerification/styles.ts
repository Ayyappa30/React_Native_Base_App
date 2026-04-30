// core
import {StyleSheet} from 'react-native';

// themes
import {COLORS, FONTS} from '../../../../themes';

export const styles = StyleSheet.create({
  appLogoContainer: {alignItems: 'center'},
  headerContainer: {
    flex: 1,
    paddingTop: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bodyContainer: {flex: 1, padding: 20},
  bodyContentContainer: {flexGrow: 1, paddingBottom: 20},
  welcomeText: {
    marginTop: 20,
    ...FONTS.txtStyleFuturaBold(24, COLORS.black_1),
  },
  subHeading: {
    marginTop: 10,
    marginBottom: 30,
    lineHeight: 23,
    ...FONTS.txtStyleFuturaRegular(15, COLORS.gray_1),
  },
  backButton: {position: 'absolute', top: 50, left: 25},
  button: {marginTop: 30, marginBottom: 40},
  resendTitle: {
    alignSelf: 'center',
    textDecorationLine: 'underline',
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.primary),
  },
  resendTimer: {
    textDecorationLine: 'none',
    ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_1),
  },
});

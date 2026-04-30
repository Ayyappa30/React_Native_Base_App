// core
import { StyleSheet } from 'react-native';

// themes
import { COLORS, FONTS } from '../../../../themes';

export const styles = StyleSheet.create({
  appLogoContainer: { alignItems: 'center' },
  headerContainer: {
    flex: 1,
    paddingTop: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bodyContainer: { flex: 1, padding: 20, marginTop: 24 },
  bodyContentContainer: { flexGrow: 1, paddingBottom: 20 },
  welcomeText: {
    marginTop: 20,
    ...FONTS.txtStyleFuturaSemiBold(24, COLORS.black_1),
  },
  subHeading: {
    marginTop: 10,
    lineHeight: 23,
    marginBottom: 30,
    ...FONTS.txtStyleFuturaRegular(15, COLORS.gray_1),
  },
  backButton: { position: 'absolute', top: 50, left: 25 },
  button: { marginTop: 20, marginBottom: 40 },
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

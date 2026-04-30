// core
import { StyleSheet } from 'react-native';

// themes
import { COLORS } from '../../../../themes';

export const styles = StyleSheet.create({
  appLogoContainer: {alignItems: 'center'},
  bodyContainer: {flex: 1, padding: 20},
  bodyContentContainer: {flexGrow: 1, paddingBottom: 20},
  subHeading: {
    marginTop: 16,
    marginBottom: 15,
  },
  spacer_1: {marginTop: 10},
  forgotPasswordContainer: {
    marginTop: 15,
    marginBottom: 40,
    alignSelf: 'flex-start',
  },
  footerDivider: {
    marginTop: 30,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 50,
  },
  footerDividerHr: {height: 1, backgroundColor: COLORS.gray_1, flex: 1},
  fbBtn: {
    backgroundColor: COLORS.blue_10,
    padding: 10,
    borderRadius: 6,
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  loginText: {alignSelf: 'center', marginVertical: 30,},
});

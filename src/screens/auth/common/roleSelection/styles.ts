// core
import { StyleSheet } from 'react-native';

// themes
import { COLORS, FONTS } from '../../../../themes';

export const styles = StyleSheet.create({
  appLogoContainer: {alignItems: 'center'},
  bodyContainer: {flex: 1, padding: 20},
  bodyContentContainer: {flexGrow: 1, paddingBottom: 20},
  welcomeText: {
    alignSelf: 'center',
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(24, COLORS.black),
    marginTop: 15,
    marginBottom: 25,
  },
  description: {
    alignSelf: 'center',
    textAlign: 'center',
    ...FONTS.txtStyleFuturaRegular(16, COLORS.black_1),
    marginBottom: 25,
  },
  flex1: {flex: 1},
  btnStyle: {marginBottom: 25,
  },
  roleContainer: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginBottom: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  roleTitle: {width: '60%', gap: 15,
    paddingLeft:5,
  },
  roleDescription: {
    ...FONTS.txtStyleFuturaRegular(16, COLORS.gray_19),
    lineHeight: 23,
  },
});

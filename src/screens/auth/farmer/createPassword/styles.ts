import { moderateScale } from 'react-native-size-matters';
// core
import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../../../../themes';
import { screenWidth } from '../../../../utility/common';

export const styles = StyleSheet.create({
  appLogoContainer: { alignItems: 'center' },
  headerContainer: {
    flex: 1,
    paddingTop: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bodyContainer: { flex: 1, padding: 20 },
  bodyContentContainer: { flexGrow: 1, paddingBottom: 20 },
  container: {
    padding: 20,
    backgroundColor: COLORS.white,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
  },
  welcomeText: {
    marginTop: 20,
  },
  subHeading: {
    marginTop: 10,
    marginBottom: 20,
  },
  spacer_1: { marginTop: 10 },
  spacer_2: { marginTop: 30 },
  backButton: { position: 'absolute', top: 50, left: 25 },
  modalContainer: {
    alignItems: 'center',
    borderRadius: 14,
    width: screenWidth - 40
  },
  closeContainer: {
    position: 'absolute',
    top: 15,
    right: 15,
  },
  successHeader: {
    ...FONTS.txtStyleFuturaSemiBold(24, COLORS.black_1),
    lineHeight: 30,
    textAlign: 'center',
    marginBottom: moderateScale(20),
    marginTop: moderateScale(20)
  },
  successContent: {
    ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_2),
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: moderateScale(20),
  },
  SuccessButton: {
    height: 40,
  },
});

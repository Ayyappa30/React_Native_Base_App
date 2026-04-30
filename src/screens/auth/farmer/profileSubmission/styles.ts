// core
import {StyleSheet} from 'react-native';

// themes
import {COLORS, FONTS} from '../../../../themes';

export const styles = StyleSheet.create({
  appLogoContainer: {alignItems: 'center'},
  bodyContainer: {flex: 1, padding: 20},
  bodyContentContainer: {flexGrow: 1, paddingBottom: 20},
  subHeading: {
    marginTop: 10,
    marginBottom: 20,
  },
  profileImageContainer: {
    alignItems: 'center',
    alignSelf: 'center',
  },
  profileImage: {
    height: 120,
    width: 120,
    backgroundColor: COLORS.gray_1,
    borderRadius: 60,
  },
  imgStyle: {
    position: 'absolute',
    bottom: 0,
    right: 15,
    height: 24,
    width: 24,
    resizeMode: 'contain',
  },
  inputBoxStyle: {
    backgroundColor: COLORS.gray_26,
  },
  labelStyle: {
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.black_1),
    marginVertical: 10,
  },
  required: {color: COLORS.primary},
  trainingModeMainContainer: {
    flexDirection: 'row',
    marginTop: 10,
    paddingLeft: 5,
  },
  trainingModeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 30,
  },
  trainingModeSwitch: {
    height: 14,
    width: 14,
    borderWidth: 1,
    borderColor: COLORS.gray_1,
    borderRadius: 8,
    marginRight: 10,
  },
  activeRadio: {
    borderWidth: 5,
    borderColor: COLORS.primary,
  },
  trainingModeText: {
    ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_2),
    lineHeight: 20,
  },
  btnStyle: {marginTop: 30, height: 40},
  loginText: {alignSelf: 'center', marginTop: 30, marginBottom: 40},
  modalContainer: {
    alignItems: 'center',
    borderRadius: 14,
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
    marginBottom: 10,
  },
  successContent: {
    ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_2),
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 15,
  },
  SuccessButton: {
    height: 40,
  },
});

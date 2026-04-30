// core
import {StyleSheet} from 'react-native';
import {
  moderateScale,
  moderateVerticalScale,
  scale,
  verticalScale,
} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../themes';

export const styles = StyleSheet.create({
  container: {
    height: moderateVerticalScale(195),
    borderRadius: scale(10),
    overflow: 'hidden',
    flex: 1,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: scale(8.33),
  },
  seperator1: {
    height: scale(.3),
    backgroundColor: COLORS.white,
    marginVertical: moderateScale(15),
    marginTop:moderateScale(10)
  },
  createdStyle: {
    gap: scale(4),
    flexDirection: 'row',
    alignItems: 'center',
  },
  createdText: FONTS.txtStyleFuturaRegular(12, COLORS.white),
  seperator2: {
    width: scale(1),
    height: scale(13),
    backgroundColor: COLORS.white,
    borderRadius: scale(1),
    marginHorizontal: moderateScale(5),
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(4),
  },
  avatarcontainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: scale(19.38),
    height: moderateVerticalScale(19.38),
    borderRadius: scale(30),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(-6),
    borderWidth: scale(0.81),
    borderColor: COLORS.white,
  },
  extraCountTxt: {
    marginLeft: moderateScale(10),
    ...FONTS.txtStyleFuturaRegular(10, COLORS.white),
  },
  statusContainer: {
    paddingVertical: moderateScale(3),
    paddingHorizontal: moderateScale(10),
    borderRadius: scale(30),
    gap: scale(1),
  },

  optionContainer: {
    position: 'absolute',
    width: scale(85),
    top: verticalScale(20),
    right: 0,
    backgroundColor: COLORS.white,
    borderRadius: scale(5),
    zIndex: 999,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  option_1: {
    paddingVertical: moderateScale(8),
    gap: scale(20),
    marginHorizontal: moderateScale(10),
    borderBottomWidth: scale(0.2),
    borderColor: COLORS.gray_1,
  },
  optionTitle: FONTS.txtStyleFuturaMedium(12, COLORS.black_1),
  closeIconContainer: {alignSelf: 'flex-end', marginBottom: 20},
  modalContentContainer: {alignItems: 'center', gap: 25},
  promptContainer: {
    textAlign: 'center',
    paddingHorizontal: moderateScale(20),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_16),
  },
  modalFooter: {flexDirection: 'row', gap: 20},
  modalFooterBtn: {width: '45%'},
  buttonContainer: {flexDirection: 'row', justifyContent: 'space-between'},
  buttonContainer_1: {width: '48%', height: 40},
});

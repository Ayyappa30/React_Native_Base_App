// core
import {StyleSheet} from 'react-native';
import {moderateScale, scale} from 'react-native-size-matters';

// styles and themes
import {COLORS, FONTS} from '../../../themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: moderateScale(20),
  },
  bodyContentContainer: {
    flexGrow: 1,
    paddingBottom: moderateScale(40),
  },
  container_1: {
    padding: moderateScale(20),
    marginTop: moderateScale(25),
    borderRadius: scale(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.36,
    shadowRadius: 6.68,

    elevation: 11,
    backgroundColor: COLORS.white,
  },
  container_2: {alignItems: 'center', gap: moderateScale(20)},
  profileImage: {
    width: scale(102),
    height: scale(102),
    borderRadius: scale(500),
  },
  letterStyle: {
    borderRadius: scale(300),
    backgroundColor: COLORS.red_11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterTxt: FONTS.txtStyleFuturaMedium(15, COLORS.black),
  nameContainer: {gap: moderateScale(10), alignItems: 'center'},
  name: FONTS.txtStyleFuturaSemiBold(16, COLORS.black_3),
  pillar: FONTS.txtStyleFuturaRegular(14, COLORS.gray_13),
  separator: {
    height: moderateScale(1.2),
    width: '100%',
    backgroundColor: COLORS.gray_9,
  },
  detailsContainer: {gap: scale(20), marginTop: moderateScale(15)},
  detailsContainer_1: {gap: scale(3)},
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(5),
  },
  label: FONTS.txtStyleFuturaSemiBold(12, COLORS.gray_13),
  value: FONTS.txtStyleFuturaRegular(14, COLORS.black_3),
  btnContainer: {
    padding: moderateScale(20),
  },
  labelStyle: {
    marginTop: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
  },
  imageContainer: {
    marginVertical: moderateScale(10),
    marginTop: moderateScale(15),
  },
  editIconContainer: {
    position: 'absolute',
    top: moderateScale(65),
    left: moderateScale(55),
    width: scale(15.14),
    height: scale(15.14),
    borderRadius: scale(30),
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage_1: {
    width: scale(70),
    height: scale(70),
    borderRadius: scale(100),
    backgroundColor: COLORS.gray_12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: moderateScale(10),
  },
});

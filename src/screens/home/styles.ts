import { Dimensions, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../../themes';
import { moderateScale, scale, verticalScale } from 'react-native-size-matters';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  bodyContentContainer: { flexGrow: 1, paddingBottom: 20 },
  profileImg: {
    height: 34,
    width: 34,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    marginHorizontal: moderateScale(8),
  },
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dashboardTxt: {
    marginLeft: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(22, COLORS.primary),
  },
  filterContainer: {
    width: scale(119),
    height: verticalScale(30),
    borderWidth: scale(1),
    borderRadius: scale(4),
    borderColor: COLORS.primary,
  },
  overViewContentContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(14),
    justifyContent: 'space-between',
    marginTop: moderateScale(10),
  },
  overViewContainer: {
    width: width > 400 ? scale(150) : scale(140),
    height: verticalScale(115),
    borderRadius: scale(16),
    borderWidth: scale(1),
    justifyContent: 'space-evenly',
    padding: moderateScale(10),
  },
  iconContainer: {
    width: scale(24),
    height: verticalScale(24),
    borderRadius: scale(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartContainer: {
    // width: scale(342),
    // height: verticalScale(229),
    borderWidth: scale(0.53),
    borderRadius: scale(10.6),
    borderColor: COLORS.gray_5,
    padding: moderateScale(10),
    marginVertical: moderateScale(15),
    backgroundColor: COLORS.white,
    shadowColor: COLORS.gray_2,
    shadowOffset: { width: 0, height: scale(2) },
    shadowOpacity: 0.1,
    shadowRadius: scale(2),
    elevation: 4,
  },
  chartTitle: {
    marginLeft: moderateScale(15),
    marginTop: moderateScale(10),
    ...FONTS.txtStyleFuturaSemiBold(10.6, COLORS.black_2),
  },
  detailsContainer: {
    flexDirection: 'row',
    gap: moderateScale(10),
    justifyContent: 'center',
  },
  yearIndicator: {
    width: scale(5.5),
    height: verticalScale(5.5),
    borderRadius: scale(0.69),
  },
  detailsContainer_1: {
    flexDirection: 'row',
    gap: moderateScale(10),
    justifyContent: 'center',
  },
  modalContainer: {
    // alignItems: 'center',
    borderRadius: 5,
  },
  modalTitle: {
    ...FONTS.txtStyleFuturaSemiBold(16, COLORS.black_2),
    marginBottom: moderateScale(10),
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  spacer15: { marginBottom: moderateScale(15) },
  dateHeading: { marginBottom: 10 },
  dateBorder: {
    padding: 10,
    borderRadius: 5,
    borderWidth: 0.5,
    borderColor: COLORS.gray_2,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  searchButton: { marginTop: 15 },
  emptyListContainer: {
    alignItems: 'center',
    gap: scale(24),
    paddingVertical: moderateScale(30),
  },
  noFarmerText: FONTS.txtStyleFuturaSemiBold(18, COLORS.black_1),
  buttonContainer_1: { height: 40, marginTop: moderateScale(25) },
});

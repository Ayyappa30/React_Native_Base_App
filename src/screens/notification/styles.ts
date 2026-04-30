// core
import { StyleSheet } from 'react-native';


// styles
import { COLORS, FONTS } from '../../themes';
import { moderateScale, scale } from 'react-native-size-matters';

export const styles = StyleSheet.create({
  container: { flex: 1 },
  noDataContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { marginTop: 20, marginBottom: 5 },
  notificationItemContainer: {
    padding: 30,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray_3,
    width: '97%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileContainer: { marginRight: 10 },
  profile: { width: 48, height: 48, borderRadius: 30 },
  flex1: { flex: 1 },
  supportFileContainer: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  maxWidth50: { maxWidth: '50%' },
  supportFileImage: { width: 15, height: 15 },
  rightContainer: { marginLeft: moderateScale(10), alignItems: 'flex-end', gap: 10 },

  optionContainer: {
    position: 'absolute',
    maxWidth: scale(150),
    top: scale(10),
    right: 20,
    backgroundColor: COLORS.white,
    borderRadius: scale(5),
    zIndex: 999,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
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
  optionTitle: FONTS.txtStyleFuturaRegular(12, COLORS.black_1),
  filterContainer: {
    position: "absolute",
    top: 60,
    width: "40%",
  },
  option_2: {
    paddingVertical: moderateScale(15),
  }
});

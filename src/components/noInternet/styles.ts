import { StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../../themes';
import { moderateScale, scale } from 'react-native-size-matters';

export const styles = StyleSheet.create({
  // modalContainer: {
  //     flex: 1,
  //     backgroundColor: COLORS.white,
  //     justifyContent: 'center',
  //     alignItems: 'center',
  // },
  // popup: {
  //     padding: 20,
  //     borderRadius: 10,
  //     alignItems: 'center',
  // },
  // headerText: {
  //     ...FONTS.txtStyleFuturaSemiBold(18, COLORS.black),
  //     marginTop: moderateScale(20)
  // },
  // discription: {
  //     ...FONTS.txtStyleFuturaMedium(16, COLORS.black),
  //     marginTop: moderateScale(10)
  // },
  // filledButton: {
  //     // height: verticalScale(40),
  //     height: moderateScale(40),
  //     width: moderateScale(128),
  //     backgroundColor: COLORS.primary,
  //     borderRadius: scale(4),
  //     justifyContent: 'center',
  //     alignItems: 'center',
  //     flexDirection: "row",
  //     marginTop: moderateScale(25)
  // },
  // textStyle: {
  //     ...FONTS.txtStyleFuturaRegular(16, COLORS.white),
  //     marginLeft: moderateScale(8)
  // },

  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  box: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  // }
});

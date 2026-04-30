// core
import {StyleSheet, Dimensions} from 'react-native';

// themes
import {COLORS, FONTS} from '../../../../themes';

const {width, height} = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: COLORS.white},
  slide: {
    width,
    height,
    justifyContent: 'flex-end',
  },
  bottomContainer: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    alignItems: 'center',
    paddingTop: 5,
  },
  pagination: {flexDirection: 'row', alignSelf: 'center', marginBottom: 20,marginTop:10},
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.red_9,
    margin: 5,
  },
  activeDot: {
    backgroundColor: COLORS.primary,
    width: 10,
    height: 10,
    borderRadius: 5,
    margin: 5,
  },
  flex1: {flex: 1},
  bgContainer: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  logo: {marginTop: 50},
  footer: {padding: 20},
  title: {
    textAlign: 'center',
    ...FONTS.txtStyleFuturaSemiBold(20, COLORS.black),
    textTransform:'capitalize'
  },
  description: {
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
    lineHeight: 23,
    ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_1),
  },
  loginBtn: {marginBottom: 25},
  noteText: {
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 30,
    ...FONTS.txtStyleFuturaRegular(14, COLORS.gray_1),
  },
  activeDotInnerDot:{
     width: 7,
    height: 7,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    margin: 5,

  }
});

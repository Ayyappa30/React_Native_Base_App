import {ms} from 'react-native-size-matters';

const FONTS = {
  // 400
  txtStyleFuturaRegular: (fontSize: number, fontColor: string,) => ({
    fontFamily: 'FuturaBookC',
    fontSize: ms(fontSize),
    color: fontColor,
  }),

  // 500
  txtStyleFuturaMedium: (fontSize: number, fontColor: string) => ({
    fontFamily: 'FuturaMediumC',
    fontSize: ms(fontSize),
    color: fontColor,
  }),

  // 600
  txtStyleFuturaSemiBold: (fontSize: number, fontColor: string) => ({
    fontFamily: 'FuturaDemiC',
    fontSize: ms(fontSize),
    color: fontColor,
  }),

  txtStyleFuturaBold: (fontSize: number, fontColor: string) => ({
    fontFamily: '',
    fontSize: ms(fontSize),
    color: fontColor,
  }),
};

export default FONTS;

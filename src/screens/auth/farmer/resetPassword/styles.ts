// core
import {StyleSheet} from 'react-native';
import {COLORS} from '../../../../themes';

export const styles = StyleSheet.create({
  appLogoContainer: {alignItems: 'center'},
  headerContainer: {
    flex: 1,
    paddingTop: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bodyContainer: {flex: 1, padding: 20},
  bodyContentContainer: {flexGrow: 1, paddingBottom: 20},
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
    marginBottom:20
  },
  spacer_1: {marginTop: 10},
  spacer_2: {marginTop: 30},
  backButton: {position: 'absolute', top: 50, left: 25},
});

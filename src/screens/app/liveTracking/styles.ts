import { StyleSheet } from 'react-native';
import { moderateScale } from 'react-native-size-matters';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: moderateScale(16),
  },
  mapCard: {
    backgroundColor: '#E2E8F0',
    borderRadius: moderateScale(18),
    height: '52%',
    minHeight: moderateScale(300),
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
});

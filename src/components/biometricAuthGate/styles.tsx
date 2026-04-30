import {Dimensions, Platform, StyleSheet} from 'react-native';
const {width} = Dimensions.get('window');
export const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor:
      Platform.OS === 'android' ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.4)',
  },
  modal: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 16,
    padding: 24,
    width: width * 0.8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 16,
  },
  buttons: {
    width: '100%',
    marginTop: 10,
    gap: 12,
  },
});

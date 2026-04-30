import ReactNativeBiometrics, {BiometryTypes} from 'react-native-biometrics';
const rnBiometrics = new ReactNativeBiometrics({
  allowDeviceCredentials: true,
});

export const checkBiometricAvailability = async () => {
  try {
    const {available, biometryType} = await rnBiometrics.isSensorAvailable();

    if (available && biometryType === BiometryTypes.TouchID) {
      console.log('TouchID is supported');
      return 'TouchID';
    } else if (available && biometryType === BiometryTypes.FaceID) {
      console.log('FaceID is supported');
      return 'FaceID';
    } else if (available && biometryType === BiometryTypes.Biometrics) {
      console.log('Biometrics (generic) is supported');
      return 'Biometrics';
    } else {
      console.log('Biometrics not supported');
      return null;
    }
  } catch (error) {
    console.error('Error checking biometric availability:', error);
    return null;
  }
};


export const enableBiometricsAppLock = async (msg: string) => {
  try {
    const {available} = await rnBiometrics.isSensorAvailable();
    if (!available) {
      console.warn('Biometrics not available');
      return false;
    }

    const result = await rnBiometrics.simplePrompt({
      promptMessage: 'Verify Fingerprint',
      fallbackPromptMessage: 'Please enter passcode',
      cancelButtonText: 'Close',
    });
    if (result.success) {
      return result.success;
      // User successfully authenticated
    } else {
      return false;
      // User failed to authenticate
    }
  } catch (error) {
    console.error('Authentication error: ', error);

    return false;
  }
};

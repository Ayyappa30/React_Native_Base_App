import React, {useCallback, useEffect, useRef, useState} from 'react';
import {AppState, Text, View} from 'react-native';
import ReactNativeBiometrics from 'react-native-biometrics';
import {useAppSelector} from '../../redux/hooks';
import Button from '../button';
import {styles} from './styles';
const rnBiometrics = new ReactNativeBiometrics({
  allowDeviceCredentials: true,
});
type Props = {};

const BioMetricAuthGate = (props: Props) => {
  const {isAppLockEnabled} = useAppSelector(state => state.common);
  const [authFailed, setAuthFailed] = useState(false);
  const appState = useRef(AppState.currentState);
  const hasAuthenticated = useRef(false);

  const authenticate = useCallback(async () => {
    try {
      const {available} = await rnBiometrics.isSensorAvailable();
      if (!available) {
        console.warn('Biometrics not available');
        return false;
      }

      const result = await rnBiometrics.simplePrompt({
        promptMessage: 'Please enter passcode',
        fallbackPromptMessage: 'Enter Passcode',
        cancelButtonText: 'Close',
      });

      if (result.success) {
        hasAuthenticated.current = true;
        setAuthFailed(false);
        return true;
      } else {
        setAuthFailed(true);
        return false;
      }
    } catch (error) {
      console.error('Authentication error: ', error);
      setAuthFailed(true);
      return false;
    }
  }, []);
  useEffect(() => {
    if (isAppLockEnabled) {
      authenticate(); // Initial auth
    }

    const subscription = AppState.addEventListener('change', nextAppState => {
      if (
        appState.current?.match(/inactive|background/) &&
        nextAppState === 'active' &&
        isAppLockEnabled &&
        !hasAuthenticated.current &&
        !authFailed
      ) {
        authenticate();
      }

      if (nextAppState === 'background' || nextAppState === 'inactive') {
        hasAuthenticated.current = false; // reset on background
      }

      appState.current = nextAppState;
    });
  }, [isAppLockEnabled]);

  if (!isAppLockEnabled || !authFailed) return null;
  return (
    <View style={styles.overlay}>
      <View style={styles.backdrop} />
      <View style={styles.modal}>
        <Text style={styles.title}>Authentication Failed</Text>
        <Text style={styles.subtitle}>Please authenticate to use the app.</Text>
        <View style={styles.buttons}>
          <Button label="Retry" onPress={authenticate} />
          {/* <Button title="Exit" onPress={handleExit} color="red" /> */}
        </View>
      </View>
    </View>
  );
};

export default BioMetricAuthGate;

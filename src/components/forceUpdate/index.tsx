import React, {useMemo, useState} from 'react';
import {Linking, Platform, Text, View} from 'react-native';

import Button from '../button';
import CrazyModal from '../crazyModal';
import {styles} from './styles';

interface ForceUpdateProps {
  visible: boolean;
  title?: string;
  message?: string;
  updateButtonLabel?: string;
  iosStoreUrl?: string;
  androidStoreUrl?: string;
  fallbackStoreUrl?: string;
  onBeforeUpdatePress?: () => void;
  onOpenStoreFailed?: (error: unknown) => void;
}

const ForceUpdate: React.FC<ForceUpdateProps> = ({
  visible,
  title = 'Update Required',
  message = 'A new version of the app is available. Please update to continue.',
  updateButtonLabel = 'Update Now',
  iosStoreUrl,
  androidStoreUrl,
  fallbackStoreUrl,
  onBeforeUpdatePress,
  onOpenStoreFailed,
}) => {
  const [loading, setLoading] = useState(false);

  const targetStoreUrl = useMemo(() => {
    if (Platform.OS === 'ios') return iosStoreUrl || fallbackStoreUrl;
    return androidStoreUrl || fallbackStoreUrl;
  }, [androidStoreUrl, fallbackStoreUrl, iosStoreUrl]);

  const openStore = async () => {
    try {
      setLoading(true);
      onBeforeUpdatePress?.();

      if (!targetStoreUrl) {
        throw new Error('Store URL is missing');
      }

      const supported = await Linking.canOpenURL(targetStoreUrl);

      if (!supported) {
        throw new Error(`Unable to open URL: ${targetStoreUrl}`);
      }

      await Linking.openURL(targetStoreUrl);
    } catch (error) {
      onOpenStoreFailed?.(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <CrazyModal
      isVisible={visible}
      disableScroll
      modalContainerStyle={styles.modalContainer}>
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>

        <View style={styles.buttonContainer}>
          <Button
            label={updateButtonLabel}
            loader={loading}
            onPress={openStore}
            buttonStyle={styles.button}
          />
        </View>
      </View>
    </CrazyModal>
  );
};

export default ForceUpdate;

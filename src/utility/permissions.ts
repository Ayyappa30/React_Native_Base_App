import { Alert, Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import {
  check,
  openSettings,
  Permission,
  PERMISSIONS,
  request,
  RESULTS,
} from 'react-native-permissions';

function handleBlockedPermissionAlert(message: string): void {
  Alert.alert('Permission blocked', message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Open Settings', onPress: () => openSettings },
  ]);
}

async function handlePermission(
  permission: Permission,
  message: string,
): Promise<boolean> {
  const status = await check(permission);

  if (status === RESULTS.GRANTED) {
    return true;
  }

  if (status === RESULTS.BLOCKED) {
    handleBlockedPermissionAlert(message);
    return false;
  }

  const requestStatus = await request(permission);

  if (requestStatus === RESULTS.GRANTED) {
    return true;
  }

  if (requestStatus === RESULTS.BLOCKED) {
    handleBlockedPermissionAlert(message);
  }

  return false;
}

export async function checkAppPermission(): Promise<boolean> {
  if (Platform.OS === 'android') {
    const androidVersion = await DeviceInfo.getApiLevel();
    const permissionsToCheck: Permission[] =
      androidVersion >= 33
        ? [
            // PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
            // PERMISSIONS.ANDROID.READ_MEDIA_VIDEO,
          ]
        : [PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE];

    for (const permission of permissionsToCheck) {
      const success = await handlePermission(
        permission,
        'Some permissions are blocked. Please enable them from settings.',
      );
      if (!success) {
        return false;
      }
    }

    return true;
  }

  if (Platform.OS === 'ios') {
    return handlePermission(
      PERMISSIONS.IOS.PHOTO_LIBRARY,
      'Photo library permission is blocked. Please enable it from settings.',
    );
  }

  return true;
}

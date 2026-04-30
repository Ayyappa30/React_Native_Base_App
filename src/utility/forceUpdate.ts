import VersionCheck from 'react-native-version-check';

export interface ForceUpdateState {
  isNeeded: boolean;
  storeUrl: string;
}

export const checkForceUpdate = async (): Promise<ForceUpdateState> => {
  try {
    const updateNeeded = await VersionCheck.needUpdate();

    if (updateNeeded?.isNeeded) {
      return {
        isNeeded: true,
        storeUrl: updateNeeded.storeUrl || '',
      };
    }

    return {
      isNeeded: false,
      storeUrl: '',
    };
  } catch (error) {
    return {
      isNeeded: false,
      storeUrl: '',
    };
  }
};

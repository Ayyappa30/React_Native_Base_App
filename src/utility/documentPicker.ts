import { pick } from '@react-native-documents/picker';
import { checkAppPermission } from './permissions';

export const documentPicker = async (allowedTypes: string[]) => {
  try {
       const granted = await checkAppPermission();
          if (granted) {
               const [pickResult] = await pick({type: allowedTypes});
    return pickResult;
          } else {
            console.log('Permissions denied');
          }
 
  } catch (err: any) {
    if (err?.message?.includes('User cancelled')) {
      console.warn('User canceled document selection.');
      return null;
    }
    console.error('Error picking document:', err);
    return null;
  }
};

import NetInfo from '@react-native-community/netinfo';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from './styles';

// import NoInternet from '../../assets/svg/internet/noInternet.svg';
// import Retry from '../../assets/svg/internet/retry.svg';

const InternetChecker: React.FC = ({ navigation }: any) => {
  const [isRetry, setIsRetry] = useState(false);
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      console.log('state', state);
      setIsConnected(state?.isConnected);
    });

    return () => unsubscribe();
  }, [isConnected]);

  const buttonOnpress = () => {
    setIsRetry(true);
    setTimeout(() => {
      setIsRetry(false);
      navigation.goBack();
    }, 1000);
  };

  // if(isConnected) {
  //   return null;
  // }

  return (
    <Modal animationType="fade" transparent={true} visible={!isConnected}>
      <View style={styles.container}>
        <View style={styles.box}>
          <Text style={styles.title}>No Internet!</Text>
          <Text>To use this app, turn on mobile data or connect to wifi</Text>
        </View>
      </View>
    </Modal>
  );
};

export default InternetChecker;

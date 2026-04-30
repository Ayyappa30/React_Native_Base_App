import NetInfo from '@react-native-community/netinfo';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

// import NoInternet from '../../assets/svg/internet/noInternet.svg';
// import Retry from '../../assets/svg/internet/retry.svg';

const InternetChecker: React.FC = ({ navigation }: any) => {
  const [isRetry, setIsRetry] = useState(false);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      console.log('state', state);
    });

    return () => unsubscribe();
  }, []);

  const buttonOnpress = () => {
    setIsRetry(true);
    setTimeout(() => {
      setIsRetry(false);
      navigation.goBack();
    }, 1000);
  };

  return (
    <View style={styles.modalContainer}>
      <View style={styles.popup}>
        {/* <NoInternet /> */}
        <Text style={styles.headerText}>No Internet Connection Found</Text>
        <Text style={styles.discription}>
          Please Check your connection or Try again
        </Text>
      </View>
      <TouchableOpacity
        activeOpacity={0.5}
        style={styles.filledButton}
        onPress={buttonOnpress}
      >
        {/* {isRetry ? <ActivityIndicator color="white" /> : <Retry />} */}

        <Text style={styles.textStyle}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );
};

export default InternetChecker;

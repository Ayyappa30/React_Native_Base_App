// core
import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  ScrollView as ScrollViewType,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// styles and themes
import { COLORS, IMAGES } from '../../../../themes';
import { styles } from './styles';

// redux
import { useAppDispatch, useAppSelector } from '../../../../redux/hooks';

// constants

// routes
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '../../../../routes';

// custom component
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import ForceUpdate from '../../../../components/forceUpdate';
import { checkForceUpdate } from '../../../../utility/forceUpdate';

const { width } = Dimensions.get('window');

type Slide = {
  id: number;
  title: string;
  description: string;
  bgImage: any;
  logo: any;
};

const Onboarding: React.FC = () => {
  const scrollViewRef = useRef<ScrollViewType | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showForceUpdate, setShowForceUpdate] = useState(false);
  const [storeUrl, setStoreUrl] = useState('');

  const navigation = useNavigation<NavigationProp>();

  const dispatch = useAppDispatch();

  useEffect(() => {
    const initForceUpdate = async () => {
      const result = await checkForceUpdate();
      if (result.isNeeded) {
        setStoreUrl(result.storeUrl);
        setShowForceUpdate(true);
      }
    };

    initForceUpdate();
  }, []);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  return (
    <View
      style={[
        styles.container,
        { justifyContent: 'center', alignItems: 'center' },
      ]}
    >
      <TouchableOpacity
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          width: '80%',
          height: 30,
          backgroundColor: 'green',
          borderRadius: 16,
          // borderWidth: 1,
          // borderColor: 1,
          shadowOpacity: 1,
          shadowColor: 'black',
          // shadowOffset: 2,
          shadowRadius: 2,
        }}
        onPress={() => {
          navigation.navigate('home');
        }}
      >
        <Text style={{ color: 'white' }}>Go to Home</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Onboarding;

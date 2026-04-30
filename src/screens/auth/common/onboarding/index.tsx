// core
import React, {useEffect, useRef, useState} from 'react';
import {
  Dimensions,
  Image,
  ImageBackground,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  ScrollView as ScrollViewType,
  Text,
  View,
} from 'react-native';

// styles and themes
import {COLORS, IMAGES} from '../../../../themes';
import {styles} from './styles';

// redux
import {useAppDispatch, useAppSelector} from '../../../../redux/hooks';

// constants
import {STRINGS} from '../../../../constants/strings';

// routes
import {useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../../routes';

// custom component
import Svg, {Defs, RadialGradient, Rect, Stop} from 'react-native-svg';
import Button from '../../../../components/button';
import ForceUpdate from '../../../../components/forceUpdate';
import {updateInitialRouteName} from '../../../../redux/slices/authSlice';
import {checkForceUpdate} from '../../../../utility/forceUpdate';

const {width} = Dimensions.get('window');

type Slide = {
  id: number;
  title: string;
  description: string;
  bgImage: any;
  logo: any;
};

const slides: Slide[] = [
  {
    id: 1,
    title: 'Sustainable Harvests for a Greener Tomorrow',
    description:
      'We assist in sustainable palm oil production, ensuring that every harvest not only meets the needs of today but also protects the environment tomorrow',
    bgImage: IMAGES.AppBackgroundImage,
    logo: IMAGES.onboard_1,
  },
  {
    id: 2,
    title: 'Cultivating Sustainability, Nurturing Progress',
    description:
      'We support responsible palm oil farming, ensuring a future where agriculture and nature grow together.',
    bgImage: IMAGES.AppBackgroundImage,
    logo: IMAGES.onboard_2,
  },
  {
    id: 3,
    title: 'Growing Prosperity, Preserving Nature',
    description:
      'Our mission is to promote sustainable palm oil production, protecting ecosystems while enhancing farmer livelihoods.',
    bgImage: IMAGES.AppBackgroundImage,
    logo: IMAGES.onboard_3,
  },
];
const RadialDot = ({size = 30}) => {
  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
      }}>
      <Svg
        height={size}
        width={size}
        viewBox="0 0 100 100"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
        }}>
        <Defs>
          <RadialGradient id="grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <Stop offset="0%" stopColor={COLORS.red_18} stopOpacity="1" />
            <Stop offset="100%" stopColor={COLORS.white} stopOpacity="1" />
          </RadialGradient>
        </Defs>
        <Rect x="0" y="0" width="100" height="100" fill="url(#grad)" />
      </Svg>

      <View style={styles.activeDotInnerDot} />
    </View>
  );
};

const Onboarding: React.FC = () => {
  const scrollViewRef = useRef<ScrollViewType | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showForceUpdate, setShowForceUpdate] = useState(false);
  const [storeUrl, setStoreUrl] = useState('');

  const navigation = useNavigation<NavigationProp>();

  const {role} = useAppSelector(state => state.common);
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
    <View style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.flex1}>
        {slides.map((slide, index) => (
          <ImageBackground
            key={index?.toString()}
            resizeMode="cover"
            source={slide.bgImage}
            style={styles.slide}>
            <View style={styles.bgContainer}>
              <Image style={styles.logo} source={slide.logo} />
            </View>
            <View style={styles.bottomContainer}>
              <ScrollView>
                <View style={styles.footer}>
                  <View style={styles.pagination}>
                    {slides.map((_, i) => (
                      <>
                        {currentIndex === i && styles.activeDot ? (
                          <RadialDot key={i?.toString()} size={19} />
                        ) : (
                          <View key={i?.toString()} style={[styles.dot]} />
                        )}
                      </>
                    ))}
                  </View>
                  <Text style={styles.title}>{slide?.title}</Text>
                  <Text style={styles.description}>{slide?.description}</Text>
                  <Button
                    buttonStyle={styles.loginBtn}
                    label="Login"
                    onPress={() => {
                      if (role === STRINGS.farmer) {
                        dispatch(updateInitialRouteName('login_farmer'));

                        navigation.replace('login_farmer');
                      } else {
                        dispatch(updateInitialRouteName('login_fieldOfficer'));

                        navigation.replace('login_fieldOfficer');
                      }
                    }}
                  />

                  {role === STRINGS.farmer && (
                    <Button
                      type="outlined"
                      label="Create New Account"
                      onPress={() => {
                        dispatch(updateInitialRouteName('signup_farmer'));

                        navigation.replace('signup_farmer');
                      }}
                    />
                  )}
                  {role === STRINGS.farmer && (
                    <Text style={styles.noteText}>
                      Note: App exclusively for farmers without RSPO
                      certification.
                    </Text>
                  )}
                </View>
              </ScrollView>
            </View>
          </ImageBackground>
        ))}
      </ScrollView>
      <ForceUpdate
        visible={showForceUpdate}
        fallbackStoreUrl={storeUrl}
        onOpenStoreFailed={() => {}}
      />
    </View>
  );
};

export default Onboarding;

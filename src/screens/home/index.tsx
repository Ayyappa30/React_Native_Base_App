// core
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  Text,
  View,
} from 'react-native';

import { checkLocationPermission } from '../../utility/permissions';
import { fetchLocation, reverseGeocode } from '../../utility/locationService';
import { documentPicker } from '../../utility/documentPicker';
import { types } from '@react-native-documents/picker';
import { dummyApi } from '../../redux/slices/commonSlice';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import StripePayment from '../../components/stripePayment/StripePayment';

const Home: React.FC<any> = color => {
  console.log('color<><', color.color);
  const dispatch = useAppDispatch();
  const { dummyData, isLoading } = useAppSelector(state => state.common);
  console.log('isLoading', isLoading);
  const [getLocation, setGetLocation] = useState<any>();
  const [loading, setLoading] = useState<any>();
  const latitude = 12.9470105;
  const longitude = 80.1998267;
  const [pickedImage, setPickedImage] = useState<any>({});

  useEffect(() => {
    const funlocation = async () => {
      try {
        const location = await fetchLocation();
        console.log('location', location);
        setGetLocation(location);
      } catch (err) {
        console.log('err', err);
      }
    };
    funlocation();
    // const reverseGeo = async () => {
    //   try {
    //     const address = await reverseGeocode(latitude, longitude);
    //     console.log('locaiton_current', address);
    //   } catch (err) {
    //     console.log('err', err);
    //   }
    // };
    // reverseGeo();
  }, []);

  console.log('locaiton,setLocation', getLocation);

  const handleImageGallery = async () => {
    try {
      const file = await documentPicker([types.allFiles]);
      console.log('documentPicker', file);
      setPickedImage(file);
    } catch (err) {
      console.log('documentPicker error', err);
    }
  };
  const handleDummyApi = async () => {
    try {
      const res = await dispatch(
        dummyApi({
          query: {},
          callBack: () => {},
          errCallBack: () => {},
        }),
      );
      console.log('responseData_API', res?.payload);
    } catch (err) {
      console.log('responseData_API error', err);
    }
  };
  console.log('pickedImage', pickedImage);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size={'large'} color={'blue'} />
      </View>
    );
  }
  return (
    // <BaseContainer
    //   headerChildStyle={{ flex: 0.1 }}
    //   bodyChildrenStyle={{ flex: 0.86 }}
    //   headerChild={<MainHeader navigation={navigation} />}
    //   bodyChildren={
    //     <>
    //       <ScrollView
    //         style={styles.container}
    //         contentContainerStyle={styles.bodyContentContainer}
    //       >
    //         <Text>Hello World!!</Text>
    //       </ScrollView>
    //     </>
    //   }
    // />
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: color.color === 'dark' ? 'black' : 'white',
      }}
    >
      {pickedImage?.uri &&
        (pickedImage?.type.includes('image/jpeg') ||
          pickedImage?.type.includes('image/png')) && (
          <View
            style={{
              width: '90%',
              height: '30%',
              margin: 12,
              padding: 8,
            }}
          >
            <Image
              source={{ uri: pickedImage.uri }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="contain"
            />
          </View>
        )}
      <Pressable
        onPress={() => handleImageGallery()}
        style={{
          borderRadius: 10,
          backgroundColor: 'yellow',
          padding: 10,
          width: '90%',
          alignItems: 'center',
          marginVertical: 12,
        }}
      >
        <Text>pick image</Text>
      </Pressable>
      <Pressable
        onPress={() => handleDummyApi()}
        style={{
          borderRadius: 10,
          backgroundColor: 'blue',
          padding: 10,
          width: '90%',
          alignItems: 'center',
          marginVertical: 12,
        }}
      >
        <Text style={{ color: 'white' }}>API</Text>
      </Pressable>

      <StripePayment
        amount={5000}
        onSuccess={res => console.log('Success', res)}
        onError={err => console.log('Error', err)}
        style={{ width: '90%', backgroundColor: 'red', marginBottom: 15 }}
        textStyle={{ textAlign: 'center' }}
      />

      <FlatList
        data={dummyData}
        keyExtractor={item => String(item?.id)}
        style={{ width: '90%' }}
        contentContainerStyle={{ paddingBottom: 30 }}
        ListEmptyComponent={
          <Text style={{ color: color.color === 'dark' ? 'white' : 'black' }}>
            No data. Tap API button to load.
          </Text>
        }
        renderItem={({ item }) => (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: 10,
              marginBottom: 10,
              borderRadius: 10,
              backgroundColor: color.color === 'dark' ? '#1f1f1f' : '#f2f2f2',
            }}
          >
            <Image
              source={{ uri: item?.avatar }}
              style={{
                width: 48,
                height: 48,
                borderRadius: 24,
                marginRight: 10,
              }}
            />
            <View style={{ flex: 1 }}>
              <Text
                style={{ color: color.color === 'dark' ? 'white' : 'black' }}
              >
                {item?.name}
              </Text>
              <Text style={{ color: color.color === 'dark' ? '#ddd' : '#444' }}>
                ID: {item?.id}
              </Text>
            </View>
            <Text style={{ color: item?.status ? 'green' : 'red' }}>
              {item?.status ? 'Active' : 'Inactive'}
            </Text>
          </View>
        )}
      />
    </View>
  );
};

export default Home;

// core
import React, {useCallback, useState} from 'react';
import {ScrollView, Text, View} from 'react-native';
import {Image as FastImage} from 'react-native';

// styles and themes
import {styles} from './styles';

// routes
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {NavigationProp} from '../../../routes';

// utility
import {formatString, getInitials} from '../../../utility/common';

// redux
import {useAppDispatch} from '../../../redux/hooks';
import {
  resetAuthStates,
  updateInitialRouteName,
} from '../../../redux/slices/authSlice';
import {getProfileRequest} from '../../../redux/slices/commonSlice';
import {resetTraceData} from '../../../redux/slices/main/fieldOfficer/trace/ttpDataSlice';

// svg icons
import Designation from '../../../assets/svg/profile/designation.svg';
import Inbox from '../../../assets/svg/profile/inbox.svg';
import Location from '../../../assets/svg/profile/location.svg';
import Phone from '../../../assets/svg/profile/phone.svg';
import Edit from '../../../assets/svg/training/edit_1.svg';

// custom components
import BaseContainer from '../../../components/baseContainer';
import Button from '../../../components/button';
import {NavigationHeader} from '../../../components/header';
import {showToast} from '../../../components/toastMessage';

const RenderDetails = ({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: string;
}) => {
  return (
    <View style={styles.detailsContainer_1}>
      <View style={styles.labelContainer}>
        {icon}
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={styles.value}>{value || ' -'}</Text>
    </View>
  );
};
const Farmer_Profile: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useAppDispatch();

  // state
  const [userDetails, setUserDetails] = useState<any>(null);

  const getProfileDetails = () => {
    dispatch(
      getProfileRequest({
        data: {},
        async callBack(response: any) {
          setUserDetails(response);
        },
        async errCallBack(response: any) {
          console.log('errr');
        },
      }),
    );
  };

  useFocusEffect(
    useCallback(() => {
      getProfileDetails();
    }, []),
  );

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={
        <NavigationHeader
          title="Profile"
          navigation={navigation}
          rightIcon={<Edit />}
          onRightIconPress={() =>
            navigation.navigate('farmer_editProfile', {
              data: userDetails,
            })
          }
        />
      }
      bodyChildren={
        <View style={{flex: 1}}>
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}>
            <View style={styles.container_1}>
              {/* <View style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
                <TouchableOpacity
                  activeOpacity={0.5}
                  hitSlop={15}
                  onPress={() => navigation.navigate('farmer_editProfile')}>
                  <Edit />
                </TouchableOpacity>
              </View> */}
              <View style={styles.container_2}>
                <View>
                  {userDetails?.profilePicUrl ? (
                    <FastImage
                      source={{
                        uri: userDetails?.profilePicUrl,
                      }}
                      style={styles.profileImage}
                    />
                  ) : (
                    <View style={[styles.profileImage, styles.letterStyle]}>
                      <Text style={styles.letterTxt}>
                        {getInitials(userDetails?.name)}
                      </Text>
                    </View>
                  )}
                </View>

                <View style={styles.nameContainer}>
                  <Text style={styles.name}>
                    {formatString(userDetails?.name)}
                  </Text>
                  <Text style={styles.pillar}>
                    {formatString(userDetails?.roles) || ''}
                  </Text>
                </View>

                <View style={styles.separator} />
              </View>

              <View>
                <View style={styles.detailsContainer}>
                  <RenderDetails
                    icon={<Inbox />}
                    label="Email"
                    value={userDetails?.email}
                  />

                  <RenderDetails
                    icon={<Phone />}
                    label="Contact Number"
                    value={userDetails?.mobile}
                  />

                  <RenderDetails
                    icon={<Designation />}
                    label="IC Number"
                    value={userDetails?.icNumber}
                  />

                  <RenderDetails
                    icon={<Location />}
                    label="Location"
                    value={
                      userDetails?.address
                        ? `${userDetails.address.cityTown?.name ?? '-'}, ${
                            userDetails.address.district?.name ?? '-'
                          }, ${userDetails.address.state?.name ?? '-'}`
                        : '-'
                    }
                  />
                </View>
              </View>
            </View>
          </ScrollView>

          <View style={styles.btnContainer}>
            <Button
              label="Log Out"
              onPress={() => {
                showToast('success', 'Farmer logged out!', '');
                dispatch(updateInitialRouteName('role_selection'));
                dispatch(resetAuthStates(false));
                dispatch(resetTraceData(true));
                navigation.reset({
                  index: 0,
                  routes: [{name: 'role_selection'}],
                });
              }}
            />
          </View>
        </View>
      }
    />
  );
};

export default Farmer_Profile;

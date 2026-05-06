// // core
// import {types} from '@react-native-documents/picker';
// import React, {useEffect, useState} from 'react';
// import {Text, TouchableOpacity, View} from 'react-native';
// import {Image as FastImage} from 'react-native';
// import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

// // styles and themes
// import {COLORS} from '../../../themes';
// import {styles} from './styles';

// // routes
// import {useNavigation, useRoute} from '@react-navigation/native';
// import {Farmer_EditProfileRouteProp, NavigationProp} from '../../../routes';

// // utility
// import {documentPicker} from '../../../utility/documentPicker';

// // redux
// import {useAppDispatch} from '../../../redux/hooks';
// import {
//   getCityTownRequest,
//   getDistrictStateFromLocation,
//   updateProfileRequest,
// } from '../../../redux/slices/commonSlice';
// import {fileUploadRequest} from '../../../redux/slices/main/fieldOfficer/diffusion/eventModuleSlice';

// // svg icons
// import Edit from '../../../assets/svg/training/edit_2.svg';
// import PlaceHolderProfileImg from '../../../assets/svg/training/placeholderProfileImg.svg';

// // custom components
// import BaseContainer from '../../../components/baseContainer';
// import Button from '../../../components/button';
// import CustomDropdown from '../../../components/dropdown';
// import {NavigationHeader} from '../../../components/header';
// import InputField from '../../../components/inputField';
// import {showToast} from '../../../components/toastMessage';

// const Farmer_EditProfile: React.FC = () => {
//   const dispatch = useAppDispatch();
//   const navigation = useNavigation<NavigationProp>();
//   const route = useRoute<Farmer_EditProfileRouteProp>();
//   const userDetails = route?.params?.data;

//   // State
//   const [participantDetails, setParticipantDetails] = useState({
//     image: userDetails?.profilePicUrl ?? '',
//     s3Key: '',
//     name: userDetails?.name ?? '',
//     mobileNo: userDetails?.mobile ?? '',
//     ICNo: userDetails?.icNumber ?? '',
//     location: userDetails?.address?.cityTown?.id ?? '',
//   });
//   const [cityList, setCityList] = useState([]);
//   const [districtId, setDistrictId] = useState();
//   const [stateId, setStateId] = useState();

//   const getStateAndDistrict = (locationName: string) => {
//     dispatch(
//       getDistrictStateFromLocation({
//         data: {
//           locationName,
//         },
//         async callBack(response: any) {
//           if (response?.districtId && response?.stateId) {
//             setDistrictId(response?.districtId);
//             setStateId(response?.stateId);
//           }
//         },

//         async errCallBack(error: any) {
//           console.error('Error fetching location', error);
//         },
//       }),
//     );
//   };

//   const getCityTownValues = () => {
//     dispatch(
//       getCityTownRequest({
//         data: {
//           order: 'ASC',
//           page: 1,
//         },
//         async callBack(response: any) {
//           const cities = response?.data
//             .filter((item: any) => item.activeStatus)
//             .map((item: any) => ({label: item.name, value: item.id}));
//           setCityList(cities);
//           if (userDetails?.address?.cityTown?.id) {
//             const findCityName: any = cities?.find(
//               (item: any) => item?.value == userDetails?.address?.cityTown?.id,
//             );
//             if (findCityName?.value) {
//               getStateAndDistrict(findCityName?.label);
//             }
//           }
//         },

//         async errCallBack(error: any) {
//           console.error('Error fetching modules:', error);
//         },
//       }),
//     );
//   };

//   const pickImage = async () => {
//     try {
//       const pickedFile = await documentPicker([types.images]);
//       if (pickedFile) {
//         const formData = new FormData();
//         formData.append('files', pickedFile);
//         formData.append('duration', 1);

//         dispatch(
//           fileUploadRequest({
//             data: formData,
//             async callBack(response: any) {
//               setParticipantDetails(prev => ({
//                 ...prev,
//                 image: response?.successRes?.[0]?.url,
//                 s3Key: response?.successRes?.[0]?.key,
//               }));
//             },
//             async errCallBack(error: any) {
//               showToast('error', 'File upload failed', '');
//             },
//           }),
//         );
//       }
//     } catch (error) {
//       console.error('Error picking file:', error);
//       showToast('error', 'Error picking file', '');
//     }
//   };

//   const handleSubmit = () => {
//     const payload = {
//       name: participantDetails?.name,
//       mobile: participantDetails?.mobileNo,
//       profilePic: participantDetails?.s3Key,
//       address: {
//         cityTownId: participantDetails?.location,
//         districtId: districtId,
//         stateId: stateId,
//       },
//     };

//     dispatch(
//       updateProfileRequest({
//         data: payload,
//         async callBack(response: any) {
//           showToast('success', response?.message, '');
//           navigation.goBack();
//         },
//         async errCallBack(response: any) {
//           showToast('error', response, '');
//         },
//       }),
//     );
//   };

//   useEffect(() => {
//     getCityTownValues();
//   }, []);

//   return (
//     <BaseContainer
//       headerChildStyle={{flex: 0.1}}
//       bodyChildrenStyle={{flex: 0.86}}
//       headerChild={
//         <NavigationHeader title="Edit Profile" navigation={navigation} />
//       }
//       bodyChildren={
//         <View style={{flex: 1}}>
//           <KeyboardAwareScrollView
//             style={styles.container}
//             contentContainerStyle={styles.bodyContentContainer}
//             extraScrollHeight={0}
//             keyboardShouldPersistTaps="handled"
//             enableOnAndroid={true}>
//             <View>
//               <View style={styles.imageContainer}>
//                 <Text style={styles.labelStyle}>Profile Image</Text>
//                 <View>
//                   {participantDetails?.image ? (
//                     <FastImage
//                       source={{
//                         uri: participantDetails?.image,
//                       }}
//                       style={styles.profileImage_1}
//                     />
//                   ) : (
//                     <View style={styles.profileImage_1}>
//                       <PlaceHolderProfileImg />
//                     </View>
//                   )}
//                   <TouchableOpacity
//                     activeOpacity={0.5}
//                     hitSlop={15}
//                     style={styles.editIconContainer}
//                     onPress={() => pickImage()}>
//                     <Edit />
//                   </TouchableOpacity>
//                 </View>
//               </View>
//               <InputField
//                 label="Name"
//                 isRequired
//                 placeholder="Name"
//                 placeholderTextColor={COLORS.gray_1}
//                 value={participantDetails?.name}
//                 editable={false}
//               />

//               <InputField
//                 label="Contact Number"
//                 isRequired
//                 keyboardType="numeric"
//                 placeholder="Contact Number"
//                 placeholderTextColor={COLORS.gray_1}
//                 value={participantDetails?.mobileNo}
//                 editable={false}
//               />

//               <InputField
//                 label="IC Number"
//                 isRequired
//                 keyboardType="numeric"
//                 placeholder="IC Number"
//                 placeholderTextColor={COLORS.gray_1}
//                 value={participantDetails?.ICNo}
//                 editable={false}
//               />

//               <CustomDropdown
//                 label="Location"
//                 placeholder="Select Location"
//                 data={cityList}
//                 search
//                 value={participantDetails?.location}
//                 onChange={item => {
//                   setParticipantDetails(prev => ({
//                     ...prev,
//                     location: item?.value,
//                   }));
//                   getStateAndDistrict(item?.label);
//                 }}
//                 iconStyle={{tintColor: COLORS.green_1}}
//               />
//             </View>
//           </KeyboardAwareScrollView>
//           <View style={styles.btnContainer}>
//             <Button label="Submit" onPress={() => handleSubmit()} />
//           </View>
//         </View>
//       }
//     />
//   );
// };

// export default Farmer_EditProfile;

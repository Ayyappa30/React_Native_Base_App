// import { FormikErrors, FormikProps } from 'formik';
// import { ObjectSchema } from 'yup';
// import {
//   FarmDetailsType,
//   FarmerDetailsType,
//   FFBDetailsType,
//   FormType,
//   LabourDetailsType,
// } from '../screens/main/common/traceToPlantation/types';
// type FarmDetailsTypeKey = keyof FarmDetailsType;

// const deepMerge = (target: any, source: any): any => {
//   const output = { ...target };
//   for (const key in source) {
//     if (
//       source[key] &&
//       typeof source[key] === 'object' &&
//       !Array.isArray(source[key])
//     ) {
//       output[key] = deepMerge(target[key] ?? {}, source[key]);
//     } else {
//       output[key] = source[key];
//     }
//   }
//   return output;
// };

// const markFieldsTouched = (obj: any): any => {
//   if (Array.isArray(obj)) {
//     return obj.map(item => markFieldsTouched(item));
//   } else if (obj !== null && typeof obj === 'object') {
//     const touchedObj: any = {};
//     for (const key of Object.keys(obj)) {
//       touchedObj[key] = markFieldsTouched(obj[key]);
//     }
//     return touchedObj;
//   } else {
//     return true;
//   }
// };

// export const handleValidationForFarmerDetails = async <
//   K extends keyof FarmerDetailsType,
// >(
//   formik: FormikProps<FormType>,
//   validationSchema: ObjectSchema<any>,
//   key: K,
// ): Promise<boolean> => {
//   try {
//     await validationSchema.validate(formik.values.farmerDetails[key], {
//       abortEarly: false,
//     });

//     const newErrors = { ...formik.errors };
//     if (newErrors?.farmerDetails?.[key]) {
//       delete newErrors.farmerDetails[key];
//       formik.setErrors(newErrors);
//     }

//     return true; //  true means no errors
//   } catch (err: any) {
//     const sectionErrors = err.inner.reduce((acc: any, fieldError: any) => {
//       acc.farmerDetails ??= {};
//       acc.farmerDetails[key] ??= {};
//       acc.farmerDetails[key][fieldError.path] = fieldError.message;
//       return acc;
//     }, {});

//     const sectionTouched = Object.keys(formik.values.farmerDetails[key]).reduce(
//       (acc: any, fieldName: string) => {
//         acc.farmerDetails ??= {};
//         acc.farmerDetails[key] ??= {};
//         acc.farmerDetails[key][fieldName] = true;
//         return acc;
//       },
//       {},
//     );

//     const mergedTouched = deepMerge(formik.touched, sectionTouched);
//     const mergedErrors = deepMerge(formik.errors, sectionErrors);

//     formik.setErrors(mergedErrors);
//     formik.setTouched(mergedTouched);

//     return false; //  false means there are errors
//   }
// };

// const buildTouched = (obj: any): any => {
//   if (obj && typeof obj === 'object' && !Array.isArray(obj)) {
//     return Object.keys(obj).reduce((acc, key) => {
//       acc[key] = buildTouched(obj[key]);
//       return acc;
//     }, {} as any);
//   }
//   return true;
// };

// export const handleValidationForFarmDetailsSection = async <
//   K extends FarmDetailsTypeKey,
// >(
//   formik: FormikProps<FormType>,
//   validationSchema: ObjectSchema<any>,
//   index: number,
//   key: K,
// ): Promise<boolean> => {
//   try {
//     await validationSchema.validate(formik.values.farmDetails[index][key], {
//       abortEarly: false,
//     });

//     // Clear specific errors for this section
//     const newErrors = { ...formik.errors };

//     if (
//       Array.isArray(newErrors.farmDetails) &&
//       newErrors.farmDetails[index] &&
//       typeof newErrors.farmDetails[index] === 'object' &&
//       newErrors.farmDetails[index][key]
//     ) {
//       delete newErrors.farmDetails[index][key];
//       formik.setErrors(newErrors);
//     }

//     return true;
//   } catch (err: any) {
//     const sectionErrors = err.inner.reduce((acc: any, fieldError: any) => {
//       acc.farmDetails ??= [];
//       acc.farmDetails[index] = {
//         ...(acc.farmDetails[index] ?? {}),
//         [key]: {
//           ...(acc.farmDetails[index]?.[key] ?? {}),
//           [fieldError.path]: fieldError.message,
//         },
//       };
//       return acc;
//     }, {});

//     const sectionTouched: any = {
//       farmDetails: [],
//     };
//     sectionTouched.farmDetails[index] = {
//       [key]: buildTouched(formik.values.farmDetails[index]?.[key] || {}),
//     };

//     const mergedTouched = deepMerge(formik.touched, sectionTouched);
//     const mergedErrors = deepMerge(formik.errors, sectionErrors);

//     formik.setErrors(mergedErrors);
//     formik.setTouched(mergedTouched);

//     return false;
//   }
// };

// export const handleValidationForLabourDetailsItem = async (
//   formik: FormikProps<FormType>,
//   validationSchema: ObjectSchema<any>,
//   index: number,
// ): Promise<boolean> => {
//   try {
//     await validationSchema.validate(formik.values.labourDetails[index], {
//       abortEarly: false,
//     });

//     // Clear errors for this labourDetails index
//     const newErrors = { ...formik.errors };
//     const typedErrors =
//       newErrors.labourDetails as FormikErrors<LabourDetailsType>[];

//     if (Array.isArray(typedErrors) && typedErrors[index]) {
//       const updatedErrors = typedErrors.slice(0, index).concat(typedErrors.slice(index + 1));
//       formik.setErrors({ ...formik.errors, labourDetails: updatedErrors });
//     }

//     return true;
//   } catch (err: any) {
//     const sectionErrors = err.inner.reduce((acc: any, fieldError: any) => {
//       acc.labourDetails ??= [];
//       acc.labourDetails[index] = {
//         ...(acc.labourDetails[index] ?? {}),
//         [fieldError.path]: fieldError.message,
//       };
//       return acc;
//     }, {});

//     const touchedArray: any[] = [];
//     touchedArray[index] = markFieldsTouched(formik.values.labourDetails[index]);

//     const sectionTouched = {
//       labourDetails: touchedArray,
//     };

//     const mergedErrors = deepMerge(formik.errors, sectionErrors);
//     const mergedTouched = deepMerge(formik.touched, sectionTouched);

//     formik.setErrors(mergedErrors);
//     formik.setTouched(mergedTouched);

//     return false;
//   }
// };

// export const handleValidationForFFBDetailsItem = async (
//   formik: FormikProps<FormType>,
//   validationSchema: ObjectSchema<any>,
//   index: number,
// ): Promise<boolean> => {
//   try {
//     await validationSchema.validate(formik.values.ffbDetails[index], {
//       abortEarly: false,
//     });

//     const newErrors = { ...formik.errors };
//     const typedErrors = newErrors.ffbDetails as FormikErrors<FFBDetailsType>[];

//     if (Array.isArray(typedErrors) && typedErrors[index]) {
//       const updatedErrors = typedErrors.slice(0, index).concat(typedErrors.slice(index + 1));
//       formik.setErrors({ ...formik.errors, ffbDetails: updatedErrors });
//     }

//     return true;
//   } catch (err: any) {
//     const sectionErrors = err.inner.reduce((acc: any, fieldError: any) => {
//       acc.ffbDetails ??= [];
//       acc.ffbDetails[index] = {
//         ...(acc.ffbDetails[index] ?? {}),
//         [fieldError.path]: fieldError.message,
//       };
//       return acc;
//     }, {});

//     const touchedArray: any[] = [];
//     touchedArray[index] = markFieldsTouched(formik.values.ffbDetails[index]);

//     const sectionTouched = {
//       ffbDetails: touchedArray,
//     };

//     const mergedErrors = deepMerge(formik.errors, sectionErrors);
//     const mergedTouched = deepMerge(formik.touched, sectionTouched);

//     formik.setErrors(mergedErrors);
//     formik.setTouched(mergedTouched);

//     return false;
//   }
// };

// export const transformedFarmDetails = (backEndData: any[]) => {
//   return backEndData.map(item => ({
//     farmID: item?.farmID ?? '',
//     farmIDFromBE: item?.id?.toString() ?? '',

//     managementDetails: {
//       typeofFarmManagement:
//         item?.farmManagementDetails?.typeofFarmManagement ?? '',
//       managerName: item?.farmManagementDetails?.managerName ?? '',
//       managerContactNumber:
//         item?.farmManagementDetails?.managerContactNumber ?? '',
//       trusteeName: item?.farmManagementDetails?.trusteeName ?? '',
//       trusteeContactNumber:
//         item?.farmManagementDetails?.trusteeContactNumber ?? '',
//     },

//     ownershipDetails: {
//       landOwnerDetails: Array.isArray(item?.ownershipDetails?.landOwnerDetails)
//         ? item?.ownershipDetails.landOwnerDetails.map((owner: any) => ({
//           landOwnerName: owner.landOwnerName ?? '',
//           landDivision: owner.landDivision ?? '',
//         }))
//         : [{ landOwnerName: '', landDivision: '' }],
//       // Extract nested ternary to a variable
//       isFarmerClaimTheOwnership: (() => {
//         if (item?.ownershipDetails?.isFarmerClaimTheOwnership === true) {
//           return '1';
//         } else if (item?.ownershipDetails?.isFarmerClaimTheOwnership === false) {
//           return '2';
//         } else {
//           return '';
//         }
//       })(),

//       typeOfOwnership: item?.ownershipDetails?.typeOfOwnership ?? '',
//       doesFarmerHaveClearProofOfOwnership: (() => {
//         if (item?.ownershipDetails?.doesFarmerHaveClearProofOfOwnership === true) {
//           return '1';
//         } else if (item?.ownershipDetails?.doesFarmerHaveClearProofOfOwnership === false) {
//           return '2';
//         } else {
//           return '';
//         }
//       })(),
//     },

//     farm: {
//       lotNumber: item?.lotNumber ?? '',
//       farmAddress: {
//         building: '',
//         street: item?.farmAddress?.street ?? '',
//         cityTownId: item?.farmAddress?.cityTown?.id ?? '',
//         districtId: item?.farmAddress?.district?.id ?? '',
//         stateId: item?.farmAddress?.state?.id ?? '',
//         stateName: item?.farmAddress?.state?.name ?? '',
//         districtName: item?.farmAddress?.district?.name,
//       },
//       farm1Group: item?.farm1Group ?? '',
//       collectionCenterName: item?.collectionCenterName ?? '',
//       collectionCenterId: item?.collectionCenterId ?? '',
//       doThisFamerStillSuppliestheCollectionCenter:
//         item?.doThisFamerStillSuppliestheCollectionCenter ?? '',
//       landTitleArea: item?.landTitleArea ?? '',
//       registeredArea: item?.registeredArea ?? '',
//       statusOfLandUseInLandTitle: item?.statusOfLandUseInLandTitle ?? '',
//       yearOfRegistered: item?.yearOfRegistered ?? '',
//       entranceCoOrdinateLatitude: item?.entranceCoOrdinateLatitude ?? '',
//       entranceCoOrdinateLongitude: item?.entranceCoOrdinateLongitude ?? '',
//       kmlshapeFileAvailability: item?.kmlshapeFileAvailability ?? '',
//       firstYearLandDevelopment: item?.firstYearLandDevelopment ?? '',
//       previousPlanting: item?.previousPlanting ?? '',
//       historyUseOfFire: item?.historyUseOfFire ?? '',
//       firstYearOfPlantedOilPalm: item?.firstYearOfPlantedOilPalm ?? '',
//       firstYearPlanting: item.firstYearPlanting ?? '',
//       historyUseOfBannedChemical: item?.historyUseOfBannedChemical ?? '',
//       typeOfChemicalUsed: item?.typeOfChemicalUsed ?? '',
//       topography: item?.topography ?? '',
//       typeOfSoilDesktopAssesment: item?.typeOfSoilDesktopAssesment ?? '',
//       typeOfSoilFieldAssessment: item?.typeOfSoilFieldAssessment ?? '',
//       hcvStatus: item?.hcvStatus ?? '',
//       typeOfHcv: item?.typeOfHcv ?? '',
//       status: item?.status ?? 'draft',
//       remarks: item?.remarks ?? '',
//       documentStatus: item?.documentStatus ?? 'partially_completed',
//     },

//     certificationDetails: {
//       mpobLicenseStatus: item?.certificationDetails?.mpobLicenseStatus ?? '',
//       mpobRegisteredName: item?.certificationDetails?.mpobRegisteredName ?? '',
//       mpobLicenseNumber: item?.certificationDetails?.mpobLicenseNumber ?? '',
//       mpobExpiryDate: item?.certificationDetails?.mpobExpiryDate ?? '',
//       mspoCertificationStatus:
//         item?.certificationDetails?.mspoCertificationStatus ?? '',
//       mspoSocArea: item?.certificationDetails?.mspoSocArea ?? '',
//       mspoCertificationNumber:
//         item?.certificationDetails?.mspoCertificationNumber ?? '',
//       mspoRegisteredName: item?.certificationDetails?.mspoRegisteredName ?? '',
//       mspoExpiryDate: item?.certificationDetails?.mspoExpiryDate ?? '',
//       rspoCertificationStatus:
//         item?.certificationDetails?.rspoCertificationStatus ?? '',
//       rspoRegisteredName: item?.certificationDetails?.rspoRegisteredName ?? '',
//       rspoLicenseNumber: item?.certificationDetails?.rspoLicenseNumber ?? '',
//       rspoExpiryDate: item?.certificationDetails?.rspoExpiryDate ?? '',
//       activeStatus: item?.certificationDetails?.activeStatus ?? true,
//     },
//   }));
// };
// export const transformLabourDetails = (farmData: any[]) => {
//   return farmData.map(farm => {
//     const transformedLabours =
//       Array.isArray(farm?.labourDetails) && farm?.labourDetails?.length > 0
//         ? [
//           {
//             farmID: farm?.farmID ?? '', // Leave this blank intentionally
//             farmIDFromBE: farm?.id ?? '',
//             // Extract nested ternary to a variable
//             isLabourUsedOnthePlot: (() => {
//               if (farm?.labourDetails[0]?.isLabourUsedOnthePlot === true) {
//                 return 'yes';
//               } else if (farm?.labourDetails[0]?.isLabourUsedOnthePlot === false) {
//                 return 'no';
//               } else {
//                 return '';
//               }
//             })(),
//             noOfLabour: farm.labourDetails[0]?.noOfLabour?.toString() ?? '',
//             labourDetails: !farm?.labourDetails[0]?.isLabourUsedOnthePlot
//               ? []
//               : farm?.labourDetails.map((ld: any) => ({
//                 id: ld?.id ?? '',
//                 labourName: ld?.labourName ?? '',
//                 gender: ld?.gender ?? '',
//                 countryOfOrigin: ld?.countryOfOrigin ?? '',
//                 typeOfWork: ld?.typeOfWork ?? '',
//                 typeOfLabour: ld?.typeOfLabour ?? '',
//                 statusOfWorkPermitAvailability:
//                   ld?.statusOfWorkPermitAvailability ?? '',
//               })),
//           },
//         ]
//         : [
//           {
//             farmID: farm?.farmID ?? '',
//             farmIDFromBE: farm?.id ?? '',
//             isLabourUsedOnthePlot: '',
//             noOfLabour: '',
//             labourDetails: [],
//           },
//         ];

//     return transformedLabours[0]; // if you need flat structure
//   });
// };

// export const transformFfbDetailsFromBE = (farms: any[]) => {
//   return farms.map(farm => {
//     const entries =
//       farm?.ffbDetails && farm?.ffbDetails?.length > 0
//         ? farm?.ffbDetails?.map((entry: any) => {
//           const transformedEntry: any = {
//             ffpDeliveryDate: entry?.ffpDeliveryDate ?? '',
//             ffpProductionVolume: entry?.ffpProductionVolume ?? '',
//             status: entry?.status ?? 'draft',
//           };

//           if (entry?.id !== undefined) {
//             transformedEntry.id = entry?.id;
//           }

//           return transformedEntry;
//         })
//         : [
//           {
//             ffpDeliveryDate: '',
//             ffpProductionVolume: '',
//             status: 'draft',
//           },
//         ];

//     return {
//       farmID: farm?.farmID,
//       farmIDFromBE: farm?.id ?? '',
//       entries,
//     };
//   });
// };


// export const transformDocumentsBEDataToInitial = (BEresponse: any[], nationalIdDocument?: any, isFarmer?: boolean, isCC?: boolean) => {

//   const formatAttachment = (item: any) => ({
//     attachementLink: item?.attachementLink ?? '',
//     attachementName: item?.attachementName ?? '',
//     fileType: item?.fileType ?? '',
//     id: item.id ?? 0,
//     disabled: isCC || (item?.attachementLink && isFarmer),
//     ...(item.labourid ? { labourid: item.labourid } : {})
//   });

//   const farmDocuments = BEresponse.map(farm => {

//     return {
//       farmId: farm.farmID ?? null,
//       farmCode: farm.farmID ?? '',

//       landTitleDocument: farm?.farmDocument?.[0]?.landTitleDocument
//         ? formatAttachment(farm?.farmDocument?.[0]?.landTitleDocument)
//         : {
//           attachementLink: '',
//           attachementName: '',
//           fileType: '',
//           disabled: isCC || false,
//         },

//       supportingDocument: Array.isArray(
//         farm?.farmDocument?.[0]?.supportingDocument,
//       )
//         ? farm?.farmDocument?.[0]?.supportingDocument.map(formatAttachment)
//         : [
//           {
//             attachementLink: '',
//             attachementName: '',
//             fileType: '',
//             disabled: isCC || false,
//           },
//         ],

//       labourDocuments: Array.isArray(farm?.labourDetails)
//         ? farm?.labourDetails.map(formatAttachment)
//         : [
//           {
//             attachementLink: '',
//             attachementName: '',
//             fileType: '',
//             disabled: isCC || false,
//           },
//         ],

//       ffbDocuments: farm?.farmDocument?.[0]?.ffbDocument
//         ? formatAttachment(farm?.farmDocument?.[0]?.ffbDocument)
//         : {
//           attachementLink: '',
//           attachementName: '',
//           fileType: '',
//           disabled: isCC || false,
//         },

//         // ffbDocuments: Array.isArray(farm?.ffbDetails)
//         // ? farm?.ffbDetails.map(formatAttachment)
//         // : [
//         //   {
//         //     attachementLink: '',
//         //     attachementName: '',
//         //     fileType: '',
//         //     disabled: isCC || false,
//         //   },
//         // ],
//     };
//   });
//   let nationalIdDocuments = {
//     attachementLink: '',
//     attachementName: '',
//     fileType: '',
//     disabled: isCC || false,
//   };
//   if (nationalIdDocument?.nationalIdDocument?.attachementLink) {
//     nationalIdDocuments = {
//       attachementLink: nationalIdDocument?.nationalIdDocument?.attachementLink,
//       attachementName: nationalIdDocument?.nationalIdDocument?.attachementName,
//       fileType: nationalIdDocument?.nationalIdDocument?.fileType,
//       disabled: isCC || nationalIdDocument?.nationalIdDocument?.attachementLink && isFarmer
//     }
//   }

//   return {
//     nationalIdDocument: nationalIdDocuments,
//     farmDocuments,
//   };
// };
// export const extractFileType = (mimeType: string = ''): string => {
//   const parts = mimeType.split('/');
//   return parts.length > 1 ? parts[1] : mimeType;
// };
// export const mapMyPayloadToRequiredPayload = (mypayload: any) => {
//   const formatAttachment = (item: any) => {
//     return {
//       attachementName: item?.attachementName ?? '',
//       attachementLink: item?.attachementLink,
//       fileType: extractFileType(item?.fileType).toLowerCase() ?? '',
//       duration: 0,
//       id: item.id ?? 0,
//       ...(item.labourid ? { labourid: item.labourid } : {}),
//     };
//   };
//   type FileDocument = {
//     attachementLink: string;
//     attachementName: string;
//     fileType: string;
//     disabled: boolean;
//   };
//   const formatArray = (arr: any[]) => {
//     if (!Array.isArray(arr)) return null;
//     const formatted = arr.map(formatAttachment).filter(item => item !== null);
//     return formatted.length > 0 ? formatted : null;
//   };

//   return {
//     farmerDocument: {
//       nationalIdDocument: null as FileDocument | null,
//       otherDocuments: null,
//     },
//     farmDocuments: [
//       {
//         farmId: mypayload.farmCode,
//         landTitleDocument: formatAttachment(mypayload.landTitleDocument),
//         supportingDocument: formatArray(mypayload.supportingDocument),
//         labourDocument: formatArray(mypayload.labourDocuments),
//         ffbDocument: formatAttachment(mypayload.ffbDocuments),
//       },
//     ],
//     // labourDocument: {
//     //   labourDocument: formatArray(mypayload.labourDocuments),
//     // },
//     // ffbDocument: {
//     //   ffbDocument: formatAttachment(mypayload.ffbDocuments),
//     // },
//     // farmOtherDocuments: null,
//     // farmId: mypayload.farmId || 0,
//   };
// };


// export function mergeLabourDetailsByFarmID(
//   offlineData: LabourDetailsType[],
//   onlineData: LabourDetailsType[],
// ): LabourDetailsType[] {
//   const hasNonEmptyValues = (labour: any) =>
//     Object.values(labour).some(value => value && value !== '');

//   const merged: LabourDetailsType[] = [];
//   const handledFarmIDs = new Set<string>();

//   // Merge items with the same farmID
//   offlineData.forEach(offlineItem => {
//     const onlineItem = onlineData.find(
//       on => on?.farmID === offlineItem?.farmID,
//     );

//     if (offlineItem?.farmID && onlineItem) {
//       handledFarmIDs?.add(offlineItem?.farmID);

//       const mergedNested = [
//         ...(Array.isArray(onlineItem?.labourDetails) ? onlineItem.labourDetails : []),
//         ...(offlineItem && Array.isArray(offlineItem.labourDetails)
//           ? offlineItem.labourDetails.filter(
//             off =>
//               hasNonEmptyValues(off) &&
//               !(
//                 Array.isArray(onlineItem?.labourDetails) &&
//                 onlineItem.labourDetails.some(
//                   on => JSON.stringify(on) === JSON.stringify(off),
//                 )
//               ),
//           )
//           : []),
//       ];

//       merged.push({
//         ...onlineItem,
//         labourDetails: mergedNested,
//       });
//     } else if (!offlineItem.farmID) {
//       // Keep offline items without farmID
//       merged.push(offlineItem);
//     } else {
//       // No matching online item, just keep the offline one
//       merged.push(offlineItem);
//     }
//   });

//   // Add online-only entries
//   onlineData.forEach(onlineItem => {
//     if (!handledFarmIDs.has(onlineItem?.farmID)) {
//       merged.push(onlineItem);
//     }
//   });

//   return merged;
// }


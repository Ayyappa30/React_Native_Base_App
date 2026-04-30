// core
import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {FlatList, ScrollView, Text, TouchableOpacity, View} from 'react-native';

// navigations
import {DrawerScreenProps} from '@react-navigation/drawer';

// styles and themes
import {COLORS, FONTS} from '../../themes';
import {styles} from './styles';

// svg icons
import Close from '../../assets/svg/common/close.svg';
import Events from '../../assets/svg/dashboard/event.svg';
import Farmer from '../../assets/svg/dashboard/farmers.svg';
import Participants from '../../assets/svg/dashboard/participants.svg';
import Calendar1 from '../../assets/svg/event/calendar_1.svg';

// custom components
import {ActivityIndicator} from 'react-native-paper';
import BaseContainer from '../../components/baseContainer';
import Button from '../../components/button';
import CrazyModal from '../../components/crazyModal';
import CustomDateTimePicker from '../../components/customDatePicker';
import CustomDropdown from '../../components/dropdown';
import {MainHeader} from '../../components/header';
import {useAppDispatch} from '../../redux/hooks';
import {getDashboardData} from '../../redux/slices/main/fieldOfficer/diffusion/dashboard/dashboard';

interface CustomChartProps {
  label: string;
  data: any;
  details: {value: string; color: string}[];
  type: string;
}

const Home: React.FC<DrawerScreenProps<any>> = ({navigation}) => {
  //dummy data
  const filterOptions = [
    {label: '3 Months', value: '3M'},
    {label: '6 Months', value: '6M'},
    {label: '1 Year', value: '1Y'},
    {label: 'Custom', value: 'custom'},
  ];

  const [filterQurey, setFilterQurey] = useState<string | null>('3M');
  const [showCharts, setShowCharts] = useState(false);
  const [data, setData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCustomFilter, setIsCustomFilter] = useState<boolean>(false);
  const [selectedFromDate, setSelectedFromDate] = useState<Date | null>(null);
  const [selectedToDate, setSelectedToDate] = useState<Date | null>(null);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (filterQurey !== 'custom') {
      fetchDashboardData();
    }
  }, [filterQurey, selectedFromDate, selectedToDate]);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    dispatch(
      getDashboardData({
        data: {
          filter: filterQurey,
          customStartDate: moment(selectedFromDate).format('YYYY-MM-DD'),
          customEndDate: moment(selectedToDate).format('YYYY-MM-DD'),
        },
        async callBack(response: any) {
          setIsLoading(false);
          // Handle successful response
          let resData = response?.reportData ?? [];
          setData([
            // {
            //   id: '1',
            //   label: 'Total Production',
            //   total: resData.organisationCount,
            //   percentage: '+8% from 6 Months',
            // },
            {
              id: '1',
              label: 'Total Events',
              total: resData?.eventCount,
              percentage: '+5% from 6 Months',
            },
            {
              id: '2',
              label: 'Total Participants',
              total: resData?.participantCount,
              percentage: '+12% from 6 Months',
            },
            {
              id: '3',
              label: 'New Farmers',
              total: resData?.newFarmerCount,
              percentage: '+23% from 6 Months',
            },
          ]);
        },
        async errCallBack(error: any) {
          // Handle error response
          console.error('Error fetching dashboard data:', error);
          setIsLoading(false);
        },
      }),
    );
  };

  const OverView = () => {
    const getItemStyles = (label: string) => {
      const stylesMap: any = {
        // 'Total Production': {
        //   borderColor: COLORS.red_1,
        //   backgroundColor: COLORS.red_2,
        //   icon: <PRODUCTION />,
        // },
        'Total Events': {
          borderColor: COLORS.orange_1,
          backgroundColor: COLORS.orange_2,
          icon: <Events />,
        },
        'Total Participants': {
          borderColor: COLORS.green_3,
          backgroundColor: COLORS.green_4,
          icon: <Participants />,
        },
        'New Farmers': {
          borderColor: COLORS.violet_1,
          backgroundColor: COLORS.violet_2,
          icon: <Farmer />,
        },
      };

      return (
        stylesMap[label] ?? {
          borderColor: COLORS.gray_1,
          backgroundColor: COLORS.white,
        }
      );
    };

    const renderItem = ({item}: any) => {
      const {borderColor, backgroundColor, icon} = getItemStyles(item.label);
      return (
        <View
          style={[
            styles.overViewContainer,
            {borderColor: borderColor, backgroundColor: backgroundColor},
          ]}
          key={item?.id}>
          <View style={[styles.iconContainer, {backgroundColor: borderColor}]}>
            {icon}
          </View>
          <Text style={FONTS.txtStyleFuturaSemiBold(16, COLORS.black_1)}>
            {item?.total}
          </Text>
          <Text style={FONTS.txtStyleFuturaRegular(14, COLORS.gray_1)}>
            {item?.label}
          </Text>
          {/* <Text style={FONTS.txtStyleFuturaRegular(11, COLORS.blue_2)}>
            {item?.percentage}
          </Text> */}
        </View>
      );
    };

    return (
      <View>
        <FlatList
          contentContainerStyle={styles.overViewContentContainer}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled={true}
          data={data}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          ListEmptyComponent={<View></View>}
        />
      </View>
    );
  };

  useEffect(() => {
    setTimeout(() => setShowCharts(true), 500);
  }, []);

  const onChangeDropdown = (item: any) => {
    setSelectedFromDate(null);
    setSelectedToDate(null);
    if (item?.value === 'custom') {
      setIsCustomFilter(true);
      setFilterQurey(item?.value);
    } else {
      setFilterQurey(item?.value);
    }
  };

  const onPressApply = () => {
    fetchDashboardData();
    setIsCustomFilter(false);
    // }
  };

  const onSelectFromDate = (date: any) => {
    setSelectedFromDate(date);
    setSelectedToDate(null);
  };

  return (
    <BaseContainer
      headerChildStyle={{flex: 0.1}}
      bodyChildrenStyle={{flex: 0.86}}
      headerChild={<MainHeader navigation={navigation} />}
      bodyChildren={
        <>
          <ScrollView
            style={styles.container}
            contentContainerStyle={styles.bodyContentContainer}>
            <View style={styles.optionContainer}>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                {/* <TouchableOpacity
                  activeOpacity={0.5}
                  hitSlop={15}
                  onPress={() => navigation.goBack()}>
                  <LEFTARROW_1 />
                </TouchableOpacity> */}
                <Text style={styles.dashboardTxt}>Dashboard</Text>
              </View>
              <CustomDropdown
                data={filterOptions}
                value={filterQurey}
                onChange={onChangeDropdown}
                containerStyle={styles.filterContainer}
                selectedTextStyle={FONTS.txtStyleFuturaRegular(
                  14,
                  COLORS.primary,
                )}
                iconStyle={{tintColor: COLORS.primary}}
              />
            </View>

            <OverView />

            {showCharts && (
              <>
                {/* FFB Production Chart */}
                {/* <View style={styles.chartContainer}>
                <Text style={styles.chartTitle}>FFB Production</Text>
                <View style={{marginVertical: moderateScale(10)}}>
                  <BarChart
                    data={FFBProductionData}
                    barWidth={scale(14.09)}
                    spacing={24}
                    rulesType="solid"
                    rulesColor={COLORS.gray_3}
                    rulesLength={scale(265)}
                    xAxisThickness={1}
                    xAxisLength={scale(265)}
                    xAxisColor={COLORS.gray_1}
                    yAxisThickness={0}
                    yAxisTextStyle={FONTS.txtStyleFuturaRegular(
                      10,
                      COLORS.gray_2,
                    )}
                    xAxisLabelTextStyle={FONTS.txtStyleFuturaRegular(
                      10,
                      COLORS.gray_2,
                    )}
                    noOfSections={5}
                    maxValue={100}
                    showValuesAsTopLabel
                    topLabelTextStyle={FONTS.txtStyleFuturaRegular(
                      8,
                      COLORS.gray_2,
                    )}
                  />
                </View>

                <View style={styles.detailsContainer_1}>
                  {renderDetails('2023', COLORS.blue_1)}
                  {renderDetails('2024', COLORS.green_5)}
                </View>
              </View> */}

                {/* New Farmers Chart */}
                {/* <View style={styles.chartContainer}>
                <Text style={styles.chartTitle}>New Farmers</Text>
                <View style={{marginVertical: moderateScale(10)}}>
                  <LineChart
                    areaChart
                    curved
                    data={NewFarmersData}
                    startFillColor="#D079FF4D"
                    startOpacity={0.5}
                    endFillColor="#D079FF4D"
                    endOpacity={0.1}
                    rulesType="solid"
                    rulesColor={COLORS.gray_3}
                    rulesLength={scale(265)}
                    color1="#D079FF"
                    xAxisThickness={1}
                    xAxisLength={scale(265)}
                    xAxisColor={COLORS.gray_1}
                    yAxisThickness={0}
                    yAxisTextStyle={FONTS.txtStyleFuturaRegular(
                      10,
                      COLORS.gray_2,
                    )}
                    xAxisLabelTextStyle={FONTS.txtStyleFuturaRegular(
                      10,
                      COLORS.gray_2,
                    )}
                    noOfSections={5}
                    maxValue={100}
                    showValuesAsDataPointsText
                  />
                  <View style={styles.detailsContainer_1}>
                    {renderDetails('2023', '')}
                  </View>
                </View>
              </View> */}

                {/* Certification Status Chart */}
                {/* <View style={styles.chartContainer}>
                <Text style={styles.chartTitle}>Certification Status</Text>
                <View style={{marginVertical: moderateScale(10)}}>
                  <BarChart
                    data={CertificationStatusData}
                    barWidth={scale(14.09)}
                    spacing={24}
                    rulesType="solid"
                    rulesColor={COLORS.gray_3}
                    rulesLength={scale(265)}
                    xAxisThickness={1}
                    xAxisLength={scale(265)}
                    xAxisColor={COLORS.gray_1}
                    yAxisThickness={0}
                    yAxisTextStyle={FONTS.txtStyleFuturaRegular(
                      10,
                      COLORS.gray_2,
                    )}
                    xAxisLabelTextStyle={FONTS.txtStyleFuturaRegular(
                      10,
                      COLORS.gray_2,
                    )}
                    noOfSections={5}
                    maxValue={100}
                    showValuesAsTopLabel
                    topLabelTextStyle={FONTS.txtStyleFuturaRegular(
                      8,
                      COLORS.gray_2,
                    )}
                  />
                </View>
                <View style={styles.detailsContainer_1}>
                  {renderDetails('Certified', COLORS.violet_3)}
                  {renderDetails('Pending', COLORS.orange_3)}
                </View>
              </View> */}
              </>
            )}
            {isLoading && (
              <ActivityIndicator animating={true} color={COLORS.primary} />
            )}
          </ScrollView>
          <CrazyModal
            isVisible={isCustomFilter}
            modalContainerStyle={styles.modalContainer}>
            <View>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Custom </Text>
                <TouchableOpacity onPress={() => setIsCustomFilter(false)}>
                  <Close />
                </TouchableOpacity>
                {/* <Image source={}/> */}
              </View>
              <View style={styles.spacer15} />
              <Text
                style={[
                  FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
                  styles.dateHeading,
                ]}>
                Start Date
              </Text>
              <CustomDateTimePicker
                mode="date"
                onConfirm={onSelectFromDate}
                limitFromDate={new Date()}>
                <TouchableOpacity style={styles.dateBorder}>
                  <Text
                    style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_2)]}>
                    {selectedFromDate
                      ? moment(selectedFromDate).format('DD-MM-YYYY')
                      : 'Select End Date'}
                  </Text>
                  <Calendar1 width={20} height={20} />
                </TouchableOpacity>
              </CustomDateTimePicker>
              <View style={styles.spacer15} />
              <Text
                style={[
                  FONTS.txtStyleFuturaSemiBold(14, COLORS.gray_1),
                  styles.dateHeading,
                ]}>
                End Date
              </Text>
              <CustomDateTimePicker
                mode="date"
                onConfirm={date => setSelectedToDate(date)}
                limitToDate={selectedFromDate || new Date()}
                limitFromDate={new Date()}>
                <TouchableOpacity style={styles.dateBorder}>
                  <Text
                    style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_2)]}>
                    {selectedToDate
                      ? moment(selectedToDate).format('DD-MM-YYYY')
                      : 'Select End Date'}
                  </Text>
                  <Calendar1 width={20} height={20} />
                </TouchableOpacity>
              </CustomDateTimePicker>
              <Button
                disabled={selectedFromDate === null || selectedToDate === null}
                label="Apply"
                buttonStyle={styles.buttonContainer_1}
                onPress={onPressApply}
              />
            </View>
          </CrazyModal>
        </>
      }
    />
  );
};

export default Home;

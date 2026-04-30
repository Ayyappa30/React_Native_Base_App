// core
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Text, View } from 'react-native';

// styles and themes
import { COLORS, FONTS } from '../../themes';
import { styles } from './styles';

// routes
import { HomeDrawer } from '../drawer/home';
import screenPath from '../screenPath';

const Tab = createBottomTabNavigator();

interface ScreenItem {
  id: number;
  name: string;
  component: React.ComponentType<any>;
  title: string;
  icon: any;
}

const TVBottomTab: React.FC = () => {
  // const screenItem: ScreenItem[] = [
  const screenItem: any[] = [
    {
      id: 1,
      name: 'home',
      // component: HomeDrawer,
      title: 'Home',
      icon: '',
      // icon: <Home />
    },
    {
      id: 2,
      name: 'trace',
      // component: screenPath?.TV_Trace_FieldOfficer,
      title: 'Trace',
      icon: '',
      // icon: <Trace />
    },
    {
      id: 3,
      name: 'compliance',
      // component: screenPath?.TV_Trace_FieldOfficer,
      title: 'Compliance',
      icon: '',
      // icon: <Trace />
    },
    {
      id: 4,
      name: 'approval',
      // component: screenPath?.TV_Trace_FieldOfficer,
      title: 'Approval',
      icon: '',
      // icon: <Trace />
    },
    {
      id: 5,
      name: 'reports',
      // component: screenPath?.TV_Trace_FieldOfficer,
      title: 'Reports',
      icon: '',
      // icon: <Trace />
    },
  ];

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: styles.container,
      }}
    >
      {screenItem.map(tab => (
        <Tab.Screen
          key={tab.id.toString()}
          name={tab.name}
          component={tab.component}
          options={{
            title: tab.title,
            headerShown: false,
            tabBarIcon: () => tab.icon,
            tabBarLabel: ({ focused }: any) => (
              <View style={styles.container_1}>
                <Text
                // style={[
                //   focused
                //     ? FONTS.txtStyleFuturaMedium(14, COLORS.white)
                //     : FONTS.txtStyleFuturaRegular(14, COLORS.white),
                //   { textAlign: 'center' },
                // ]}
                >
                  {tab.title}
                </Text>
                {focused && <View style={styles.indicatorLine} />}
              </View>
            ),
          }}
        />
      ))}
    </Tab.Navigator>
  );
};

export default TVBottomTab;

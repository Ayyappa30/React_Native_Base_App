// core
import React from 'react';
import {Text, View} from 'react-native';

// Styles and themes
import {styles} from './styles';

// svg icons
import NoFarmer from '../../assets/svg/event/noFarmer.svg';
import NoEventFound from '../../assets/svg/farmer/cc/event/noEvents.svg';

export const NoParticipant: React.FC = () => {
  return (
    <View style={styles.emptyListContainer}>
      <NoFarmer />
      <Text style={styles.noFarmerText}>There are no participants</Text>
    </View>
  );
};

export const NoEvent: React.FC = () => {
  return (
    <View style={styles.emptyEventContainer}>
      <NoEventFound />
      <Text style={styles.noEventText}>No events available at the moment.</Text>
      <Text style={styles.noEventText_1}>
        We'll let you know when updates arrive!
      </Text>
    </View>
  );
};

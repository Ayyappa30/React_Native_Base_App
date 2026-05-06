// core
import React, { useCallback, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { Image as FastImage } from 'react-native';

// styles and themes
import { COLORS, FONTS } from '../../themes';
import { styles } from './styles';

// routes
import { useNavigation } from '@react-navigation/native';
import { NavigationProp } from '../../routes';

// custom components
import BaseContainer from '../../components/baseContainer';
import { NavigationHeader } from '../../components/header';

const FilterPopup = ({ handleCancel }: any) => {
  return (
    <View style={[styles.optionContainer, styles.filterContainer]}>
      <TouchableOpacity
        activeOpacity={0.5}
        style={[styles.option_1, styles.option_2]}
        onPress={() => {}}
      >
        <Text style={styles.optionTitle}>All</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.5}
        style={[styles.option_1, styles.option_2]}
        onPress={() => {}}
      >
        <Text style={styles.optionTitle}>Updates</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.5}
        style={[styles.option_1, styles.option_2, { borderBottomWidth: 0 }]}
        onPress={() => handleCancel()}
      >
        <Text style={styles.optionTitle}>Messages</Text>
      </TouchableOpacity>
    </View>
  );
};

const Notification: React.FC = () => {
  const [moreOptionVisible, setMoreOptionVisible] = useState<null | number>(
    null,
  );
  const navigation = useNavigation<NavigationProp>();

  const [data] = useState([{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }]);
  const [filter, setFilter] = useState(false);

  // Render each item
  interface Item {
    id: number;
  }

  interface RenderItemProps {
    item: Item;
    index: number;
  }

  const handleCancel = useCallback(() => {
    setMoreOptionVisible(null);
    setFilter(false);
  }, []);
  const onPressOption = (index: number) => {
    setFilter(false);
    setMoreOptionVisible(index);
  };

  const renderItem = ({ item, index }: RenderItemProps) => {
    return (
      <TouchableOpacity activeOpacity={1} onPress={handleCancel}>
        <View style={styles.notificationItemContainer}>
          <View style={styles.profileContainer}>
            <FastImage
              source={{
                uri: 'https://picsum.photos/50',
              }}
              style={styles.profile}
            />
          </View>
          <View style={styles.flex1}>
            <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.blue_6)]}>
              The internal assessment is scheduled for 20th July 25.
            </Text>

            <View style={styles.supportFileContainer}>
              <View>
                <FastImage
                  source={{
                    uri: 'https://picsum.photos/50',
                  }}
                  style={styles.supportFileImage}
                />
              </View>
              <View style={styles.maxWidth50}>
                <Text
                  style={FONTS.txtStyleFuturaRegular(12, COLORS.black_1)}
                  numberOfLines={1}
                >
                  gdfgdkjjkjkj
                </Text>
              </View>
              <View>
                <Text style={[FONTS.txtStyleFuturaRegular(12, COLORS.gray_17)]}>
                  2.5MB
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.rightContainer}>
            <Text style={FONTS.txtStyleFuturaRegular(14, COLORS.blue_6)}>
              8h
            </Text>
            <TouchableOpacity
              hitSlop={15}
              onPress={() => {
                onPressOption(index);
              }}
            >
              <Text style={FONTS.txtStyleFuturaSemiBold(16, COLORS.gray_1)}>
                ...
              </Text>
            </TouchableOpacity>
          </View>
          {moreOptionVisible === index && (
            <View style={styles.optionContainer}>
              <TouchableOpacity
                activeOpacity={0.5}
                style={styles.option_1}
                onPress={() => {}}
              >
                <Text style={styles.optionTitle}>Mark As Read</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.5}
                style={styles.option_1}
                onPress={() => {}}
              >
                <Text style={styles.optionTitle}>Delete</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.5}
                style={[styles.option_1, { borderBottomWidth: 0 }]}
                onPress={() => handleCancel()}
              >
                <Text style={styles.optionTitle}>Cancel</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };
  return (
    <BaseContainer
      headerChildStyle={{ flex: 0.1 }}
      bodyChildrenStyle={{ flex: 0.86 }}
      headerChild={
        <>
          <NavigationHeader
            title="Notification"
            navigation={navigation}
            rightIcon={
              <Text style={FONTS.txtStyleFuturaSemiBold(14, COLORS.primary)}>
                Filter
              </Text>
            }
            onRightIconPress={() => {
              setFilter(!filter);
            }}
          />
          {filter && <FilterPopup handleCancel={handleCancel} />}
        </>
      }
      bodyChildren={
        <>
          {data?.length > 0 ? (
            <FlatList
              data={data}
              keyExtractor={item => item.id.toString()}
              renderItem={renderItem}
            />
          ) : (
            <View style={styles.noDataContainer}>
              <Text style={FONTS.txtStyleFuturaSemiBold(36, COLORS.gray_17)}>
                !
              </Text>
              <Text
                style={[
                  styles.title,
                  FONTS.txtStyleFuturaSemiBold(20, COLORS.black),
                ]}
              >
                No notifications yet
              </Text>
              <Text style={[FONTS.txtStyleFuturaRegular(14, COLORS.gray_1)]}>
                We'll let you know when updates arrive!
              </Text>
            </View>
          )}
        </>
      }
    />
  );
};

export default Notification;

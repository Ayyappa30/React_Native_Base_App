// core
import React from 'react';
import {StyleProp, Text, TouchableOpacity, View, ViewStyle} from 'react-native';

// Styles and themes
import {COLORS} from '../../themes';
import {styles} from './styles';

// Define the type for the props of radio button
interface ActionFieldProps {
  label?: string;
  value?: string;
  placeholder?: string;
  rightIconOnpress?: () => void;
  rightIcon?: any;
  containerStyle?: StyleProp<ViewStyle>;
  isRequired?: boolean;
  triggerRootPress?: boolean;
  rightTouchDisable?: boolean;
  labelStyle?: any;
  disable?: boolean;
}

const ActionField: React.FC<ActionFieldProps> = ({
  label,
  value,
  placeholder,
  rightIconOnpress,
  rightIcon,
  containerStyle,
  isRequired = false,
  triggerRootPress = false,
  rightTouchDisable = false,
  labelStyle,
  disable = false,
}) => {
  return (
    <View style={styles.container}>
      {/* Label */}
      {label && (
        <Text style={[styles.labelStyle, labelStyle]}>
          {label}
          {isRequired && <Text style={styles.required}>*</Text>}
        </Text>
      )}
      <TouchableOpacity
        onPress={rightIconOnpress}
        disabled={disable || rightTouchDisable || !triggerRootPress}
        style={[
          styles.inputContainer,
          containerStyle,
          disable && {backgroundColor: COLORS.gray_12},
        ]}>
        {/* Value */}
        {value ? (
          <Text style={styles.valueStyle} numberOfLines={1}>
            {value}
          </Text>
        ) : (
          <Text style={styles.valueStyle} numberOfLines={1}>
            {placeholder}
          </Text>
        )}

        {/* Right Icon */}
        <TouchableOpacity
          disabled={rightTouchDisable}
          style={styles.icon}
          onPress={rightIconOnpress}
          activeOpacity={0.5}
          hitSlop={15}>
          {rightIcon}
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );
};

export default ActionField;

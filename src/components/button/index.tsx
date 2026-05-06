// core
import React from 'react';
import {
  ActivityIndicator,
  Keyboard,
  StyleProp,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';

// Styles and themes
// import crashlytics from '@react-native-firebase/crashlytics';
import { COLORS } from '../../themes';
import { styles } from './styles';

interface ButtonProps {
  label?: string;
  buttonStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  onPress?: () => void;
  disabled?: boolean;
  type?: 'filled' | 'outlined';
  loader?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  label = 'Click Me',
  buttonStyle,
  labelStyle,
  onPress = () => {},
  disabled = false,
  type = 'filled',
  loader = false,
}) => {
  const getButtonStyles = () => {
    let baseStyle;

    if (type == 'filled') {
      baseStyle = [
        styles.filledButton,
        { backgroundColor: disabled ? COLORS.gray_4 : COLORS.primary },
      ];
    } else if (type == 'outlined') {
      baseStyle = [
        styles.outlinedButton,
        { backgroundColor: disabled ? COLORS.gray_4 : COLORS.white },
      ];
    }

    return [baseStyle, buttonStyle];
  };

  const getTextStyles = () => {
    let baseStyle;

    if (type == 'filled') {
      baseStyle = styles.textStyle;
    } else if (type == 'outlined') {
      baseStyle = [styles.textStyle, { color: COLORS.primary }];
    }

    return [baseStyle, labelStyle];
  };

  const buttonStyles = getButtonStyles();
  const textStyles = getTextStyles();

  const buttonOnpress = () => {
    // crashlytics().log(`BUTTON PRESSED   :  ${label}`);
    Keyboard.dismiss();
    onPress();
  };

  return (
    <TouchableOpacity
      activeOpacity={loader ? 1 : 0.5}
      style={buttonStyles}
      disabled={disabled}
      onPress={loader ? () => {} : buttonOnpress}
    >
      {loader ? (
        <ActivityIndicator
          size="small"
          color={type == 'filled' ? COLORS.white : COLORS.primary}
        />
      ) : (
        <Text style={textStyles}>{label}</Text>
      )}
    </TouchableOpacity>
  );
};

export default Button;

// core
import React from 'react';
import {Text} from 'react-native';

// styles and themes
import {COLORS, FONTS} from '../../themes';

interface ErrorTextProps {
  message?: string;
  type?: 'error' | 'success' | 'default';
  fontSize?: number;
}

const IntimationText: React.FC<ErrorTextProps> = ({
  message,
  type,
  fontSize = 10,
}) => {
  const getColor = (): string => {
    switch (type) {
      case 'error':
        return COLORS.primary;
      case 'success':
        return COLORS.green_1;
      default:
        return COLORS.gray_1;
    }
  };

  return message ? (
    <Text
      style={[
        {color: getColor()},
        FONTS.txtStyleFuturaRegular(fontSize, COLORS.primary),
      ]}>
      {message ?? ''}
    </Text>
  ) : null;
};

export default IntimationText;

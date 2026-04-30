import React, {useEffect, useRef, useState} from 'react';
import {TextInput, TouchableOpacity, View} from 'react-native';
import {Text} from 'react-native-paper';
import {COLORS, FONTS} from '../../themes';
import {styles} from './styles';

interface OtpInputProps {
  otpValue: (val: string) => void;
  error: boolean;
  resetTrigger?: number;
  customErrorText?: object;
  errMessage?: string;
  setErrMessage?: React.Dispatch<React.SetStateAction<string>>;
  clearOtp?: string;
}

const OtpInput = ({
  otpValue,
  error,
  resetTrigger,
  customErrorText,
  errMessage,
  setErrMessage,
  clearOtp,
}: OtpInputProps) => {
  const [otp, setOtp] = useState(['', '', '', '']); // To store each OTP digit

  const inputRef = useRef<TextInput>(null);

  const handleChange = (text: string) => {
    const digits = text.replace(/\D/g, '').split('').slice(0, 4); // Only digits, max 4
    const newOtp = ['', '', '', ''].map((_, i) => digits[i] || '');
    setOtp(newOtp);
    otpValue(text);
    if (digits.length <= 0) {
      setErrMessage?.('');
    }
  };

  const onPressOtpInput = () => {
    if (inputRef.current) {
      inputRef.current.blur(); // Force reset focus
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  };

  useEffect(() => {
    if (resetTrigger) {
      setOtp(['', '', '', '']);
      otpValue('');
      setErrMessage?.('');
    }
  }, [resetTrigger]);

  useEffect(() => {
    if (clearOtp === '') {
      setOtp(['', '', '', '']);
    }
  }, [clearOtp]);

  return (
    <View>
      <TouchableOpacity activeOpacity={1} onPress={onPressOtpInput}>
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <View
              key={index?.toString()}
              style={[styles.inputBox, !error && styles.error]}>
              <Text style={[FONTS.txtStyleFuturaMedium(18, COLORS.black_1)]}>
                {digit}
              </Text>
            </View>
          ))}
          <TextInput
            caretHidden={true}
            ref={inputRef}
            style={styles.hiddenInput}
            keyboardType="number-pad"
            value={otp.join('')}
            onChangeText={handleChange}
            maxLength={4}
            autoFocus
            textContentType="oneTimeCode"
            autoComplete="sms-otp"
          />
        </View>
      </TouchableOpacity>
      <View style={styles.errorContainer}>
        {!error && (
          <Text style={[styles.errorText, customErrorText]}>{errMessage}</Text>
        )}
      </View>
    </View>
  );
};

export default OtpInput;

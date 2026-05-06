// components/StripePayment.js
import React, { useState } from 'react';
import { View, Alert, Text, Pressable, Button } from 'react-native';
import { useStripe } from '@stripe/stripe-react-native';

export default function StripePayment({
  amount,
  onSuccess,
  onError,
  style,
  textStyle,
}) {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [loading, setLoading] = useState(false);

  const fetchClientSecret = async () => {
    const res = await fetch(
      'http://YOUR_SERVER_IP:3000/create-payment-intent',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount }),
      },
    );
    const { clientSecret } = await res.json();
    return clientSecret;
  };

  const handlePay = async () => {
    try {
      setLoading(true);

      //const clientSecret = await fetchClientSecret();
      const clientSecret =
        'sk_test_51TRnukCQNQHBZsbyhOkbNmR7NKb6JInqKHmwCzc9UxFsuhjI7GbFqa6PTx0rKZpErVGFmW2PZeVdpHAZDKlRS2fn00peH8m7qE';

      const { error } = await initPaymentSheet({
        paymentIntentClientSecret: clientSecret,
        merchantDisplayName: 'Novai',

        // 🤖 Google Pay config
        // googlePay: {
        //   merchantCountryCode: 'IN',
        //   testEnv: true, // use false in production
        // },
      });

      if (error) {
        onError?.(error);
        Alert.alert('Init error', error.message);
      } else {
        const { error, paymentIntent } = await presentPaymentSheet();

        if (error) {
          onError?.(error);
          Alert.alert('Payment failed', error.message);
        } else {
          onSuccess?.(paymentIntent);
          Alert.alert('Success', 'Payment completed!');
        }
      }
    } catch (e) {
      onError?.(e);
      Alert.alert('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View>
      <Pressable
        style={[
          { borderRadius: 15, padding: 15, backgroundColor: 'blue' },
           style,
        ]}
        onPress={handlePay}
        disabled={loading}
      >
        <Text
          style={[
            { fontSize: 13, fontWeight: 'bold', color: '#fff' },
            textStyle,
          ]}
        >
          {loading ? 'Processing...' : `Pay ₹${amount}`}
        </Text>
      </Pressable>
    </View>
  );
}

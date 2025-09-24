import React, { useState, useEffect } from 'react';
import { View, Text, Button, Alert, StyleSheet, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Purchases } from 'react-native-purchases'; // For RevenueCat

export default function PaymentScreen({ route }) {
  const { bookingId, paymentMethod } = route.params;
  const navigation = useNavigation();

  const [loadingPayment, setLoadingPayment] = useState(false);
  const [offerings, setOfferings] = useState(null);

  // Fetch RevenueCat offerings for mobile payment
  useEffect(() => {
    if (Platform.OS !== 'web') {
      const fetchOfferings = async () => {
        try {
          const offerings = await Purchases.getOfferings();
          setOfferings(offerings);
        } catch (error) {
          console.error('Error fetching offerings:', error);
        }
      };
      fetchOfferings();
    }
  }, []);

  const handlePayment = async () => {
    setLoadingPayment(true);
    try {
      if (Platform.OS !== 'web' && offerings) {
        // Mobile payment via RevenueCat (using the available package)
        const packageToPurchase = offerings?.current?.availablePackages[0];
        if (packageToPurchase) {
          const purchase = await Purchases.purchasePackage(packageToPurchase);
          if (purchase) {
            // If purchase is successful, show success alert and navigate
            Alert.alert('Payment successful!', 'Your consultation has been booked.');
            navigation.navigate('ConsultationDetails', { bookingId });
          }
        }
      } else {
        // Web payment via Paystack
        const res = await fetch('https://your-api.example.com/api/payment/create-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ bookingId }),
        });

        const session = await res.json();
        if (session.url) {
          // Paystack payment integration on Web
          const paystack = window.PaystackPop;  // Paystack's global object after loading the script

          const handler = paystack.setup({
            key: 'your-paystack-public-key',  // Use your public key here
            email: session.email,  // User's email
            amount: session.amount,  // Amount to be charged (in kobo, 100 kobo = 1 Naira)
            currency: 'NGN',
            ref: session.reference,  // Transaction reference (can be anything unique)
            callback: function(response) {
              // Handle success callback
              Alert.alert('Payment Successful', `Transaction ref: ${response.reference}`);
              navigation.navigate('ConsultationDetails', { bookingId });
            },
            onClose: function() {
              Alert.alert('Payment Failed', 'Payment was not completed.');
            },
          });

          handler.openIframe();
        } else {
          Alert.alert('Payment Error', 'Unable to create Paystack session.');
        }
      }
    } catch (error) {
      console.error('Payment Error:', error);
      Alert.alert('Payment Failed', 'There was an issue with the payment. Please try again.');
    } finally {
      setLoadingPayment(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Complete Payment</Text>
      <Button
        title={loadingPayment ? 'Processing Payment...' : 'Proceed to Payment'}
        onPress={handlePayment}
        disabled={loadingPayment}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

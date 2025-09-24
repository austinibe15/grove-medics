import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function PaymentConfirmationScreen({ route, navigation }) {
  // Extract the parameters passed from the previous screen (e.g., PaymentScreen)
  const { serviceName, contactValue, selectedDate, time } = route.params;

  return (
    <View style={styles.container}>
      {/* Success message */}
      <Text style={styles.title}>Payment Successful!</Text>
      <Text style={styles.subtle}>Thank you for your payment. Your consultation is confirmed.</Text>

      {/* Details of the booked consultation */}
      <Text style={styles.details}>Consultation: {serviceName}</Text>
      <Text style={styles.details}>Contact: {contactValue}</Text>
      <Text style={styles.details}>Scheduled for: {selectedDate} at {time}</Text>

      {/* Button to navigate to Dashboard */}
      <Button
        title="Go to Dashboard"
        onPress={() => navigation.navigate('Dashboard')}  // Navigate back to the Dashboard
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
    color: '#2e6eb5',  // A nice blue color for the title
  },
  subtle: {
    fontSize: 16,
    color: '#666', // Lighter color for the subtler message
    marginBottom: 10,
  },
  details: {
    fontSize: 18,
    marginBottom: 8,
  },
});

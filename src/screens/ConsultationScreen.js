// src/screens/ConsultationScreen.js
import React, { useMemo, useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  Button, 
  Alert, 
  StyleSheet, 
  ScrollView 
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Calendar } from 'react-native-calendars';
import Header from '../components/Header';
import ErrorBoundary from '../screens/ErrorBoundary';

// ==== CONFIG: point this to your backend base URL ====
const API_BASE = 'http://localhost:3000/api'; // Include '/api' if your server uses app.use('/api', ...)

function makeIdemKey() {
  return `book-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export default function ConsultationScreen({ route, navigation }) {
  const { serviceId, serviceName } = route?.params || {};
  const effectiveServiceId = serviceId ?? 'default';
  const effectiveServiceName = serviceName ?? 'Service';

  const [selectedDate, setSelectedDate] = useState('');
  const [time, setTime] = useState('');
  const [contactMethod, setContactMethod] = useState('email');
  const [contactValue, setContactValue] = useState('');
  const [notes, setNotes] = useState('');

  const [loadingBooking, setLoadingBooking] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const [bookingId, setBookingId] = useState(null);
  const [paymentMeta, setPaymentMeta] = useState(null);

  const timeOptions = useMemo(
    () => ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'],
    []
  );

  const contactPlaceholder =
    contactMethod === 'email'
      ? 'Email address (e.g., you@example.com)'
      : 'Phone number (e.g., +234 801 234 5678)';

  const validateForm = () => {
    if (!selectedDate || !time) {
      Alert.alert('Missing date/time', 'Please select a preferred date and time.');
      return false;
    }
    if (!contactValue.trim()) {
      Alert.alert(
        'Missing contact',
        `Please enter your ${contactMethod === 'email' ? 'email address' : 'phone number'}.`
      );
      return false;
    }
    if (contactMethod === 'email' && !/^\S+@\S+\.\S+$/.test(contactValue.trim())) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return false;
    }
    if (contactMethod === 'phone' && contactValue.replace(/\D/g, '').length < 7) {
      Alert.alert('Invalid phone', 'Please enter a valid phone number.');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoadingBooking(true);
    try {
      const payload = {
        serviceId: effectiveServiceId,
        serviceName: effectiveServiceName,
        selectedDate,
        time,
        contactMethod,
        contactValue,
        notes,
      };

      const response = await fetch(`${API_BASE}/book-consultation`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Idempotency-Key': makeIdemKey(),
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || response.statusText);
      }

      const result = await response.json();
      setBookingId(result.bookingId);
      setPaymentMeta(result.paymentMeta);
      setSubmitted(true);
      setShowConfirmation(true);
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'There was an issue booking your consultation.');
    } finally {
      setLoadingBooking(false);
    }
  };

  return (
    <ErrorBoundary>
      <ScrollView style={styles.container}>
        <Header title="Book Consultation" />
        <View style={styles.form}>
          {!submitted ? (
            <>
              <Text style={styles.label}>Select Date</Text>
              <Calendar
                markedDates={{ [selectedDate]: { selected: true, selectedColor: 'blue' } }}
                onDayPress={(day) => setSelectedDate(day.dateString)}
              />
              <Text style={styles.label}>Select Time</Text>
              <Picker selectedValue={time} onValueChange={setTime} style={styles.picker}>
                {timeOptions.map((option) => (
                  <Picker.Item key={option} label={option} value={option} />
                ))}
              </Picker>
              <Text style={styles.label}>Contact Method</Text>
              <Picker selectedValue={contactMethod} onValueChange={setContactMethod} style={styles.picker}>
                <Picker.Item label="Email" value="email" />
                <Picker.Item label="Phone" value="phone" />
              </Picker>
              <TextInput
                style={styles.input}
                placeholder={contactPlaceholder}
                value={contactValue}
                onChangeText={setContactValue}
                keyboardType={contactMethod === 'email' ? 'email-address' : 'phone-pad'}
              />
              <TextInput
                style={[styles.input, { height: 80 }]}
                placeholder="Additional notes"
                value={notes}
                onChangeText={setNotes}
                multiline
              />
              <Button
                title={loadingBooking ? 'Booking...' : 'Book Consultation'}
                onPress={handleSubmit}
                disabled={loadingBooking}
              />
            </>
          ) : (
            <View style={styles.confirmation}>
              <Text style={styles.successTitle}>Booking Successful!</Text>
              <Text style={styles.successText}>Booking ID: {bookingId}</Text>
              {paymentMeta && (
                <Text style={styles.successText}>Payment Meta: {JSON.stringify(paymentMeta)}</Text>
              )}
              <Text style={styles.successNote}>We’ve emailed you the confirmation. You can proceed to payment if required.</Text>
              <View style={styles.buttonRow}>
                <Button title="View Booking" onPress={() => navigation.navigate('BookingDetails', { bookingId })} />
                <Button title="Proceed to Payment" onPress={() => Alert.alert('Payment flow')} />
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </ErrorBoundary>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  form: {
    marginVertical: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 15,
    paddingLeft: 10,
  },
  picker: {
    height: 50,
    borderColor: '#ccc',
    marginBottom: 15,
  },
  confirmation: {
    alignItems: 'center',
    marginTop: 20,
  },
  successTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'green',
  },
  successText: {
    fontSize: 16,
    color: 'green',
    marginVertical: 5,
  },
  successNote: {
    fontSize: 14,
    color: '#333',
    marginVertical: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginTop: 15,
  },
});

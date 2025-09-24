import React, { useState } from 'react';
import { View, TextInput, Button, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { resetPassword } from '../utils/firebaseAuth'; // Import from firebaseAuth.js

export default function PasswordReset() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = async () => {
    // Email format validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailPattern.test(email)) {
      setMessage('Please enter a valid email address.');
      return;
    }

    setIsLoading(true);
    try {
      const successMessage = await resetPassword(email); // Call resetPassword from firebaseAuth.js
      setMessage(successMessage);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsLoading(false);  // Stop loading
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Enter your email"
        onChangeText={setEmail}
        value={email}
        style={styles.input}
      />
      <Button title="Reset Password" onPress={handleReset} disabled={isLoading} />
      
      {isLoading && <ActivityIndicator size="small" color="#0000ff" style={styles.loader} />}
      
      {message && <Text style={styles.message}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    marginBottom: 15,
    borderBottomWidth: 1,
    padding: 10,
    width: '100%',
  },
  message: {
    marginTop: 20,
    textAlign: 'center',
    color: 'red',
  },
  loader: {
    marginTop: 15,
  },
});

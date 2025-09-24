import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import Header from '../components/Header';

export default function ContactScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }

    // Handle form submission
    Alert.alert('Message Sent', 'We will get back to you soon.');

    // Optionally, clear the form fields after submission:
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <View style={styles.container}>
      {/* Header Component (kept in its original format) */}
      <Header title="Contact Us" />

      <Text style={styles.title}>We'd love to hear from you!</Text>
      
      {/* Name Input */}
      <TextInput 
        style={styles.input} 
        placeholder="Name" 
        value={name} 
        onChangeText={setName} 
      />
      
      {/* Email Input */}
      <TextInput 
        style={styles.input} 
        placeholder="Email" 
        value={email} 
        onChangeText={setEmail} 
        keyboardType="email-address"
      />
      
      {/* Message Input */}
      <TextInput 
        style={[styles.input, styles.textArea]} 
        placeholder="Your Message" 
        value={message} 
        onChangeText={setMessage} 
        multiline 
        numberOfLines={4}
      />
      
      {/* Submit Button (wrapped to control width) */}
      <View style={styles.buttonWrapper}>
        <Button title="Send Message" onPress={handleSubmit} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 15,
    paddingLeft: 10,
    borderRadius: 8,
    width: '50%', // half width
    minWidth: 240, // ensures usability on larger screens
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  buttonWrapper: {
    width: '50%', // match the inputs' width
    minWidth: 240,
  },
});
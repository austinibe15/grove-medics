import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Image, TouchableOpacity, Alert } from 'react-native';
import { registerUser } from '../utils/firebaseAuth'; // Ensure this exists and is wired to Firebase

export default function RegistrationScreen({ navigation }) {
  const [fullName, setFullName] = useState(''); // optional but can help personalization
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    // Basic validation (tight)
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all required fields.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      Alert.alert('Error', 'Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    try {
      const userCredential = await registerUser(email, password, fullName);
      const usr = userCredential?.user;

      if (usr) {
        // Navigate to Dashboard after registration
        navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }] });
      } else {
        Alert.alert('Registration Error', 'Unable to create account. Please try again.');
      }
    } catch (error) {
      Alert.alert('Registration Error', error?.message ?? 'An error occurred during registration.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.brand}>Grove Medics</Text>
        <Text style={styles.subtitle}>Securely access your medical results</Text>
      </View>

      {/* Compact Registration Card */}
      <View style={styles.card} accessibilityLabel="Registration Card">
        <TextInput
          placeholder="Full Name (optional)"
          style={styles.input}
          value={fullName}
          onChangeText={setFullName}
          autoCapitalize="words"
          accessibilityLabel="Full name"
        />
        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          accessibilityLabel="Email address"
        />
        <TextInput
          placeholder="Password"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          accessibilityLabel="Password"
        />
        <TextInput
          placeholder="Confirm Password"
          style={styles.input}
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          accessibilityLabel="Confirm password"
        />

        <TouchableOpacity
          onPress={handleRegister}
          style={styles.registerButton}
          disabled={isLoading}
          accessibilityLabel="Register"
        >
          <Text style={styles.buttonText}>{isLoading ? 'Registering…' : 'Register'}</Text>
        </TouchableOpacity>

        <View style={styles.linksContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('Login')} accessibilityLabel="Go to login">
            <Text style={styles.linkText}>Already have an account? Login</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>For support, contact us at: support@grovemedics.com</Text>
      </View>

      {/* Optional logo in corner for branding */}
      <Image
        source={require('../../assets/grovemedicslogo.jpg')}
        style={styles.logo}
        accessibilityLabel="Grove Medics logo"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f7fb',
    padding: 20,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  brand: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2c3e50',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: '#6b7280',
  },
  card: {
    maxWidth: 420,
    alignSelf: 'center',
    width: '100%',
    padding: 20,
    borderRadius: 12,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  input: {
    height: 45,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 16,
    paddingLeft: 12,
    borderRadius: 8,
  },
  registerButton: {
    backgroundColor: '#2e6eb5',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  linksContainer: {
    alignItems: 'center',
    marginTop: 12,
  },
  linkText: {
    color: '#2e6eb5',
    fontSize: 14,
  },
  footer: {
    alignItems: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 12,
    color: '#6b7280',
  },
  logo: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
});

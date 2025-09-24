import React, { useState, useContext } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, Image } from 'react-native';
import { loginUser } from '../utils/firebaseAuth'; // Ensure this exists and is wired to Firebase
import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { setUser } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in both fields.');
      return;
    }

    // Basic validation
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
      // Try to sign in
      const userCredential = await loginUser(email, password);
      const usr = userCredential?.user;

      // If Firebase confirms login, update local context and navigate
      if (usr) {
        setUser({ ...usr, emailVerified: usr.emailVerified });
        // Use reset to prevent going back to login screen
        navigation.reset({ index: 0, routes: [{ name: 'Dashboard' }] });
      } else {
        Alert.alert('Login Error', 'Unable to authenticate. Please try again.');
      }
    } catch (error) {
      Alert.alert('Login Error', error?.message ?? 'An error occurred during login.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header Section (compact, professional) */}
      <View style={styles.header}>
        <Text style={styles.title}>Grove Medics</Text>
        <Text style={styles.subtitle}>Securely access your medical results</Text>
      </View>

      {/* Card-like form for a compact, focused login */}
      <View style={styles.card} accessibilityLabel="Login Card">
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          accessibilityLabel="Email address"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          accessibilityLabel="Password"
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={isLoading}>
          <Text style={styles.buttonText}>{isLoading ? 'Signing in…' : 'Login'}</Text>
        </TouchableOpacity>
       <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.link}>
          <Text style={styles.linkText}>Don't have an account? Register</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          For support, contact us at: support@grovemedics.com
        </Text>
      </View>

      {/* Optional logo in corner for branding (keep subtle) */}
      <Image
        source={require('../../assets/grovemedicslogo.jpg')}
        style={styles.logo}
        accessible
        accessibilityLabel="Grove Medics logo"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  title: {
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
    backgroundColor: '#f9f9f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5, // This is for Android shadow
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 20,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#4CAF50',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  link: {
    marginTop: 10,
    alignItems: 'center',
  },
  linkText: {
    color: '#007BFF',
    fontSize: 16,
    fontWeight: '500',
  },
  footer: {
    marginTop: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#777',
  },
  logo: {
    position: 'absolute',
    top: 20,      // Move it to the top
    right: 20,    // Move it to the right
    width: 50,    // Adjust size as needed
    height: 50,
    resizeMode: 'contain', // Maintain aspect ratio
  },
});

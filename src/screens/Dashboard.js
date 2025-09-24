import React, { useContext, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Platform, FlatList } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import OneSignal from 'react-native-onesignal';
import { useNavigation } from '@react-navigation/native';
import Header from '../components/Header';

export default function DashboardScreen({ navigation }) {
  const { user, signOut } = useContext(AuthContext);
  const [subscribed, setSubscribed] = useState(false);

  // OneSignal initialization (guarded)
  useEffect(() => {
    if (Platform.OS !== 'web') {
      OneSignal.setAppId('your-onesignal-app-id');
      OneSignal.setNotificationWillShowInForegroundHandler((event) => {
        let notification = event.getNotification();
        event.complete(notification);
      });
      OneSignal.setNotificationOpenedHandler((notification) => {
        console.log('Notification opened:', notification);
      });
    }
  }, []);

  // User/session validation
  useEffect(() => {
    if (!user) {
      navigation.replace('Login');
      return;
    }
    if (!user.emailVerified) {
      Alert.alert('Email Not Verified', 'Please verify your email to access the dashboard.');
    }
  }, [user, navigation]);

  // Sign-out handler
  const handleSignOut = async () => {
    try {
      if (typeof signOut === 'function') {
        await signOut();
      }
      // Reset navigation stack to Login
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } catch (e) {
      console.warn('Sign out failed', e);
    }
  };

  // Book/Consult flow
  const bookConsultation = (service) => {
    navigation.navigate('Consultation', { serviceId: service.id, serviceName: service.name });
  };

  // Data-driven services (updated to be more neutral in UI)
  const services = [
    { id: 'lab', name: 'Medical Laboratory Testing', description: 'Comprehensive tests to support diagnosis and treatment.', icon: 'lab' },
    { id: 'path', name: 'Pathology Services', description: 'Diagnostic pathology services for accurate results.', icon: 'path' },
    { id: 'imaging', name: 'Medical Imaging', description: 'X-ray, Ultrasound, MRI services with quick turnaround.', icon: 'imaging' },
    { id: 'dialysis', name: 'Dialysis Services', description: 'Kidney care with experienced clinicians.', icon: 'dialysis' },
    { id: 'sensory', name: 'Sensory Therapy', description: 'Therapy options for sensory processing needs.', icon: 'sensory' },
  ];

  // If user not defined yet, show a loading placeholder
  if (!user) {
    return <View style={styles.loadingContainer}><Text>Loading...</Text></View>;
  }

  const renderServiceCard = ({ item }) => (
    <View style={styles.card} key={item.id}>
      <View style={styles.cardHeader}>
        <View style={styles.iconPlaceholder}>
          {/* Replace with real SVG/Icon as needed */}
          <Text style={styles.iconText}>{iconFor(item.icon)}</Text>
        </View>
        <Text style={styles.cardTitle}>{item.name}</Text>
      </View>
      <Text style={styles.cardDescription}>{item.description}</Text>

      <View style={styles.cardActions}>
        <TouchableOpacity onPress={() => navigation.navigate('ServiceDetail', { serviceId: item.id })} style={styles.learnMoreButton}>
          <Text style={styles.buttonText}>Learn More</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => bookConsultation(item)} style={styles.bookButton}>
          <Text style={styles.buttonText}>Book Consultation</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Simple inline icon mapping (replace with real icons if desired)
  function iconFor(key) {
    switch (key) {
      case 'lab': return '🧪';
      case 'path': return '🧬';
      case 'imaging': return '📷';
      case 'dialysis': return '💉';
      case 'sensory': return '👂';
      default: return '🏥';
    }
  }

  return (
    <View style={styles.container}>
      {/* Header Component */}
      <Header title="Grove Medics" />
      <FlatList
        data={services}
        renderItem={renderServiceCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.servicesList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  servicesList: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  iconPlaceholder: {
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 50,
    marginRight: 10,
  },
  iconText: {
    fontSize: 24,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  cardDescription: {
    fontSize: 14,
    color: '#555',
    marginBottom: 10,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  learnMoreButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 5,
  },
  bookButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
});

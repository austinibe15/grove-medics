import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Header from '../components/Header';

export default function ServiceDetailScreen({ route, navigation }) {
  // Safely read route params with sensible defaults
  const { serviceId = 'lab', serviceName = 'Laboratory' } = route?.params || {};

  // Define detailed descriptions for each service (plain text, no markdown)
  const serviceDetails = {
    lab: {
      description:
        'Medical Laboratory Testing provides comprehensive tests to support diagnosis and treatment. With a wide range of tests, our lab ensures accurate and timely results for various conditions.',
      benefits:
        '• Fast and accurate results\n• Tests for a wide range of conditions\n• Confidential and secure results',
      estimatedTime: '• Estimated wait time: 2-3 days for results',
    },
    path: {
      description:
        'Pathology Services deliver diagnostic pathology services that ensure accurate results, helping in the identification and treatment of diseases. We specialize in molecular diagnostics and other advanced techniques.',
      benefits:
        '• High accuracy in diagnostics\n• Use of advanced technologies\n• Professional pathologists',
      estimatedTime: '• Results available in 1-2 days',
    },
    imaging: {
      description:
        'Medical Imaging services include X-ray, Ultrasound, and MRI services with quick turnaround. Our imaging specialists use state-of-the-art equipment for precise results to assist in diagnosis.',
      benefits:
        '• Fast and reliable imaging results\n• Access to advanced imaging technologies\n• Expert radiologists',
      estimatedTime: '• Results available within 24-48 hours',
    },
    dialysis: {
      description:
        'Dialysis Services offer kidney care for those with kidney disease, providing treatment under the supervision of experienced clinicians in a comfortable setting.',
      benefits:
        '• Treatment provided by expert clinicians\n• Comfortable, private environment\n• Regular treatment sessions',
      estimatedTime: '• Each session lasts approximately 4 hours',
    },
    sensory: {
      description:
        'Sensory Therapy provides treatment for individuals with sensory processing disorders. We use specialized therapies to help improve the sensory experiences and responses of our clients.',
      benefits:
        '• Customized therapy plans\n• Experienced therapists\n• Non-invasive and calming techniques',
      estimatedTime: '• Sessions typically last 30-45 minutes',
    },
  };

  // Retrieve the service details based on serviceId
  const service = serviceDetails[serviceId];

  // If service not found, show a friendly message
  if (!service) {
    return (
      <ScrollView style={styles.container}>
        <Header title="Service not found" />
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>
            The requested service could not be found.
          </Text>
        </View>
      </ScrollView>
    );
  }

  const { description = '', benefits = '', estimatedTime = '' } = service;

  return (
    <ScrollView style={styles.container}>
      <Header title={serviceName} />

      <View style={styles.serviceContent}>
        <Text style={styles.description}>{description}</Text>

        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Benefits:</Text>
          <Text style={styles.detailsText}>{benefits}</Text>
        </View>

        <View style={styles.detailsSection}>
          <Text style={styles.sectionTitle}>Estimated Wait Time:</Text>
          <Text style={styles.detailsText}>{estimatedTime}</Text>
        </View>
      </View>

      {/* Book Consultation Button */}
      <TouchableOpacity
        style={styles.bookButton}
        onPress={() =>
          navigation.navigate('Consultation', { serviceId, serviceName })
        }
        accessibilityRole="button"
        accessibilityLabel={`Book consultation for ${serviceName}`}
      >
        <Text style={styles.buttonText}>Book Consultation</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  serviceContent: {
    marginBottom: 30,
  },
  description: {
    fontSize: 16,
    color: '#2c3e50',
    marginBottom: 20,
  },
  detailsSection: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2980b9',
  },
  detailsText: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  bookButton: {
    backgroundColor: '#2ecc71',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  notFound: {
    marginTop: 20,
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 16,
    color: '#555',
  },
});
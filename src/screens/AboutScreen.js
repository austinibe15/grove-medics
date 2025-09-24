import React, { useRef } from 'react';  
import {  
  View,  
  Text,  
  StyleSheet,  
  Image,  
  ScrollView,  
  Animated,  
  Dimensions,  
  FlatList,  
} from 'react-native';  
import Header from '../components/Header';  

const { width } = Dimensions.get('window');  
const GRID_COLUMNS = 3; // 3 columns for the grid  
const SPACING = 12;  

// Grove Medics description (exact content)  
const groveDescription = `Grove Medics is a medical laboratory and healthcare services company located at Choba, Port Harcourt, Rivers State, Nigeria. Our mission is to provide high-quality medical laboratory testing and healthcare services to the growing population of Nigeria and its environs.  
With a strong focus on accuracy, reliability, and customer satisfaction, we aim to become a leading healthcare services provider in the region. We are seeking investment to support the establishment and growth of our services. With state-of-the-art equipment and highly skilled professionals, we aim to transform 
the medical laboratory industry in Nigeria.`;  

// Six test/service items  
const testItems = [  
  { id: 'cbc', title: 'Complete Blood Count', icon: require('../../assets/cbc.jpg') },  
  { id: 'bmp', title: 'Basic Metabolic Panel', icon: require('../../assets/bmp.jpg') },  
  { id: 'brain', title: 'Brain Scans', icon: require('../../assets/bs.webp') },  
  { id: 'lipid', title: 'Lipid Panel', icon: require('../../assets/lp.webp') },  
  { id: 'mri', title: 'MRI Scan', icon: require('../../assets/mri.jpg') },  
  { id: 'xray', title: 'X-Ray Scan', icon: require('../../assets/xray.png') },  
];  

// Hero image (adjust path as needed)  
const heroPhoto = require('../../assets/medlab_photo.jpg');  

// Manager data  
const manager = {  
  name: 'Ezenwa Augustine Ibe',  
  title: 'Manager',  
  image: require('../../assets/profile.jpg'),  
  email: 'austinibe@grovemedics.com',  
  phone: '+2347012345678',  
  bio: `Ezenwa Augustine Ibe is a highly skilled professional with a diverse background in both software  
development and healthcare management. As the Manager of Grove Medics, Augustine  brings a wealth of  
expertise in technical healthcare, operations management, and project leadership. With a strong focus  
on excellence, he is committed to ensuring the highest standards of service delivery and customer  
satisfaction.`,  
};  

export default function AboutScreen() {  
  const scrollX = useRef(new Animated.Value(0)).current;  

  const renderTestCard = ({ item }) => (  
    <View style={styles.testCard}>  
      <Image source={item.icon} style={styles.testIcon} resizeMode="contain" />  
      <Text style={styles.testTitle} numberOfLines={2}>{item.title}</Text>  
    </View>  
  );  

  // Hero height: baseline ~200, increase by 10% -> 220  
  const heroHeight = 220;  

  return (  
    <View style={styles.page}>  
      <Header title="About Grove Medics" />  

      <ScrollView contentContainerStyle={styles.container}>  
        {/* Grove Description + Hero image in a single left-aligned block */}  
        <View style={styles.descriptionBlock}>  
          <Text style={[styles.groveDescription, { textAlign: 'justify', lineHeight: 22 }]}>  
            {groveDescription}  
          </Text>  

          <View style={styles.heroWrapLeft}>  
            <Image  
              source={heroPhoto}  
              style={[styles.heroImage, { height: heroHeight, width: width * 0.5 }]}  
              resizeMode="cover"  
            />  
          </View>  
        </View>  

        {/* Manager card with photo, name, and justified bio/details */}  
        <View style={styles.managerCard}>  
          <Image source={manager.image} style={styles.managerImage} resizeMode="cover" />  
          <Text style={styles.managerName}>{manager.name}</Text>  
          <Text style={styles.managerTitle}>{manager.title}</Text>  

          <Text style={[styles.managerBio, { textAlign: 'justify' }]}>
            {manager.bio}
          </Text>  

          <Text style={styles.managerContact}>Email: {manager.email}</Text>  
          <Text style={styles.managerContact}>Phone: {manager.phone}</Text>  
        </View>  

        {/* Services list (test categories) displayed in a 3-column grid */}  
        <Text style={styles.sectionTitle}>Our Services</Text>  
        <FlatList  
          data={testItems}  
          renderItem={renderTestCard}  
          keyExtractor={item => item.id}  
          numColumns={GRID_COLUMNS}  
          columnWrapperStyle={styles.row}  
          contentContainerStyle={styles.testListContainer}  
        />  
      </ScrollView>  
    </View>  
  );  
}

const styles = StyleSheet.create({  
  page: {  
    flex: 1,  
    backgroundColor: '#fff',  
  },  
  container: {  
    padding: 20,  
  },  
  descriptionBlock: {  
    marginBottom: 20,  
    padding: 20,  
    backgroundColor: '#f4f4f4',  
    borderRadius: 10,  
    shadowColor: '#000',  
    shadowOffset: { width: 0, height: 4 },  
    shadowOpacity: 0.1,  
    shadowRadius: 6,  
    elevation: 5,  
  },  
  groveDescription: {  
    fontSize: 16,  
    color: '#333',  
    textAlign: 'justify',  
  },  
  heroWrapLeft: {  
    alignItems: 'flex-start',  
    marginTop: 15,  
  },  
  heroImage: {  
    borderRadius: 10,  
  },  
  managerCard: {  
    marginTop: 20,  
    marginBottom: 20,  
    padding: 20,  
    borderRadius: 10,  
    backgroundColor: '#f4f4f4',  
    shadowColor: '#000',  
    shadowOffset: { width: 0, height: 4 },  
    shadowOpacity: 0.1,  
    shadowRadius: 6,  
    elevation: 5,  
  },  
  managerImage: {  
    width: 100,  
    height: 100,  
    borderRadius: 50,  
    marginBottom: 10,  
  },  
  managerName: {  
    fontSize: 18,  
    fontWeight: 'bold',  
    marginBottom: 5,  
  },  
  managerTitle: {  
    fontSize: 16,  
    color: '#777',  
    marginBottom: 10,  
  },  
  managerBio: {  
    fontSize: 14,  
    color: '#333',  
    marginBottom: 10,  
  },  
  managerContact: {  
    textAlign: 'left',  
    color: '#007bff',  
    fontWeight: 'bold',  
    marginBottom: 5,  
  },  
  sectionTitle: {  
    fontSize: 20,  
    fontWeight: 'bold',  
    marginBottom: 15,  
  },  
  testListContainer: {  
    justifyContent: 'space-between',  
  },  
  row: {  
    justifyContent: 'space-between',  
    marginBottom: SPACING,  
  },  
  testCard: {  
    width: width / GRID_COLUMNS - SPACING * 2,  
    padding: 10,  
    backgroundColor: '#f4f4f4',  
    borderRadius: 10,  
    alignItems: 'center',  
    justifyContent: 'center',  
    marginBottom: SPACING,  
    elevation: 5,  
  },  
  testIcon: {  
    width: '100%',  
    height: 100,  
    marginBottom: 10,  
  },  
  testTitle: {  
    fontSize: 14,  
    fontWeight: 'bold',  
    textAlign: 'center',  
    color: '#333',  
  },  
});

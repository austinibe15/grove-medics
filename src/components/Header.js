import React, { useContext, useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, FlatList, Modal } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';

export default function Header({ title }) {
  const navigation = useNavigation();
  const { signOut } = useContext(AuthContext);
  const [dropdownVisible, setDropdownVisible] = useState(false);

  const onSignOut = async () => {
    try {
      if (typeof signOut === 'function') await signOut();
      navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
    } catch (e) {
      console.warn('Sign out failed', e);
    }
  };

  const menuItems = [
    { key: 'Dashboard', label: 'Dashboard', action: () => navigation.navigate('Dashboard') },
    { key: 'ServiceDetail', label: 'Service Details', action: () => navigation.navigate('ServiceDetail', { serviceId: 'default' }) },
    { key: 'About', label: 'About', action: () => navigation.navigate('About') },  // Correct link to AboutScreen
    { key: 'Consultation', label: 'Book Consultation', action: () => navigation.navigate('Consultation') },  // Correct link to ConsultationScreen
    { key: 'Contact', label: 'Contact', action: () => navigation.navigate('Contact') },
  ];

  const renderMenuItem = ({ item }) => (
    <TouchableOpacity style={styles.menuItem} onPress={() => { setDropdownVisible(false); item.action(); }}>
      <Text style={styles.menuItemText}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.header}>
      <Image source={require('../../assets/grovemedicslogo.jpg')} style={styles.logo} />
      <Text style={styles.title}>{title ?? 'Grove Medics'}</Text>

      <View style={styles.right}>
        {/* Dropdown trigger */}
        <TouchableOpacity onPress={() => setDropdownVisible(true)} style={styles.dropdownToggle} accessibilityLabel="Open navigation menu">
          <Text style={styles.dropdownText}>☰</Text>
        </TouchableOpacity>

        {/* Sign Out button */}
        <TouchableOpacity onPress={onSignOut} style={styles.signOut} accessibilityLabel="Sign out">
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      {/* Dropdown menu - simple modal */}
      <Modal
        transparent
        visible={dropdownVisible}
        animationType="fade"
        onRequestClose={() => setDropdownVisible(false)}
      >
        <TouchableOpacity style={styles.modalBackdrop} onPress={() => setDropdownVisible(false)}>
          <View style={styles.dropdown}>
            <FlatList
              data={menuItems}
              keyExtractor={(item) => item.key}
              renderItem={renderMenuItem}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 64,
    paddingHorizontal: 16,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
  logo: { width: 40, height: 40, resizeMode: 'contain' },
  title: { fontSize: 20, fontWeight: '600', color: '#2c3e50' },
  right: { flexDirection: 'row', alignItems: 'center' },
  signOut: { padding: 8, marginLeft: 16 },
  signOutText: { color: '#3498db', fontWeight: '600' },

  // Dropdown styles
  dropdownToggle: { padding: 8, borderRadius: 6, backgroundColor: '#f5f5f5' },
  dropdownText: { fontSize: 22, lineHeight: 22 },
  modalBackdrop: { flex: 1, justifyContent: 'flex-start', alignItems: 'flex-end', paddingTop: 60, paddingRight: 10 },
  dropdown: {
    width: 200,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    paddingVertical: 6,
  },
  menuItem: { paddingVertical: 12, paddingHorizontal: 14 },
  menuItemText: { fontSize: 16 },
});

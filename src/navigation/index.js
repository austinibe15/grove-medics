import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Screens
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import Dashboard from '../screens/Dashboard';
import AboutScreen from '../screens/AboutScreen';
import ConsultationScreen from '../screens/ConsultationScreen';
import PaymentScreen from '../screens/PaymentScreen';  // Import PaymentScreen
import PaymentConfirmationScreen from '../screens/PaymentConfirmationScreen';  // Import PaymentConfirmationScreen

const Stack = createStackNavigator();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="About" component={AboutScreen} />
        <Stack.Screen name="Consultation" component={ConsultationScreen} />
        
        {/* Add PaymentScreen and PaymentConfirmationScreen */}
        <Stack.Screen name="Payment" component={PaymentScreen} />  
        <Stack.Screen name="PaymentConfirmation" component={PaymentConfirmationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import React, { useContext, useEffect } from 'react';
import { View, Text, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, AuthContext } from './src/context/AuthContext';
import OneSignal from 'react-native-onesignal'; // Ensure correct import

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import Dashboard from './src/screens/Dashboard';
import ServiceDetailScreen from './src/screens/ServiceDetailScreen';
import ConsultationScreen from './src/screens/ConsultationScreen';
import ContactScreen from './src/screens/ContactScreen';
import AboutScreen from './src/screens/AboutScreen';
import Header from './src/components/Header';


const ONE_SIGNAL_APP_ID = '546884d3-1704-48c1-aa5d-bb355e1e3e81';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}

function AppInner() {
  const { loading, user } = useContext(AuthContext);

  useEffect(() => {
    // Ensure that OneSignal is available before calling setAppId
    if (OneSignal) {
      OneSignal.setAppId(ONE_SIGNAL_APP_ID);

      if (Platform.OS === 'ios' || Platform.OS === 'web') {
        OneSignal.promptForPushNotificationsWithUserResponse();
      }

      OneSignal.setNotificationWillShowInForegroundHandler(notificationReceivedEvent => {
        let notification = notificationReceivedEvent.getNotification();
        notificationReceivedEvent.complete(notification);
      });

      OneSignal.setNotificationOpenedHandler(notification => {
        console.log('Notification opened:', notification);
      });

      const registerOneSignalPlayerId = async () => {
        try {
          const deviceState = await OneSignal.getDeviceState();
          const playerId = deviceState?.userId;
          if (playerId && user) {
            const backendBase = 'http://YOUR_BACKEND_HOST:3000';
            await fetch(`${backendBase}/api/users/${user.id}/onesignal`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ playerId }),
            });
          }
        } catch (e) {
          console.warn('Failed to register OneSignal playerId', e);
        }
      };

      if (user) {
        registerOneSignalPlayerId();
      }
    } else {
      console.warn('OneSignal is not available');
    }
  }, [user]);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text>Loading authentication...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={user ? 'Dashboard' : 'Login'}
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
        <Stack.Screen name="Consultation" component={ConsultationScreen} />
        <Stack.Screen name="Contact" component={ContactScreen} />
        <Stack.Screen name="About" component={AboutScreen} />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}

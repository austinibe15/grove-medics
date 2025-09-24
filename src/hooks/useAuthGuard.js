import { useContext, useEffect } from 'react';
import { Alert } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { CommonActions } from '@react-navigation/native';
export function useAuthGuard(navigation) {
const { user } = useContext(AuthContext) || {};

useEffect(() => {
if (user === undefined) return; // loading
if (!user) {
navigation.dispatch(
CommonActions.reset({
index: 0,
routes: [{ name: 'Welcome' }],
})
);
return;
}
if (!user.emailVerified) {
Alert.alert('Email Not Verified', 'Please verify your email to access this section.');
}
}, [user, navigation]);
}

import { useAuthGuard } from '../hooks/useAuthGuard';
export default function DashboardScreen({ navigation }) {
useAuthGuard(navigation);
// ...render
}
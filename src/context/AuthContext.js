import React, { createContext, useState, useEffect, useContext } from 'react';
import { getAuth, onAuthStateChanged } from 'firebase/auth';

// Create a context to manage user state
export const AuthContext = createContext();

// AuthProvider component to wrap your app
export const AuthProvider = ({ children }) => {
const [user, setUser] = useState(null); // Firebase user object
const [loading, setLoading] = useState(true); // Loading state
const auth = getAuth();

useEffect(() => {
const unsubscribe = onAuthStateChanged(auth, (usr) => {
if (usr) {
// Attach email verification status explicitly
const userWithVerificationStatus = { ...usr, emailVerified: usr.emailVerified };
setUser(userWithVerificationStatus);
} else {
setUser(null);
}
setLoading(false);
});

return () => unsubscribe();

}, [auth]);

// Optional: Centralized login/logout helpers (place where you implement actual calls)
const login = async (email, password) => {
// Implement login with Firebase auth here if you want to expose via context
};

const logout = async () => {
// Implement logout with Firebase auth here if you want to expose via context
};

return (
<AuthContext.Provider value={{ user, setUser, loading, login, logout }}>
{children}
</AuthContext.Provider>
);
};

// Optional: a small hook for convenient access in components
export const useAuth = () => {
return useContext(AuthContext);
};

export default AuthContext;
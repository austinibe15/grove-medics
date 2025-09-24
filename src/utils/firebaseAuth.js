import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail } from 'firebase/auth';
import app from './firebaseInit'; // Import the centralized initialized app

const auth = getAuth(app);

// Register user function
export const registerUser = async (email, password) => {
try {
const userCredential = await createUserWithEmailAndPassword(auth, email, password);
await sendEmailVerification(userCredential.user); // Send verification email
return userCredential; // Return the user credential
} catch (error) {
let errorMessage;
switch (error.code) {
case 'auth/email-already-in-use':
errorMessage = 'This email is already in use.';
break;
case 'auth/invalid-email':
errorMessage = 'The email address is not valid.';
break;
case 'auth/weak-password':
errorMessage = 'Password is too weak. It must be at least 6 characters.';
break;
default:
errorMessage = error.message || 'An unknown error occurred during registration.';
}
throw new Error(errorMessage);
}
};

// Login user function
export const loginUser = async (email, password) => {
try {
const userCredential = await signInWithEmailAndPassword(auth, email, password);
return userCredential; // Return user credential
} catch (error) {
let errorMessage;
switch (error.code) {
case 'auth/user-not-found':
errorMessage = 'No user found with this email.';
break;
case 'auth/wrong-password':
errorMessage = 'Incorrect password. Please try again.';
break;
case 'auth/invalid-email':
errorMessage = 'The email address is not valid.';
break;
default:
errorMessage = error.message || 'An unknown error occurred during login.';
}
throw new Error(errorMessage);
}
};

// Password reset function
export const resetPassword = async (email) => {
try {
await sendPasswordResetEmail(auth, email); // Sends password reset email
return 'Password reset email sent! Please check your inbox.';
} catch (error) {
let errorMessage;
switch (error.code) {
case 'auth/invalid-email':
errorMessage = 'The email address is not valid.';
break;
case 'auth/user-not-found':
errorMessage = 'No user found with this email address.';
break;
default:
errorMessage = 'An error occurred. Please try again later.';
}
throw new Error(errorMessage);
}
};

// Export default for convenience
export default { loginUser, registerUser, resetPassword };
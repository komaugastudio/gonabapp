import { getToken, onMessage } from 'firebase/messaging';
import messaging from '../config/firebase';

// Request notification permission and get token
export const requestNotificationPermission = async () => {
  try {
    const token = await getToken(messaging, {
      vapidKey: process.env.REACT_APP_FIREBASE_VAPID_KEY
    });

    if (token) {
      console.log('Notification token:', token);
      // Send this token to backend to store for sending push notifications
      localStorage.setItem('notificationToken', token);
      return token;
    } else {
      console.log('No notification token received');
    }
  } catch (error) {
    console.error('Error getting notification permission:', error);
  }
};

// Listen for incoming messages
export const onMessageListener = () => {
  return new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      console.log('Message received:', payload);
      resolve(payload);
    });
  });
};

// Send notification (backend will use this token)
export const sendNotification = (title, options = {}) => {
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, {
      icon: '/favicon.ico',
      ...options
    });
  }
};

// Setup notifications on app load
export const setupNotifications = async () => {
  if (!messaging) {
    console.warn('Firebase messaging not available');
    return;
  }

  // Request permission
  const permission = Notification.permission;
  
  if (permission === 'default') {
    const granted = await Notification.requestPermission();
    if (granted === 'granted') {
      await requestNotificationPermission();
    }
  } else if (permission === 'granted') {
    await requestNotificationPermission();
  }

  // Listen for messages
  try {
    onMessageListener();
  } catch (error) {
    console.warn('Could not setup message listener:', error);
  }
};

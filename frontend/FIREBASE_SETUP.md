# 🔥 Firebase Integration Guide untuk GOONAB

Firebase telah diintegrasikan ke aplikasi GOONAB untuk mendukung fitur:
- Push notifications
- Real-time user authentication
- Cloud messaging
- Analytics

---

## 📋 Setup Firebase

### 1. Install Firebase Dependencies

```bash
npm install firebase
```

### 2. Konfigurasi Environment Variables

Edit file `.env` di folder frontend dan tambahkan:

```env
REACT_APP_FIREBASE_API_KEY=AIzaSyADeE78Dv1AMNsDXuvEkj0oU-Fh2M0Jsa4
REACT_APP_FIREBASE_AUTH_DOMAIN=gonab-app.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=gonab-app
REACT_APP_FIREBASE_STORAGE_BUCKET=gonab-app.firebasestorage.app
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=260585496864
REACT_APP_FIREBASE_APP_ID=1:260585496864:web:3dc151ae2c2a95379bb745
REACT_APP_FIREBASE_MEASUREMENT_ID=G-S34JW64LYN
REACT_APP_FIREBASE_VAPID_KEY=your_vapid_key_from_firebase
```

### 3. Setup Web Push Certificate

1. Buka [Firebase Console](https://console.firebase.google.com)
2. Pilih project "gonab-app"
3. Go to Project Settings → Cloud Messaging
4. Copy "Web Push certificates" dan generate baru jika sudah expired
5. Simpan VAPID key di `.env`

### 4. Import Firebase di App.jsx

```javascript
import { setupNotifications } from './services/notifications';

// Di useEffect:
useEffect(() => {
  setupNotifications();
}, []);
```

---

## 🔧 File Structure

```
frontend/
├── src/
│   ├── config/
│   │   └── firebase.js              # Firebase initialization
│   │
│   ├── services/
│   │   └── notifications.js         # Notification functions
│   │
│   ├── App.jsx                      # Add setupNotifications here
│   └── index.jsx
│
└── .env                             # Add Firebase keys here
```

---

## 💬 Menggunakan Notifications

### Request Permission & Get Token

```javascript
import { requestNotificationPermission } from './services/notifications';

const token = await requestNotificationPermission();
// Send token to backend to store
```

### Listen for Messages

```javascript
import { onMessageListener } from './services/notifications';

onMessageListener();
// Will log incoming messages
```

### Send Local Notification

```javascript
import { sendNotification } from './services/notifications';

sendNotification('Ride accepted!', {
  body: 'Driver Ahmad is coming to your pickup location',
  tag: 'ride-notification'
});
```

---

## 🔌 Backend Integration

### 1. Install Firebase Admin SDK

```bash
npm install firebase-admin
```

### 2. Setup Firebase Admin

```javascript
// backend/src/config/firebase-admin.js
const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

module.exports = admin;
```

### 3. Download Service Account Key

1. Firebase Console → Project Settings → Service Accounts
2. Click "Generate New Private Key"
3. Save as `backend/src/config/serviceAccountKey.json`
4. Add ke .gitignore (JANGAN commit ke Git!)

### 4. Send Push Notification dari Backend

```javascript
const admin = require('firebase-admin');

async function sendPushNotification(token, title, body) {
  try {
    await admin.messaging().send({
      notification: {
        title: title,
        body: body
      },
      webpush: {
        fcmOptions: {
          link: 'https://goonab.id'
        }
      },
      token: token
    });
    console.log('Notification sent successfully');
  } catch (error) {
    console.error('Error sending notification:', error);
  }
}

module.exports = { sendPushNotification };
```

### 5. Contoh: Send Notification Saat Ride Diterima

```javascript
// backend/src/controllers/rideController.js
const { sendPushNotification } = require('../services/notificationService');

exports.acceptRide = async (req, res) => {
  try {
    const ride = await Ride.findById(rideId);
    
    // Accept ride...
    ride.driverId = req.user.id;
    ride.status = 'accepted';
    await ride.save();

    // Get customer's notification token
    const customer = await User.findById(ride.customerId);
    if (customer.notificationToken) {
      await sendPushNotification(
        customer.notificationToken,
        'Ride Accepted! 🎉',
        `Driver ${req.user.name} has accepted your ride`
      );
    }

    res.json({ success: true, data: ride });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
```

---

## 🎯 Notification Use Cases

### 1. Driver Assignment
```
"Driver Dani is arriving your pickup location in 3 minutes"
```

### 2. Order Updates
```
"Your GoFood order is being prepared"
```

### 3. Delivery Notifications
```
"Package delivered! Rate your delivery driver"
```

### 4. Payment Confirmation
```
"Payment of Rp 50,000 received"
```

### 5. Promotions
```
"Get 30% off for your next GoRide! Use code PROMO30"
```

---

## 🧪 Testing Notifications

### Test dari Firebase Console

1. Firebase Console → Cloud Messaging
2. Click "Send your first message"
3. Masukkan title & body
4. Select "Web" platform
5. Pilih target (topic, user segment, atau individual)
6. Schedule atau send immediately

### Test dari Code

```javascript
import { sendNotification } from './services/notifications';

// Di browser console
sendNotification('Test Notification', {
  body: 'This is a test message',
  icon: '/icon.png'
});
```

---

## 🔒 Security Best Practices

### Frontend
- ✅ Never commit .env file dengan API keys
- ✅ Use environment variables untuk semua keys
- ✅ Request notification permission dengan user action
- ✅ Validate notification token sebelum send

### Backend
- ✅ Never commit serviceAccountKey.json ke Git
- ✅ Store keys di environment variables (production)
- ✅ Verify user sebelum send notification
- ✅ Rate limit notification sending
- ✅ Log semua notification sending

---

## 🐛 Troubleshooting

### Error: "Firebase is not defined"
```javascript
// Make sure to import Firebase
import { app } from './config/firebase';
```

### Error: "Notification permission denied"
```javascript
// User harus grant permission dalam browser settings
// Chrome: Settings → Privacy → Notifications
```

### Error: "VAPID key is invalid"
```javascript
// Generate baru dari Firebase Console
// Cloud Messaging → Web Push certificates
```

### Notification tidak terima
```javascript
// Check:
1. Service Worker registered
2. VAPID key valid
3. Token tidak expired
4. User di whitelist (development)
```

---

## 📚 Resources

- [Firebase Console](https://console.firebase.google.com)
- [Firebase Cloud Messaging Docs](https://firebase.google.com/docs/cloud-messaging)
- [Firebase Web SDK](https://firebase.google.com/docs/web/setup)
- [Web Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)

---

## 🎉 Next Steps

1. ✅ Download serviceAccountKey.json
2. ✅ Setup backend Firebase Admin
3. ✅ Implement push notifications di backend
4. ✅ Send test notifications
5. ✅ Monitor notification delivery rates

---

Dibuat untuk GOONAB - GoJek Clone untuk Nabire 🚀

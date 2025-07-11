📱 Phone Tracker App (Lost Phone Security + Intruder Capture)
A React Native Expo SDK 52+ app with an Express + Socket.IO backend hosted on Render. The app allows users to register devices, track lost phones in real-time, and even capture intruder photos on wrong PIN attempts — all securely uploaded to Cloudinary.

🚀 Features
📍 Real-time phone location tracking via Socket.IO

📷 Front camera intruder photo capture on wrong PIN attempt

☁️ Cloud image upload via Cloudinary

🔒 Fake lock screen UI to simulate phone PIN entry

📂 Intruder image gallery with delete and refresh options

✅ Secure device registration and management

🔐 JWT-auth protected endpoints

🌐 Hosted backend via Render

🧰 Tech Stack
Layer	Technology
Frontend	React Native (Expo SDK 52+)
Backend	Node.js + Express
Realtime	Socket.IO
Database	MongoDB
Media	Cloudinary
Storage	Zustand, SecureStore
Hosting	Render

🧭 App Flow
User Registration/Login via email/password.

Device Registration: Once logged in, users register their phone using deviceId and device name.

Tracking Lost Phone:

On a different device, the user logs in.

Sees a list of their devices.

Taps a device to track it on a live map.

Fake Lock Screen Feature:

A hidden route shows a fake login screen.

If the wrong PIN is entered, the app captures a photo using the front camera.

The photo is uploaded to the backend and stored in Cloudinary.

Captured Images Page:

Displays all photos for that device in card format.

Includes a refresh icon to reload latest images.

Trash icon allows users to delete specific intruder photos.

📦 Backend API (Express)
Endpoint	Method	Description
/photo/	POST	Upload image + deviceId (JWT protected)
/photo/:deviceId	GET	Get intruder photos for device
/photo/:id	DELETE	Delete image from DB & Cloudinary

Backend uses:

multer for in-memory file uploads

cloudinary for image storage

JWT authentication middleware

📱 Frontend (React Native)
Uses CameraView from expo-camera for hidden camera capture

PhotoContext to manage intruder image uploads, retrieval, and deletion

DeviceContext to manage user’s registered devices

Clean UI using react-native-paper + Ionicons & FontAwesome

🗃 Folder Structure (client)
bash
Copy
Edit
/screens
  └── HomeScreen.jsx
  └── FakeLoginScreen.jsx
  └── CapturedImage.jsx

/context
  └── DeviceContext.js
  └── PhotoContext.js

/services
  └── intruderService.js
  └── dev-services.js

/api
  └── index.js
✅ Setup Instructions
Backend:
bash
Copy
Edit
cd backend
npm install
# Add .env with MONGO_URI, JWT_SECRET, CLOUDINARY keys
npm start
Frontend:
bash
Copy
Edit
cd mobile-app
npm install
npx expo prebuild
npx expo run:android # (APK build for testing)
🌐 Hosted API
All image uploads and fetches work with a hosted Express API on Render.

🔐 Notes
Only one device per account is recommended (for simplicity)

All endpoints are secured with JWT

App is tested on physical device APK, not Expo Go

📸 Screens Preview (Optional)
You can add screenshots or GIFs here for:

Home screen

Intruder capture screen

Image gallery screen
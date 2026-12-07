# Phone Tracker

**Find a lost phone on a live map, and see who tried to unlock it.** A React Native app with a real-time Node.js backend that photographs wrong-PIN attempts.

<!-- DEMO GIF: record the live map and the intruder photo gallery, save it as docs/demo.gif, then replace this line with:
![Phone Tracker demo](docs/demo.gif)
-->

## How it works

1. Create an account and register your phone in the app.
2. The phone sends its location in the background over a WebSocket connection.
3. If it goes missing, log in on another device, pick the phone from your list and watch it move on a live map.
4. A fake lock screen inside the app asks for a PIN. On a wrong PIN, the front camera takes a photo, which is uploaded to the cloud and appears in the **Captured images** gallery, where you can refresh or delete photos.

The lock screen is an in-app screen that simulates a PIN prompt. It does not replace the phone's real lock screen.

## Key features

- **Live location tracking:** Socket.IO updates, with background location through Expo Task Manager.
- **Intruder photo capture:** hidden front-camera capture on a wrong PIN, stored on Cloudinary.
- **Device management:** register, list and remove your devices.
- **Secure sign-in:** passwords hashed with `bcryptjs`, JWT-protected endpoints, tokens kept in the phone's secure storage.
- **Photo gallery:** view captured images as cards, refresh them and delete them from both the database and Cloudinary.

## Tech stack

| Layer | Tools |
| --- | --- |
| Mobile app | React Native, Expo SDK 52, React Navigation, React Native Paper, `react-native-maps`, `expo-location`, `expo-camera` |
| Backend | Node.js, Express, Socket.IO |
| Database and media | MongoDB (Mongoose), Cloudinary, `multer` |
| Auth | JWT, `bcryptjs`, Expo SecureStore |
| Hosting | API on Render, Android builds with EAS |

## Project layout

```text
client/   Expo React Native app (screens, context, services, background task)
server/   Express + Socket.IO API (routes, controllers, models)
```

## Run it locally

**1. Backend**

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET_KEY=a_long_random_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

```bash
npm start
```

**2. Mobile app** (an Android phone or emulator; Expo Go is not supported because the app uses background location and a custom dev client)

```bash
cd client
npm install
```

In `client/app.config.js`, set `API_BASE_URL` to your backend (for example `http://YOUR_COMPUTER_IP:5000`) and add your own Google Maps API key for Android. Then build and run:

```bash
npx expo prebuild
npx expo run:android
```

## API at a glance

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/auth/register`, `/auth/login` | No | Create an account, get a token |
| POST | `/dev/reg` | Yes | Register a device |
| GET | `/dev/all/:ownerId` | Yes | List a user's devices |
| DELETE | `/dev/del/:id` | Yes | Remove a device |
| POST | `/photo/` | Yes | Upload an intruder photo (multipart) |
| GET | `/photo/:deviceId` | Yes | List a device's intruder photos |
| DELETE | `/photo/:id` | Yes | Delete a photo from the database and Cloudinary |

**Real-time events (Socket.IO):** a tracked phone emits `location_update` with its device ID and coordinates, and the map listens for `location_broadcast`.

## Roadmap

- [ ] Tighten authorization on the device, photo and live-location endpoints, so each user only reaches their own data
- [ ] Authenticated Socket.IO connections with one room per device owner
- [ ] Push notification to the owner when a wrong PIN is entered
- [ ] Location history and a route trail on the map
- [ ] Remote actions: ring the phone, send a message to the screen
- [ ] Automated tests and a CI pipeline
- [ ] iOS build

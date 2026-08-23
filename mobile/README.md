# Uruwa Bazar Nagar Panchayat — Android App

Native Android WebView wrapper for the Uruwa Bazar GIS & MIS Portal.

## Setup

1. Open `mobile/` in Android Studio
2. Set `BASE_URL` in `app/build.gradle.kts`:
   - Debug: `http://10.0.2.2:3000` (emulator → localhost)
   - Release: your deployed frontend URL
3. Build and run

## Features

- Splash screen with Nagar Panchayat branding
- WebView with JS/DOM storage enabled
- Pull-to-refresh (SwipeRefreshLayout)
- Offline error screen with retry
- Back button navigates WebView history
- File upload & download support hooks
- Navigation kept inside app via `shouldOverrideUrlLoading`

## App Name

**Uruwa Bazar Nagar Panchayat** — confirm final name/logo with client.

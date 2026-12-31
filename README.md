# Car Home — Android 5.0+ APK Project

Yeh complete native Android launcher project hai (`minSdk = 21`, Android 5.0 Lollipop+), jisme aapka exact Car Home dashboard bundled hai aur saare native bridges connected hain:

- **Default Home Launcher** (`HOME` + `DEFAULT` + `LAUNCHER`)
- **All Android Apps tab** — `PackageManager` se head unit par installed saari real apps & icons list aur launch karta hai
- **Live Media Controls** — `NotificationListenerService` + `MediaSessionManager` se active song metadata aur Play/Pause/Prev/Next/Mute (CarPlay / ZLink / Spotify / Bluetooth players)
- **JK Tyre TREEL Launcher** — direct app open (`com.treel.jktyre`)
- **File Uploads** — custom car photo & Insurance / PUC / RC scans directly Android gallery/files se upload hote hain
- **Live GPS & Open-Meteo Weather/AQI** — geolocation enabled

## APK Kaise Banayein (2 Easy Options)

### Option 1: Bina Android Studio (GitHub Actions — Sabse Easy!)
1. Is folder (`car-home-android`) ko ek naye GitHub repo me upload/push kar dein.
2. GitHub par **Actions** tab kholein → **`Build Android 5+ APK`** automatically chalega (~2 minute).
3. Complete hone par **`CarHome-Android5plus-APK`** artifact download karein — andar **`app-release.apk`** milega!
4. USB / LocalSend se apne Android 5.0+ car display me copy karke install kar lein.

### Option 2: Android Studio se Local Build
1. [Android Studio](https://developer.android.com/studio) install karke `C:\Users\XPS\.gemini\antigravity\scratch\car-home-android` open karein.
2. **Build → Build Bundle(s) / APK(s) → Build APK(s)** click karein.
3. Ready APK path: `app/build/outputs/apk/debug/app-debug.apk` (ya `release/app-release.apk`).

## Android 5.x / 6.x Tip
Old Android 5/6 car head units par smooth layout ke liye Play Store / APKMirror se **Android System WebView** update rakhna best rehta hai (modern CSS features ke liye).

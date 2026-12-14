# Bigasan live sync: one-time setup (about 10 minutes, all from your phone)

Live sync uses Firebase (Google). The free "Spark" plan is plenty for a small store.
Tip: in Chrome tap the three dots and turn on **Desktop site** if a Firebase page looks cramped.

## 1. Create the Firebase project
1. Open https://console.firebase.google.com and sign in with a Google account.
2. Tap **Create a project**, name it `bigasan`, turn **Google Analytics off**, then **Create**.

## 2. Turn on the database
1. Left menu: **Build > Firestore Database > Create database**.
2. Location: choose `asia-southeast1` (Singapore). Start in **Production mode**. Tap **Enable**.
3. Open the **Rules** tab, delete everything, paste this, then tap **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /stores/{storeId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == storeId;
    }
  }
}
```

## 3. Turn on store sign-in
1. **Build > Authentication > Get started**.
2. **Sign-in method > Email/Password > Enable > Save**.
3. (Optional) **Settings > Authorized domains > Add domain**: `aaronjohn051-sys.github.io`.

## 4. Copy your app settings into GitHub
1. In Firebase, tap the gear next to **Project Overview > Project settings**.
2. Scroll to **Your apps**, tap the web icon `</>`, name it `bigasan`, tap **Register app**.
3. Copy the values inside `firebaseConfig` (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId).
4. On GitHub open `pos/www/firebase-config.js`, tap the pencil, replace each `PASTE_...` value, then **Commit changes**.

GitHub rebuilds the website and the APK automatically (check the **Actions** tab). Install the new APK, or reload the website.

## 5. Connect the phones
1. **Owner's phone, first time only:** type a store email and password (6+ characters) and tap **First time? Create the store account**.
2. **Every other phone:** type the same email and password and tap **Sign in**.
3. Then choose a profile (Owner, Admin 1 to 3) and enter its PIN (1234 at first). Change the PINs in the **You** tab.

Sales, stock, products and profiles now update live on all phones. If a phone goes offline it keeps working and syncs when the internet returns.

## Good to know
- The PIN lock keeps casual users out. Anyone who knows the store email and password can read the store's data, so share them only with people you trust.
- Two phones selling the last kilos at the same moment can push stock slightly below zero.
- Do not share your firebase-config values publicly in chats expecting secrecy; they are safe to be in GitHub, the rules protect the data.
- Free plan limits are generous (about 50,000 reads and 20,000 writes a day). A small store will not reach them.

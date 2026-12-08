# hustlemoney-tracker-web

A mobile-friendly, browser-based income and expense tracker.

## Files

- `index.html` - page structure and application markup
- `styles.css` - responsive visual design
- `app.js` - state, translations, transactions, charts, PIN protection, and exports
- `sw.js` - offline service-worker cache
- `manifest.webmanifest` - installable web-app metadata
- `tutorial.html` - full bilingual tutorial page
- `tutorial.css` - tutorial page layout
- `tutorial.js` - English/French tutorial content
- `firebase-config.js` - Firebase web configuration
- `firestore.rules` - basic authenticated Firestore access rules
- `firebase.json` - Firebase Hosting/Firestore configuration

## Firebase setup

1. Open **Firebase Console > Authentication > Sign-in method**.
2. Select **Add new provider**.
3. Enable **Anonymous** and save.
4. Open **Firebase Console > Firestore Database** and create the database.
5. Publish [firestore.rules](firestore.rules) in the Firestore Rules tab.
6. Deploy the web app files to GitHub Pages or Firebase Hosting.
7. Open the app once to create the shared 4-digit PIN.
8. Open the app on another device using the same PIN to view and update the same entries.

The error `Firebase: Error (auth/admin-restricted-operation)` means Anonymous Authentication is disabled. It will remain until the provider is enabled in Firebase.
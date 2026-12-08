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

1. In Firebase Authentication, enable the **Anonymous** provider.
2. Create a Cloud Firestore database.
3. Publish `firestore.rules` in the Firestore Rules tab.
4. Deploy the web app files to GitHub Pages or Firebase Hosting.
5. Open the app once to create the shared 4-digit PIN.
6. Open the app on another device using the same PIN to view and update the same entries.
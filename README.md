# HustleMoney Tracker

A browser-based multi-company income and expense tracker with Firebase synchronization and manager-approved employee changes.

## Roles and registration

- **Company manager:** Register a company from the app. The first account becomes that company's manager.
- **Employee:** Ask the company's manager for an invite code in the format `AB-123-4`, then choose **Join as employee** and register with a personal email, full name, and password.
- **Employee permissions:** Add transactions, view shared records, and submit edit/delete requests. Employees cannot directly update or delete saved transactions.
- **Manager permissions:** Edit transactions, approve or reject employee requests, undo or clear records, and create or revoke employee invite codes.
- **Insights:** Compare income and expenses by category, filtered to a selected month or all months.

Roles and access are enforced by Firestore Security Rules, not only by the interface. An invite code is a secret: anyone who has it can join that company as an employee. The employee's registered name and email are shown with their transactions and edit requests so managers can identify who entered or requested a change.

## One-time Firebase deployment setup

The app's Firebase project owner must complete these steps once before customers can register:

1. Enable **Email/Password** under **Firebase Console > Authentication > Sign-in method**.
2. Create a Cloud Firestore database.
3. Publish [`firestore.rules`](firestore.rules).
4. Add the deployed website host under **Authentication > Settings > Authorized domains**.
5. Set the public web-app configuration in [`firebase-config.js`](firebase-config.js), then deploy the app.

After deployment, each business can register itself in the app. Businesses do not need Firebase Console access, and managers invite employees from the **Manager** tab. Firebase Authentication and Firestore remain hosted in the Firebase project configured by the app owner; this setup does not create a separate Firebase project for each customer.

Existing accounts without a user profile continue to use the legacy `main` business and are assigned a profile at their next sign-in. Existing transaction records are not moved or deleted.

## Project files

- `index.html` - application markup and role-specific panels
- `styles.css` - responsive light theme
- `app.js` - registration, sign-in, tenant selection, transactions, approvals, and Firebase synchronization
- `firebase-config.js` - Firebase web-app configuration
- `firestore.rules` - server-enforced registration, invite, member, transaction, and approval permissions
- `firebase.json` / `firestore.indexes.json` - Firebase deployment configuration
- `sw.js` - offline app shell cache
- `tutorial.html`, `tutorial.css`, `tutorial.js` - user guide
- `manifest.webmanifest`, `logo.png` - installable app metadata and brand image

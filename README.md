# RideBite

A mobile-first ride-booking + food-delivery starter built with plain HTML/CSS/JS, Firebase Authentication, Cloud Firestore and Firebase Hosting. This is a functional MVP scaffold; it is not a substitute for a production operations backend, payment integration, maps/routing provider, identity verification, or legal review.

## Project structure

```text
ridebite/
├── index.html
├── styles.css
├── app.js
├── firestore.rules
├── firestore.indexes.json
├── firebase.json
├── .firebaserc.example
└── README.md
```

## 1. Create Firebase project (Spark)

1. Open https://console.firebase.google.com/ and create a project.
2. Keep the project on the no-cost Spark plan. Add a Web App in Project settings and copy its Firebase web config.
3. In **Authentication → Sign-in method**, enable **Email/Password** and **Google**. Configure the authorized domain for your eventual Hosting domain.
4. In **Firestore Database**, create a database in production mode. Choose a region close to your users; the database region cannot be changed later.
5. Paste the web config values into `firebaseConfig` at the top of `app.js`. Do not paste service-account JSON, private keys, or Admin SDK credentials into browser code.
6. The Firebase web config is not a secret. Security must come from Authentication, Firestore Rules, App Check and server-side controls.

## 2. Local preview

Install Node.js and Firebase CLI:

```bash
npm install -g firebase-tools
firebase login
```

From this directory, select your Firebase project and run:

```bash
firebase use --add
firebase emulators:start
```

For a simple static preview you can also run `python -m http.server 8000` and open `http://localhost:8000`; Firebase Authentication requires the preview hostname to be an authorized domain.

## 3. Create the first admin (no public admin signup)

1. Create the intended admin account in **Firebase Console → Authentication → Users → Add user** using email/password. Do not expose an admin registration form.
2. Copy that account's UID.
3. In **Firestore → Data**, create a top-level collection named `admins` and a document whose document ID is exactly that UID. It can contain a small marker such as `{ "createdAt": <timestamp> }`.
4. The admin then signs in at `https://YOUR_HOST/admin`. Admin authorization is checked against the `admins/{uid}` document (or the `admin: true` custom claim). The document is not writable by clients. Alternatively, assign a custom claim using a trusted Admin SDK environment, never from browser JavaScript.
5. Keep at least two trusted administrators only if your operational policy requires it. Remove an admin document to revoke document-based admin access.

The Admin SDK/custom-claim route requires a trusted server or secure local environment. Never deploy service-account keys to Hosting.

## 4. Deploy rules and hosting

Create `.firebaserc` from `.firebaserc.example` or use `firebase use --add`, then:

```bash
firebase deploy --only firestore:rules,firestore:indexes,hosting
```

Or deploy all configured Firebase resources with:

```bash
firebase deploy
```

Open the Hosting URL. The first user sign-in requires choosing Customer or Rider. The chosen role is written once and later sign-ins route to that role. Riders must provide a vehicle type and registration number.

## 5. Firestore data model

- `users/{uid}`: name, phone, role (`customer` or `rider`), rider vehicle, createdAt, online, disabled.
- `jobs/{jobId}`: kind (`ride` or `food`), customer and rider metadata, status, pickup/drop, fare, timestamps and food items as applicable.
- `config/app`: branding, fare table and restaurant/menu data.
- `admins/{uid}`: admin allow-list marker, provisioned only through Console or trusted Admin SDK.

## 6. Test checklist

- [ ] Customer: choose Customer, sign up with email/password, confirm `users/{uid}.role == customer`, sign out/in and verify direct routing to `/customer`.
- [ ] Rider: choose Rider, enter vehicle type and number, sign up, confirm profile fields and direct routing to `/rider` on next sign-in.
- [ ] Ride: as customer create a ride request; as rider go online and verify it appears without refreshing.
- [ ] Accept race: sign in as two riders and attempt to accept the same request; exactly one transaction should succeed.
- [ ] Lifecycle: accepted → Start trip → ongoing → Complete → completed; verify history/earnings.
- [ ] Food: configure a restaurant and dish as admin, add to cart as customer, place delivery order and accept as rider.
- [ ] Admin: provision a user in `admins/{uid}`, sign in at `/admin`, update fares/branding/menu, disable and re-enable a test account.
- [ ] Access denied: sign in at `/admin` with an ordinary account; it must be signed out and show Access denied.
- [ ] Rules: test direct Firestore writes as a customer/rider to another user's profile, config, another customer's job, and a job already accepted by another rider; all must be denied.

## Important production hardening before launch

This starter deliberately keeps infrastructure lean for Spark, but a public ride/food marketplace needs additional controls before real users or money are involved:

- The browser currently estimates fares and writes job records. Move fare calculation, job creation validation, dispatch, cancellation policy, and payment settlement to trusted Cloud Functions or another authenticated backend. Cloud Functions generally require the Blaze billing plan; monitor costs and configure budgets before enabling them.
- Add Firebase App Check, rate limits/abuse controls, phone verification, rider KYC/vehicle-document checks, incident/support workflows, privacy/terms pages, data-retention policy and audit logs.
- Integrate a maps/geocoding/distance provider for real route distance and live GPS. This demo accepts a customer-entered distance; it does not provide GPS tracking or turn-by-turn navigation.
- Add a payment gateway only through a trusted backend. Never store card data or payment secrets in Firestore/client code.
- For large datasets, add pagination, composite indexes, Cloud Monitoring and automated rules tests. The included dashboard reads the current job/user collections and is intended for a small demo dataset.
- Firestore cannot itself revoke Firebase Authentication sessions. The app checks the `disabled` profile on entry, but a determined user may retain an Auth session. For strict account suspension, use a trusted backend to disable the Auth user and revoke refresh tokens.
- Consider changing `allow read: if signedIn()` on config to a narrower public config document if you later store any non-public settings. Never place secrets in `config/app`.

## Notes

- Phone OTP is intentionally not enabled in this baseline. It requires enabling Phone Authentication, reCAPTCHA/authorized-domain setup and an SMS verification UX; add it after the email/Google flow is tested.
- Google sign-in uses a popup. On mobile browsers, test popup behavior and consider Firebase's redirect flow if needed.
- No payment, SMS, push notification, geolocation, or map API is included in this MVP.

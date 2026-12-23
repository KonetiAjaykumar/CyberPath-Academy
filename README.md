# CyberPath Academy v2

A static, mobile-friendly independent cybersecurity learning platform. It replaces the original browser-local fake accounts with a real Firebase Authentication and Cloud Firestore integration, with verified sign-in required for lessons, labs and practice tools. The design retains CyberPath's professional light and dark themes. It does not implement live attacks, port scans, a fabricated mentor, fake student numbers, or unverified certification.

## What is included

- 16 paths, 145 lessons/practice guides (including 12 existing interactive labs, 28 advanced security activities, 7 portfolio capstones and a final integrated mastery challenge)
- 33 networking chapters, 50 original diagrams (including 3 annotated Packet Tracer interface guides), CLI configuration and verification steps
- Computer fundamentals, Linux exercises for your own VM, cybersecurity fundamentals, web defense, SOC sample-log and incident exercises, networking/NOC interview prep and career practice
- Four role-based beginner-to-career roadmaps: IT support/help desk, network/NOC, SOC L1, systems/operations. Includes 28 new Windows, computer support, system operation and job-readiness lessons plus four portfolio capstones. Roadmaps track activities and list next steps. No placement or certification is promised.
- Interview toolkit: 24 role-specific interview prompts with revealable talking points, self-rating, and local résumé outline, project README, and application tracker downloads.
- Browser workbench: IPv4 subnet calculator, a simplified local LAN simulator, in-memory Linux command trainer and searchable beginner glossary. All run locally with no network scans or shell execution.
- Dedicated Labs tab: 12 interactive browser cases with answer checks and 57 linked guided lessons for Packet Tracer, Linux, SOC and web security. Evidence is synthetic and no commands or network scans execute in the browser. Reproduce exercises in your own lab tools.
- Required knowledge checks across all 145 activities (224 question prompts); existing completion records remain unchanged. New advanced courses cover security engineering, incident response, IAM/cloud and application security. The final challenge includes 12 integrated questions and self-reported portfolio evidence. Completion is a learning milestone, not a guarantee of mastery, independent assessment, certification or employment.
- Quiz feedback, self-checks, path progress, account-based learning, personal completion and practice XP
- Email/password registration, sign-in, verification and reset with Firebase, plus Google sign-in via Firebase Auth; no passwords are saved by this app
- Firestore stores validated completion records per verified user; rules permit each account to read/write only its own records
- No public forum/leaderboard/certification or admin panel until a verified, moderated backend and appropriate rules are implemented

## Preview locally

Open a terminal in this folder and run:

```sh
python -m http.server 8000
```

Visit http://localhost:8000. Do **not** double-click index.html: the site uses JavaScript modules and loads curriculum JSON over HTTP. Without Firebase configuration, the public home and course catalog remain available but protected learning views stay locked.

## Connected Firebase project (setup completed)

CyberPath Academy now points to the dedicated Spark-plan Firebase project `cyberpath-academy-ce20b` owned by the personal Gmail account selected by the project owner. Email/password and Google sign-in are enabled, GitHub Pages domain is authorized, and an eight-character minimum password policy is enforced. Firestore default database is located in Mumbai (asia-south1). The provided security rules are published; Firebase Rules Playground verified guest denial, owner allow, and cross-account denial. Analytics, Gemini setup and paid backups were not enabled.

The following steps document how to reproduce or migrate the setup.

1. In https://console.firebase.google.com/, create a **new, dedicated project** for CyberPath Academy. Do not reuse an unrelated production project. Start with Spark/free plan; do not enable paid services or billing unless you intentionally choose them.
2. Project settings → Your apps → Add a Web app. Copy the public JavaScript Firebase config object.
3. Replace `export const firebaseConfig = null;` in `firebase-config.js` with that object. Never add a service-account key, OAuth client secret, private key or personal password.
4. Authentication → Sign-in method: enable Email/Password. Optionally enable Google and configure the support email. Use a strong password policy (at least eight characters) and email enumeration protection. Authentication → Settings → Authorized domains: add your actual GitHub Pages host (for this site, `konetiajaykumar.github.io`) if not already authorized. Add localhost for local development if needed.
5. Firestore Database → Create database in **production mode**. Choose a suitable region. In Firestore Rules, publish the provided `firestore.rules` **to this project only**, not to a different app's database. Never use unrestricted test mode. All unmatched collections are denied by default.
6. Publish an accurate privacy policy with your contact details, account data deletion process, data location/retention and learner age/consent guidance before opening signups. If serving children, obtain appropriate privacy/legal guidance. The public homepage and catalog need no personal account.
7. Test registration, verification email, login, logout, password reset, Google popup and progress syncing on two browsers. Test separate accounts cannot read or modify each other's data. Keep protected views locked if account services are unavailable.
8. Review Firebase free quota and current terms. This app has no billing mechanism. If the service reaches a quota, handle the problem rather than enabling billing silently.

Official references:
- https://firebase.google.com/docs/web/setup
- https://firebase.google.com/docs/auth/web/password-auth
- https://firebase.google.com/docs/auth/web/google-signin
- https://firebase.google.com/docs/firestore/security/rules-conditions

**Important:** The actual public Firebase web configuration is included. Firebase Authentication and Firestore are configured; confirm real end-to-end registration, verification, Google popup and sync on the live website before announcing them as tested. Previously saved guest progress is not automatically merged into an account. The login requirement is an interface gate; this public static site still publishes curriculum and source assets. Server-side content confidentiality would require hosting content behind authenticated access rules. The UI does not display sensitive private records or simulate a signed-in identity.

## Deploy to existing GitHub Pages

Back up the current branch before replacing its frontend. The live-ready version uses a flattened static frontend at the repository root (cp-*.png diagrams and cp-*.json curriculum). The old css/ and js/ directory files are retained in repository history but are not loaded by the new index.html. Place the contents of this folder in the root of `KonetiAjaykumar/CyberPath-Academy`, the new index.html does not reference the previous mock-auth scripts. The included public web config points to the connected CyberPath project; never add private credentials to the repository. Commit and push on a new branch first, verify the preview, then merge to the branch configured for GitHub Pages. Ensure GitHub Settings → Pages → selected branch and /(root) match the deployment. The application uses relative asset paths and hash routes for compatibility with repository subpaths.

Development source references are linked on the About screen. All original networking illustrations are included as assets. The course does not claim professional accreditation. Lab devices/ports may vary by Packet Tracer version.

## Technical scope and testing

Static ES modules, CSS, JSON, Firebase browser SDK 12.7.0. Firestore document shape: /users/{uid}/progress/{lessonId} with `done: true`, `updatedAt: serverTimestamp()`. The progress indicator is self-reported practice, not proof of certification. All rendered content escapes dynamic text; no untrusted user HTML is supported. The account service is never simulated.

Firebase Emulator Suite can be used for rule tests. Install Firebase CLI with Node and Java as required. Create a separate copy of firebase-config.js for testing using a demo project ID and set emulator=true; run `firebase emulators:start --only auth,firestore --project demo-cyberpath`. Restore emulator=false and supply the real config only after testing. Never deploy demo configuration to production.

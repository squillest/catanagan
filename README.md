# CATANAGAN multiplayer: setup

1. console.firebase.google.com > Add project.
2. Build > Authentication > Get started > enable **Anonymous**.
3. Build > Realtime Database > Create database (locked mode). Copy its URL.
4. Project settings > Your apps > add a **Web app**; copy the config into `firebase-config.js` (include `databaseURL`).
5. In this folder:
   npm i -g firebase-tools
   firebase login
   firebase use --add          # pick your project
   firebase deploy             # publishes hosting + database rules
6. Open the hosting URL. One person: name > Create room. Friends: name + code > Join room. Host picks rules > Start game.

Local testing: `firebase emulators:start` or `npx serve` (anonymous auth won't work from file://).
Notes: game state is one JSON string at games/CODE/state; players only act on their own turn (enforced in the client). Hands are in the shared state, so this is built for friends, not strangers.

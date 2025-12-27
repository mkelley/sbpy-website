# sbpy website

This repository contains the sbpy web site, https://sbpy.org.

# How to

## Initial setup

Requires: node.js

1. `npm install -g firebase-tools`.

2. `firebase login`.

3. `cd functions && npm install`

## Update content

1. Make changes.

2. Test serving locally with `firebase emulators:start`.

3. Make changes...test...changes...test.

4. Commit to repo.

5. Deploy with `firebase deploy`.

## Serve data

A Firebase function serves data from Firebase storage. Files placed in the data/ folder have read-only access, and are accessible via Firebase hosting's /data route (configured in firebase.json).

# Turning on "Back up to Google Drive"

mellodii can save backups to each person's **own** Google Drive. They sign in with their own Google account.
The backups go into a hidden app folder in their Drive, and there is still no mellodii server.

The feature stays hidden until you give the build an OAuth client ID. You make that ID once, in your own Google Cloud project, and it's free.

## 1. Make a Google Cloud project

1. Go to <https://console.cloud.google.com/> and sign in with the Google account you want to own the app.
2. Create a new project, for example `mellodii`.

## 2. Turn on the Google Drive API

1. Go to **APIs & Services → Library**.
2. Search for **Google Drive API** and click **Enable**.

## 3. Set up Google Auth (the consent screen)

Open **Google Auth Platform** (APIs & Services → OAuth consent screen). If asked, click **Get started**.

1. **Branding:** fill in the app name (`mellodii`), a support email and a developer contact email.
   A logo, home page and privacy policy link are optional for now (see step 6).
2. **Audience:** choose **External**.
3. **Data access → Add or remove scopes:** add only this scope:
   `https://www.googleapis.com/auth/drive.appdata`
   Google lists it as **non-sensitive**, so no scope review is needed. Don't add the full `drive` scope.

## 4. Create the client ID

1. Go to **Google Auth Platform → Clients → Create client**.
2. Application type: **Web application**. Name: `mellodii web`.
3. Under **Authorized JavaScript origins**, add every address the app is opened from. Use the scheme and host only, with no path:
   - your live site, for example `https://mellodii.example.com`
   - `http://localhost:5173` (the `npm run dev` server)
   - `http://localhost:4173` (the `npm run preview` server)
4. Leave **Authorized redirect URIs** empty. The pop-up sign-in doesn't use them.
5. Click **Create** and copy the **Client ID** (it ends in `.apps.googleusercontent.com`).
   Ignore the client secret: a browser app never uses it.

Changes to origins can take from a few minutes to a few hours to start working.

## 5. Put the client ID in the build

1. Copy `.env.example` to `.env` in the project folder.
2. Set the ID:
   ```
   VITE_GDRIVE_CLIENT_ID=1234567890-abc123.apps.googleusercontent.com
   ```
3. Run `npm run build` and deploy as usual.

The client ID isn't a secret. It ends up in the page anyway, and Google only accepts it from the origins you listed in step 4.

**Quick test without rebuilding:** open the app, open the browser console, and run the line below. Then reload.
```
localStorage.setItem("mellodii-gclient","YOUR_CLIENT_ID")
```

## 6. Let buyers use it (publishing)

- While the app is in **Testing**, only the Google accounts you add under **Audience → Test users** can sign in.
  The limit is 100 test users, and Google signs them out after 7 days.
- To let any buyer sign in, go to **Audience** and click **Publish app** (status **In production**).
  Because mellodii asks only for the non-sensitive `drive.appdata` scope, scope verification isn't required.
- **Optional, recommended:** complete **brand verification** so Google shows the mellodii name and logo on the sign-in screen instead of just your domain.
  This needs a verified domain for your home page, plus a privacy policy page on that domain.

## What buyers see

**Settings → Data → Back up to Google Drive:**
- **Connect Google Drive** opens Google's sign-in window and makes the first backup straight away.
  If that Drive already has mellodii backups, it shows the restore list instead, so nothing gets overwritten by accident.
- **Back up now** and **Restore…** do what they say. Restoring replaces the data on that device, and the old data is kept for one undo.
- The newest 10 backups are kept, and older ones are deleted automatically.
- **Automatic backups:** at most twice a day, only while the app is open and the Google sign-in is still valid.
  Google's sign-in lasts about an hour, and mellodii never opens a surprise sign-in pop-up.
- **Disconnect** removes mellodii's access to their Drive. The backups stay in their Drive until they delete them in
  Google Drive → Settings → Manage apps → mellodii → Delete hidden app data.

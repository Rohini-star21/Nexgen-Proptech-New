# Forms to Email: setup guide (Google Apps Script)

When a visitor fills the **Contact form** or the **Newsletter subscribe box**, a neat email with the NexGen logo
is sent to **rohiniancha@gmail.com**. No server is needed; Google Apps Script does the sending for free.

Flow: website form -> Apps Script web app (Google) -> email to rohiniancha@gmail.com

## Step 1: Create the script
1. Sign in to Google with the account that should SEND the emails (best: rohiniancha@gmail.com).
2. Open https://script.google.com and click **New project**.
3. Delete the sample code, open `apps-script/Code.gs` from this project, copy everything and paste it.
4. Top of the file: check `RECIPIENT` is `rohiniancha@gmail.com`. Click **Save** (disk icon).

## Step 2: Test it
1. In the function list at the top select **testContact**, click **Run**.
2. Google asks for permission: **Review permissions** -> choose your account -> **Advanced** -> **Go to (project name) (unsafe)** -> **Allow**.
   (It says unsafe only because you wrote the script yourself and Google has not reviewed it.)
3. Check the inbox of rohiniancha@gmail.com (and Spam): a "New enquiry from Test Visitor" email with the logo should arrive.
4. Run **testNewsletter** the same way.

## Step 3: Publish as a web app
1. Click **Deploy** -> **New deployment**.
2. Click the gear icon next to "Select type" -> **Web app**.
3. Description: `NexGen forms`. **Execute as: Me**. **Who has access: Anyone**.
4. Click **Deploy** and copy the **Web app URL** (starts with https://script.google.com/macros/s/ and ends with /exec).
5. Open that URL in a browser once: you should see `{"ok":true,"message":"NexGen form endpoint is running"}`.

## Step 4: Connect the website
1. Open `src/config.js`.
2. Replace `PASTE_YOUR_WEB_APP_URL_HERE` with the Web app URL (keep the quotes).
3. Run `npm run dev`, open the Contact page, fill the form, press Send.
4. Also test the Subscribe box on the Home page.
5. For the live site run `npm run build` and upload the `dist` folder.

## If you change Code.gs later
Save, then **Deploy -> Manage deployments -> pencil icon -> Version: New version -> Deploy**.
The URL stays the same. (Saving alone does not update the live version.)

## What is included
- Branded HTML email: logo, blue title band, details, footer.
- Pressing Reply in Gmail answers the visitor directly (reply-to is set to the visitor's email).
- Safety: HTML in messages is escaped, one email per person per minute, hidden anti-bot field, length limits.
- Sending states on the website: "Sending...", success message, and an error message if something fails.

## Limits and tips
- A normal Gmail account can send about 100 emails per day through Apps Script (about 1500 for Google Workspace).
- Emails come from the Google account that owns the script, with the display name "NexGen Proptech Website".
- If you send from rohiniancha@gmail.com to itself, check the Inbox and Sent; add a filter if you want a label.
- The web app URL is public by design (the website must call it). The safety checks above limit misuse.
- To change the email text or colours, edit the `layout()`, `sendContactEmail()` and `sendNewsletterEmail()` functions.

## Troubleshooting
| Problem | Fix |
|---|---|
| Website says "could not be sent" | URL not pasted in `src/config.js`, or deployment access is not "Anyone" |
| No email arrives | Check Spam; run `testContact` in the editor and read the Execution log |
| Changes in Code.gs have no effect | Create a New version in Manage deployments |
| "Authorization required" | Repeat the permission steps in Step 2 |

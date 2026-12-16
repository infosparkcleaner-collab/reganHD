# Quote form leads: Google Sheet + email alert

The quote form posts to `src/app/api/quote/route.ts`, which forwards the lead (server to server) to the
**same Google Apps Script web app the Spark site uses**. For each Regan HD lead the script:

1. adds a row to the **"Regan HD"** tab of the "Spark WebSite Leads" spreadsheet (the tab is created on the first lead), and
2. emails an alert to **info@reganhd.com**, with Reply-To set to the customer.

Spark's own enquiries are untouched: they still go to the "Enquiries" tab and Spark's admin address.

```
quote form ─► /api/quote (validates, adds token) ─► Apps Script /exec
                                                     ├─► row in tab "Regan HD"
                                                     └─► email to info@reganhd.com
```

The script source lives in the Spark repo: `spark/integration/apps-script/Code.gs`. Regan posts carry
`site: "regan-hd"` and a secret token; the script refuses Regan posts without the right token.

## Columns ("Regan HD" tab)

`Received (Toronto) · Name · Company · Email · Phone · Needs · FMSI number · Lining · Quantity · Cores · Details · Page`

## One-time setup (Apps Script editor, signed in as the account that owns the sheet)

1. **Paste the new script.** Open the sheet > Extensions > Apps Script. Replace `Code.gs` with the Spark
   repo's `integration/apps-script/Code.gs` and save.
2. **Set the token.** Project Settings (gear) > Script Properties > Add property:
   - Property: `REGAN_HD_TOKEN`
   - Value: the same value as `LEADS_TOKEN` (in `.env.local` here, and in Vercel).
3. **Test.** In the editor run `testReganSheet` (writes one sample row to "Regan HD") and `testReganEmail`
   (sends one sample alert to info@reganhd.com; check spam the first time). Delete the sample row.
4. **Publish the new version.** Deploy > Manage deployments > pencil on the existing web app >
   Version: **New version** > Deploy. The `/exec` URL stays the same, so the Spark site needs no change.
   Saving code alone does not update a deployment.
5. **Check.** Open `<exec URL>?check=1`: it should show `"reganTab":"Regan HD"` and `"reganTokenSet":true`.

## Site configuration

Set in `.env.local` (local) and in Vercel > Settings > Environment Variables (production):

```
LEADS_WEBHOOK_URL=<the Spark script /exec URL>
LEADS_TOKEN=<same value as the REGAN_HD_TOKEN script property>
```

Without both, the form still validates but tells the visitor nothing was sent.

## Notes

- Alerts are sent through the Gmail account that owns the script, so they arrive "from" that account with
  the sender name "Regan HD website". That account shares its daily quota (about 100 emails/day on a free
  account) between Spark and Regan HD.
- The alert email has no sheet link on purpose: the spreadsheet also holds Spark's leads. Share only the
  "Regan HD" tab's data with the client if they need it (for example with a separate sheet that uses
  `IMPORTRANGE`), not the whole spreadsheet.
- If the alert email fails, the row is still saved and the site logs the error; the visitor sees success.

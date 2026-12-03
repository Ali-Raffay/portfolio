# Contact form setup

The contact form sends each message to two places. Each one switches on when its keys are set in `.env` (locally) or in Vercel's environment variables (live site):

1. **EmailJS:** a lead email to raffayrizvi2005@gmail.com, plus an optional auto-reply to the visitor.
2. **Google Sheet:** one row per lead on a "Leads" tab.

If neither is set, the form opens the visitor's own mail app instead.

## 1. EmailJS

1. Sign up at https://www.emailjs.com with raffayrizvi2005@gmail.com.
2. **Email Services > Add New Service > Gmail.** Connect raffayrizvi2005@gmail.com. Copy the **Service ID**.
3. **Email Templates > Create New Template**: this is the lead email you receive.
   - To email: `raffayrizvi2005@gmail.com`
   - Reply To: `{{reply_to}}` (pressing Reply answers the visitor)
   - Subject: `New lead: {{subject}}`
   - Content:
     ```
     {{user_name}} ({{user_email}}) sent a message from your portfolio.

     Service needed: {{subject}}

     {{message}}

     Page: {{page}}
     ```
   - Save, then copy the **Template ID**.
4. Auto-reply to the visitor: create a second template.
   - To email: `{{user_email}}`
   - From name: `Reckson`, Reply To: `raffayrizvi2005@gmail.com`
   - Subject: `Got your message, {{user_name}}`
   - Content: click **Edit Content > Code editor**, delete what is there, and paste all of `emailjs-autoreply.html`.
   - Save, copy its **Template ID**, and put it in `AUTOREPLY_TEMPLATE_ID` in `src/components/ContactForm.jsx`.
5. **Account > General:** copy the **Public Key**.

## 2. Google Sheet

1. Open the sheet, then **Extensions > Apps Script**.
2. Delete what is there and paste in all of `google-sheet-webhook.gs`. Save.
3. Choose `testWebhook` in the function menu and click **Run**. Approve the permissions when asked. A "Leads" tab appears with a header row and one test row. Delete the test row.
4. **Deploy > New deployment > type: Web app.**
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Click Deploy and copy the **Web app URL** (it ends in `/exec`).
5. Open that URL in a browser. You should see `"Webhook is live"`.

If you edit the script later, use **Deploy > Manage deployments > Edit > New version**, so the URL stays the same.

## 3. Add the keys

In `.env` and in Vercel (**Project Settings > Environment Variables**):

```
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
VITE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/xxxxxxxx/exec
```

These values end up in the site's public JavaScript; that is how EmailJS and Apps Script web apps are designed to work. To limit abuse, add your domain under EmailJS **Account > Security > Allowed origins**.

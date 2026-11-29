Copy these files into your project (same paths, overwrite when asked), then:

1. npm install            (adds nodemailer)
2. copy .env.example to .env.local and put your Gmail App Password
3. delete the .next folder, then npm run dev
4. On Vercel: add GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO in
   Settings > Environment Variables, then Redeploy.

NEW files : lib/contact.js, app/api/contact/route.js, .env.example
CHANGED   : package.json, .gitignore, components/ContactForm.js, components/Bits.js,
            app/page.js, app/services/page.js, app/contact/page.js, app/layout.js

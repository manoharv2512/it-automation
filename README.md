# Digital Dukaan

A simple, responsive React website for a digital-support initiative that helps local shopkeepers take their businesses online.

## Features

- Responsive landing page
- Service cards for websites, Google Business Profile, WhatsApp Business, social media and digital catalogues
- Three-step "How it works" section
- Enquiry form that opens WhatsApp with a pre-filled message
- No backend or database required

## Run locally

You'll need Node.js (18 or newer).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Before publishing

1. Open `src/App.jsx`.
2. Replace `WHATSAPP_NUMBER` with your WhatsApp number, including country code and digits only. Example for India: `919876543210`.
3. Update the brand name, service descriptions and contact details to match your initiative.
4. Test the WhatsApp enquiry form on desktop and mobile.

## Build for production

```bash
npm run build
npm run preview
```

## Push to GitHub

Create an empty repository on GitHub, then run these commands from this project folder:

```bash
git init
git add .
git commit -m "Initial Digital Dukaan website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

You can deploy the repository using GitHub Pages (with an appropriate Vite Pages workflow), Netlify or Vercel.

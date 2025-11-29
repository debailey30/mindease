# MindEase — Landing + Dashboard Scaffold

This repo contains a simple, deployable scaffold for a SaaS funnel page + app dashboard.

## What's included

- Landing page (index.html) with lead capture form
- Checkout placeholder (checkout.html) that accepts a `paylink` query param
- Dashboard (dashboard.html) with greeting, AI chat placeholder, meditation library, and progress chart
- Example SendGrid email function (functions/send_email.js)
- Placeholders for Stripe paylinks and Firebase config
- Responsive styling and Netlify config

## How to wire up (high level)

1. Create Stripe products/prices and get Pay Links. Replace `STRIPE_PAYLINK_*` placeholders in `index.html` and any other links.
2. Setup Firebase project:
   - Enable Firestore and Authentication.
   - Add your Firebase config to a hosted config or inline in the HTML (not committed to version control).
3. Deploy functions (Netlify Functions / Firebase Functions) for:
   - Sending confirmation email (SendGrid) and generating access codes.
   - Webhook endpoint for Stripe to mark subscription status and issue access codes.
4. Configure SendGrid (or Mailchimp API) and set `SENDGRID_API_KEY` as an environment variable in your function host.
5. Deploy to Netlify: drag the `public` folder to Netlify or connect your git repo.

## Local testing

- Open `index.html` in your browser to test the funnel flow. The scaffold stores a demo user in `localStorage` to show the dashboard greeting.
- Replace placeholders with real keys before production.

## Notes on security

- Do NOT embed secret keys in client-side code.
- Use server-side functions for sending emails, creating access codes, and validating Stripe webhooks
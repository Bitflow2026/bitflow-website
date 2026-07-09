# BitFlow Cloudflare Pages Deployment Guide

This version was prepared for Cloudflare Pages.

It includes:

- React/Vite frontend
- Cloudflare Pages Function for `/api/contact`
- Cloudflare Pages Function for `/api/submissions`
- `/admin` page support
- D1 database migration for contact form submissions
- Resend email notification support

## 1. Upload project to GitHub or Cloudflare Pages

Recommended method: push this folder to GitHub, then connect it to Cloudflare Pages.

Cloudflare Pages settings:

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: project root

## 2. Create a Cloudflare D1 database

In Cloudflare:

1. Go to **Workers & Pages**.
2. Go to **D1 SQL Database**.
3. Create a database named:

```txt
bitflowjo_contact_submissions
```

4. Open the database console and run the SQL in:

```txt
migrations/0001_create_contact_submissions.sql
```

## 3. Bind the D1 database to your Pages project

In your Cloudflare Pages project:

1. Go to **Settings**.
2. Go to **Functions**.
3. Find **D1 database bindings**.
4. Add a binding:

```txt
Variable name: DB
Database: bitflowjo_contact_submissions
```

The binding name must be exactly `DB`.

## 4. Add environment variables

In the same Pages project, go to **Settings → Environment variables** and add:

```txt
ADMIN_PASSWORD = choose-a-strong-password
CONTACT_TO_EMAIL = your Gmail address
RESEND_API_KEY = your Resend API key
FROM_EMAIL = BitFlow Contact <onboarding@resend.dev>
```

Notes:

- `ADMIN_PASSWORD` is the password used at `/admin`.
- `CONTACT_TO_EMAIL` is where form submissions are sent.
- `RESEND_API_KEY` comes from Resend.
- `FROM_EMAIL` can stay as `BitFlow Contact <onboarding@resend.dev>` for testing. Later, after verifying your domain in Resend, change it to something like `BitFlow Contact <info@bitflowjo.com>`.

## 5. Connect your domain

In the Pages project:

1. Go to **Custom domains**.
2. Add:

```txt
bitflowjo.com
www.bitflowjo.com
```

Cloudflare should configure the DNS automatically because your domain already uses Cloudflare nameservers.

## 6. Test the website

After deployment:

1. Open `https://bitflowjo.com`.
2. Submit the contact form.
3. Confirm you receive the email.
4. Open `https://bitflowjo.com/admin`.
5. Enter your `ADMIN_PASSWORD`.
6. Confirm the submission appears.

## Important

The old Replit backend is no longer used. The new backend is Cloudflare Pages Functions.

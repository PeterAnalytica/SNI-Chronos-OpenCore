# SIL LTD: PRODUCTION DEPLOYMENT GUIDE (acasovereign.online)

**Target Domain:** `https://acasovereign.online`
**Architecture:** Dual-App SPA (Governor's Console + Client Portal)
**Framework:** React + Vite

## 1. The Dual-App Architecture
The application has been restructured to serve as the root gateway for `acasovereign.online`. 
When users visit the domain, they will hit the **Portal Selector**:
*   **Path A:** Governor's Console (Requires MAu-Sig Identity Anchor)
*   **Path B:** Client & Citizen Portal (Secure Data Drop, Tax Shield Status, SDR)

## 2. Deployment Steps (Vercel / Recommended)

Vercel is recommended for the fastest global edge deployment with built-in SSL.

1.  **Push Code to GitHub:**
    Ensure the latest code is pushed to your private GitHub repository.
2.  **Import to Vercel:**
    *   Log into Vercel and click "Add New Project".
    *   Import the GitHub repository.
    *   Framework Preset: **Vite**
    *   Build Command: `npm run build`
    *   Output Directory: `dist`
3.  **Configure Custom Domain:**
    *   Go to the Project Settings -> Domains.
    *   Add `acasovereign.online`.
    *   Vercel will provide you with DNS records (usually an A Record and a CNAME).

## 3. DNS Configuration (Your Domain Registrar)

Log into your domain registrar (e.g., Namecheap, GoDaddy, Cloudflare) where you purchased `acasovereign.online` and update the DNS records:

**If using Vercel:**
*   **Type:** `A`
*   **Name:** `@`
*   **Value:** `76.76.21.21` (Vercel's Anycast IP)

*   **Type:** `CNAME`
*   **Name:** `www`
*   **Value:** `cname.vercel-dns.com`

## 4. Security Headers (Already Configured)
The `vercel.json` file in the root directory already enforces strict security headers required for Sovereign Data processing:
*   `Strict-Transport-Security` (HSTS)
*   `X-Frame-Options: DENY` (Prevents clickjacking)
*   `X-Content-Type-Options: nosniff`

## 5. Post-Deployment Verification
Once DNS propagates (usually 5-30 minutes):
1.  Visit `https://acasovereign.online`.
2.  Verify the SSL certificate is active (padlock icon).
3.  Test the **Client & Citizen Portal** routing.
4.  Test the **Governor's Console** routing.

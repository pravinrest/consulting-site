# ScaleCore — Business Consulting One-Page Site

A premium, dark-themed one-page website for **Business Systems & Revenue Scaling** consulting. Built with Vite, React 18, and TypeScript.

## Features

- **Single page** with smooth-scroll navigation
- **9 sections**: Hero, Problem, Solution, Process, Why Us, Free Test CTA, Who It's For, About, Final CTA
- **Lead capture popup**: Free Business Owner Dependency Test form (Name, Company, Industry, Employees, Email, Phone)
- **Formspree integration**: Submissions are stored and emailed — set your form ID in `.env`
- **Responsive** and fast, with subtle animations (Framer Motion)
- **Premium design**: Dark corporate theme, gold accent, Instrument Serif + Plus Jakarta Sans

## Setup

1. **Install and run**
   ```bash
   npm install
   npm run dev
   ```
   Open the URL shown (e.g. http://localhost:5173).

2. **Lead form (email + storage)**
   - Create a form at [Formspree](https://formspree.io).
   - Copy your form ID from the endpoint (e.g. `https://formspree.io/f/abcde` → `abcde`).
   - Copy `.env.example` to `.env` and set:
     ```
     VITE_FORMSPREE_ID=abcde
     ```
   - Restart the dev server. Submissions will be sent to your Formspree email and stored in your Formspree dashboard.

## Build

```bash
 npm run build
 ```
 Output is in `dist/`. Deploy to Vercel, Netlify, or any static host.

## Tech

- **Vite** — build tool
- **React 18** + **TypeScript**
- **Framer Motion** — scroll and modal animations
- **Lucide React** — icons
- **Formspree** — form backend (optional; replace with your own API if needed)

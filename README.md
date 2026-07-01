# nailmestephiee

A home nail studio website with by-the-hour booking, backed by Google Calendar.
Built with Next.js (App Router), TypeScript, and Tailwind CSS v4.

- **Editorial single-page site** - hero, service menu, a CSS-rendered "finish
  library", the studio story, and an FAQ.
- **Multi-step booking** - service → date → open hour → details → confirmation.
- **Google Calendar integration** - availability is read from a real calendar's
  free/busy, and confirmed bookings are written as events that email the client
  an invite (with reminders).
- **Works out of the box** - with no credentials configured it runs in **mock
  mode**, so the whole flow is demoable immediately.

---

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Booking works right away in mock mode (bookings are
held in memory and reset when the server restarts).

Build for production:

```bash
npm run build && npm start
```

---

## Connecting Google Calendar (live booking)

Live mode reads and writes a real Google Calendar. You need four values:
`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`, and
`GOOGLE_CALENDAR_ID`.

1. **Enable the API.** In the [Google Cloud Console](https://console.cloud.google.com/),
   create (or pick) a project and enable **Google Calendar API**.
2. **Create OAuth credentials.** APIs & Services → Credentials → *Create
   credentials* → **OAuth client ID** → Application type **Web application**.
   Under *Authorized redirect URIs* add:
   ```
   http://localhost:5555/oauth2callback
   ```
   Copy the **Client ID** and **Client secret**.
3. **Set up env.** Copy the template and fill in the two values you have:
   ```bash
   cp .env.example .env.local
   ```
4. **Get a refresh token.** Run the helper (it opens a consent screen and prints
   the token):
   ```bash
   node --env-file=.env.local scripts/get-refresh-token.mjs
   ```
   Paste the printed `GOOGLE_REFRESH_TOKEN="..."` into `.env.local`.
5. **Pick the calendar.** Leave `GOOGLE_CALENDAR_ID="primary"` to use the main
   calendar, or paste a specific calendar's ID (Google Calendar → that calendar's
   *Settings* → *Integrate calendar* → *Calendar ID*).
6. Restart `npm run dev`. The booking confirmation screen will now say an invite
   is on its way, and events appear on the calendar.

> The OAuth account you authorize in step 4 **is** the studio's account - its
> calendar is what gets read and written, and it's the sender of invites.

---

## Configuration

Everything the studio owner is likely to change lives in
[`lib/config.ts`](lib/config.ts):

- **`SERVICES`** - the menu (name, tagline, description, price, swatch colour).
  Every appointment is one hour by design.
- **`BUSINESS.hours`** - opening hours per weekday (`0` = Sunday … `6` =
  Saturday), or `null` for a closed day.
- **`BUSINESS.timezone`** - the studio's IANA timezone (also settable via
  `BUSINESS_TIMEZONE`). All slot math happens in this zone.
- **`leadTimeHours`** - how far ahead a booking must be made (default 12h).
- **`maxAdvanceDays`** - how far out the calendar opens (default 60 days).

Brand name, Instagram handle, and taglines are in the same file.

---

## How it works

| Layer | File | Job |
| --- | --- | --- |
| Slot math | [`lib/slots.ts`](lib/slots.ts) | Generate hour slots in the studio timezone, drop past/lead-time and busy slots (Luxon). |
| Calendar | [`lib/google-calendar.ts`](lib/google-calendar.ts) | Free/busy reads and event writes; falls back to an in-memory mock. |
| Availability | [`app/api/availability/route.ts`](app/api/availability/route.ts) | `GET /api/availability?date=YYYY-MM-DD` → open hours. |
| Booking | [`app/api/book/route.ts`](app/api/book/route.ts) | `POST /api/book` → validates, re-checks the hour is free (race guard), writes the event. |
| UI | [`components/booking/`](components/booking/) | The step-by-step flow and calendar. |

---

## Deploying

Deploy to any Node host (e.g. [Vercel](https://vercel.com/)). Add the same four
`GOOGLE_*` variables and `BUSINESS_TIMEZONE` as project environment variables.
Without them the deployment still runs in mock mode.

---

## Adding real photos

The "finish library" is drawn in CSS so the site looks complete without stock
imagery. To feature real work, drop images into `public/` and swap the gradient
tiles in [`components/sections/finishes.tsx`](components/sections/finishes.tsx),
and replace the portrait panel in
[`components/sections/studio.tsx`](components/sections/studio.tsx) with a photo.

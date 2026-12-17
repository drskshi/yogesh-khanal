# Yogesh Khanal — Portfolio

Executive portfolio for Yogesh Khanal, a business development and hospitality professional based in the United Kingdom.

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- Framer Motion
- next-themes
- lucide-react

## Scripts

```bash
npm install
npm run dev
npm run lint
npx tsc --noEmit
npm run build
```

## Contact form

The site does not publish an email address, because none is recorded in the existing profile. LinkedIn is the working contact method.

The form posts to `/api/contact`. It validates input, includes a honeypot, and rate-limits repeat submissions. It only reports success after [Resend](https://resend.com) accepts the message.

Set these environment variables in Vercel (or `.env.local`) before the form can deliver mail:

```bash
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

`CONTACT_FROM_EMAIL` must be a sender Resend has verified. Until those variables exist, the form explains that no message was sent and points to LinkedIn.

## Deployment

The reconstructed site is prepared for the existing Vercel project at https://yogesh-khanal.vercel.app/. Deploy only after review. The previous version remains on the `backup/pre-reconstruction` branch.

## Photographs

Portrait files live in `public/images/`. They are the photographs supplied for this reconstruction. The earlier repository did not contain image files. Do not replace them with generated or stock photography.

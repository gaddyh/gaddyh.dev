# gaddyh.dev

The personal site of Gaddy H. — independent AI reliability engineer, focused on evaluation-driven development and Continuous Reliability (CR).

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Static-rendered marketing pages
- No backend or client-side data dependencies

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The homepage lives at `/`; the flagship case study is at `/work/echo-guard`, alongside `/work/tamitor`.

## Content notes

The TamiTor visuals currently use synthetic, clearly labeled UI to establish the design language. Replace them with verified product captures and an accurate architecture diagram before launch. Echo Guard is a dated engineering case study of the production reliability and evaluation infrastructure. Its shared agreement matrix uses a fixed, owner-supplied aggregate snapshot, not live telemetry or a human-ground-truth accuracy measurement. Historical offline results are explicitly separated from the current architecture.

The contact CTA uses `mailto:hello@gaddyh.dev`; configure that mailbox or domain forwarding before launch.


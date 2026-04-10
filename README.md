# WebGalaxie

## Local development

This project uses Node `22.x`.

```bash
nvm use
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Vercel deployment

The repo is configured as a standard Next.js project for Vercel.

1. Import the repository into Vercel.
2. Keep the detected framework as `Next.js`.
3. Set the Node.js version to `22.x` in the project settings if Vercel does not pick it up automatically.
4. No environment variables are currently required for build or runtime.
5. Deploy from the default branch.

Build command: `npm run build`

Output: managed by Next.js on Vercel

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Contact form email

The contact form posts to the Vercel function `api/contact.js`, which sends the message through the Brevo HTTP API.
Set these environment variables in Vercel (Project Settings > Environment Variables), then redeploy:

| Variable | Value |
| --- | --- |
| `BREVO_API_KEY` | Brevo API key (required) |
| `CONTACT_TO` | address that receives messages (optional, defaults to the owner's address) |
| `EMAIL_FROM` | sender verified in Brevo, e.g. `Portfolio <you@example.com>` (optional) |

Without `BREVO_API_KEY` the form falls back to opening the visitor's email app.

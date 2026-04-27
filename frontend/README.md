# ChefKart (Frontend)

## Quick start

### 1) Backend

From the repo root:

- `cd backend`
- `npm install`
- Ensure `backend/.env` contains:
	- `MONGO_URI` (defaults to `mongodb://localhost:27017/chefkart`)
	- `JWT_SECRET` (required)
	- `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET` (required for payments)
	- `GOOGLE_CLIENT_ID` (required for Google sign-in)
- Start backend: `npm run dev`

Backend runs at `http://localhost:5000`.

### 2) Frontend

- `cd frontend`
- `npm install`

Create `frontend/.env.local`:

```bash
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_OAUTH_CLIENT_ID
```

- Start frontend: `npm run dev`

Vite prints the URL (usually `http://localhost:5173`, but it may switch ports if 5173 is already in use).

## Razorpay (local testing)

- Use Razorpay **Test Mode** keys in `backend/.env`.
- The flow is: Booking → Payment → Razorpay Checkout → server verify.

## Google sign-in (JWT)

- Create a Google OAuth Client ID for **Web application**.
- Add Authorized JavaScript origins:
	- `http://localhost:5173`
	- If Vite picks a different port (e.g. 5174), add that too.
- Put the same client id in:
	- `frontend/.env.local` as `VITE_GOOGLE_CLIENT_ID`
	- `backend/.env` as `GOOGLE_CLIENT_ID`

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

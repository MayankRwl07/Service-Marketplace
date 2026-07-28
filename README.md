# ServiceHub — Multi-Merchant Service Marketplace

A full-stack MERN service marketplace (similar to Urban Company) where merchants list and
manage services, customers browse and book them, and payments are processed with Stripe.
Built as a 6-week internship project for UCT.

## Tech Stack

**Frontend:** React (Vite), Tailwind CSS v4, React Router DOM, Axios, React Hook Form,
React Hot Toast, Context API, Framer Motion

**Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT + bcrypt auth, Cloudinary
uploads, Stripe (test mode), Nodemailer

## Project Structure

```
service-marketplace/
├── server/                # Express API
│   ├── config/             # DB, Cloudinary, Stripe, Nodemailer setup
│   ├── controllers/        # Route handlers (business logic)
│   ├── middleware/         # Auth, error handling, validation, uploads, rate limiting
│   ├── models/              # Mongoose schemas
│   ├── routes/               # Express routers
│   ├── services/            # Cloudinary + Stripe helper services
│   ├── utils/                # Tokens, email templates, query features, DB seeder
│   ├── app.js
│   └── server.js
├── client/                 # React (Vite) frontend
│   └── src/
│       ├── components/      # Reusable UI components
│       ├── layouts/         # MainLayout, DashboardLayout
│       ├── pages/            # Home, Auth, Services, Customer, Merchant, Admin
│       ├── context/          # AuthContext, CartContext
│       ├── services/         # Axios API clients
│       └── App.jsx
├── docs/
│   ├── er-diagram.md        # Mermaid ER diagram
│   └── postman_collection.json
└── README.md
```

## Getting Started

### 0. Clone the repository

```bash
git clone https://github.com/MayankRwl07/Service-Marketplace.git
cd Service-Marketplace
```

### Prerequisites
- Node.js 18+
- MongoDB — either option works:
  - **Local via Docker (recommended for dev, no signup required):**
    ```bash
    docker run -d --name mongodb -p 27017:27017 mongo:latest
    ```
    Then use `MONGO_URI=mongodb://localhost:27017/service-marketplace`
  - **MongoDB Atlas (cloud, needed for deployment):** create a free/Flex cluster at
    [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and use the connection
    string it gives you
- A Stripe test-mode account (for payments) — [dashboard.stripe.com/register](https://dashboard.stripe.com/register)
- A Cloudinary account (for image uploads) — [cloudinary.com](https://cloudinary.com/users/register/free)
- An SMTP account, e.g. a Gmail App Password (for emails)

### 1. Backend setup

```bash
cd server
cp .env.example .env   # fill in your MongoDB URI, JWT secrets, Stripe/Cloudinary/SMTP keys
npm install
npm run seed            # optional: inserts sample admin/customer/merchant + services
npm run dev              # starts the API on http://localhost:5000
```

Seeded logins (after `npm run seed`):
| Role     | Email                     | Password    |
|----------|---------------------------|-------------|
| Admin    | admin@servicehub.com      | admin123    |
| Customer | customer@servicehub.com   | customer123 |
| Merchant | merchant@servicehub.com   | merchant123 |

### 2. Frontend setup

```bash
cd client
cp .env.example .env    # VITE_API_URL, defaults to http://localhost:5000/api
npm install
npm run dev               # starts the app on http://localhost:5173
```

The Vite dev server proxies `/api` requests to `http://localhost:5000`, so you can also
leave `VITE_API_URL` unset in development.

### 3. Stripe webhook (local testing)

```bash
stripe listen --forward-to localhost:5000/api/payment/webhook
```
Copy the printed webhook signing secret into `server/.env` as `STRIPE_WEBHOOK_SECRET`.

## Environment Variables

See `server/.env.example` and `client/.env.example` for the full list. Key variables:

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string (local Docker or Atlas) |
| `JWT_SECRET` / `JWT_REFRESH_SECRET` | Signing secrets for access/refresh tokens |
| `CLOUDINARY_*` | Cloudinary credentials for image uploads |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` | Stripe test-mode keys |
| `SMTP_*`, `EMAIL_FROM` | Nodemailer transactional email credentials |
| `CLIENT_URL` | Frontend origin, used for CORS and Stripe redirect URLs |

## User Roles

- **Customer** — register/login, browse & search services, book & pay (Stripe), view
  orders, cancel pending orders, leave reviews on completed orders.
- **Merchant** — create a business profile, manage service listings (with image
  uploads), view & update incoming orders, toggle availability, view analytics.
- **Admin** — platform-wide analytics, manage users, approve/reject merchants, view all
  orders, moderate (delete) reviews, manage service categories.

## API Overview

All endpoints are prefixed with `/api`. Full request/response documentation is in
`docs/postman_collection.json` — import it into Postman and set the `baseUrl` and
`accessToken` collection variables.

| Group | Base path |
|---|---|
| Auth | `/api/auth` |
| Merchant | `/api/merchant` |
| Services | `/api/services` |
| Orders | `/api/orders` |
| Reviews | `/api/reviews` |
| Payments | `/api/payment` |
| Admin | `/api/admin` |

## Database Schema

See `docs/er-diagram.md` for the full Mermaid entity-relationship diagram.

## Deployment

### Backend → Render
1. Push the `server/` folder to a Git repository.
2. Create a new **Web Service** on Render, pointing at that repo/folder.
3. Build command: `npm install`. Start command: `npm start`.
4. Add all variables from `server/.env.example` in Render's Environment tab. Use a
   MongoDB Atlas connection string here (Docker Mongo only exists on your local machine).
5. Set `CLIENT_URL` to your deployed Vercel frontend URL.
6. Add the Render URL + `/api/payment/webhook` as a Stripe webhook endpoint, and copy the
   signing secret into `STRIPE_WEBHOOK_SECRET`.

### Frontend → Vercel
1. Push the `client/` folder to a Git repository (or same repo, different root directory).
2. Import the project into Vercel, set the root directory to `client`.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add `VITE_API_URL` = `https://<your-render-service>.onrender.com/api`.

## Security Notes
- Passwords hashed with bcrypt; JWT access tokens are short-lived, refresh tokens are
  stored in httpOnly cookies.
- Helmet, CORS allow-list, rate limiting, Mongo query sanitization, and XSS input
  cleaning are all applied globally in `server/app.js`.
- Stripe webhook signatures are verified using the raw request body.
- `.env` files are excluded via `.gitignore` — only `.env.example` templates are
  committed. Never commit real credentials.

## Notes on Scope

This repository implements the full architecture and all core user flows for every
role end-to-end (auth, listings, bookings, Stripe checkout, reviews, dashboards,
admin moderation). A few areas are intentionally left as natural extension points
for further iteration, consistent with an active internship codebase rather than a
finished commercial product: image-heavy UI polish (multi-image carousels, drag-reorder),
a wishlist feature, and dark mode toggle are stubbed at the architecture level but not
fully wired into the UI. These are called out explicitly rather than silently omitted.

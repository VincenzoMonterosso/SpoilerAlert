# Spoiler Alert

An online pantry that tracks expiration dates and emails you before food goes bad.

### Features
- Sign in with Clerk, each user has their own pantry
- Add items by name or by scanning a barcode (product name filled in from Open Food Facts)
- Items sorted by expiration with fresh / soon / expired badges
- Daily email listing items that expire within 3 days

### Tech Stack

#### Frontend
- React (Vite)
- React Router
- html5-qrcode: reads barcodes from the device camera

#### User Authentication
- Clerk

#### Backend / API
- Node.js + Express (TypeScript, run with tsx)
- Postman for testing endpoints

#### Database
- PostgreSQL
- Prisma 7 ORM

#### External APIs
- Open Food Facts: product lookup by barcode (called from the Express server)

#### Email Alerts
- Resend + React Email: sends expiration reminder emails
- node-cron: daily job (8am) that finds items about to expire

#### Backend Tables

##### Table 1: User
Columns: id (string, Clerk user id), email (string), createdAt (DateTime)
##### Table 2: Item
Columns: id (int), userId (string), name (string), barcode (string), quantity (int), expiration (Date), notified (DateTime), createdAt (DateTime)

### API Routes
| Route | Auth | Description |
|---|---|---|
| `GET /items` | Clerk | The user's items, soonest expiration first |
| `POST /items` | Clerk | Add an item (`name`, `expiration`, optional `barcode`, `quantity`) |
| `PATCH /items/:id` | Clerk | Update an item's name, quantity, or expiration |
| `DELETE /items/:id` | Clerk | Remove one of the user's items |
| `GET /products/:barcode` | None | Product name from Open Food Facts |

### Running Locally

#### Requirements
- Node.js 22+
- PostgreSQL running on localhost:5432
- Clerk and Resend accounts

#### Environment variables
`server/.env`
```
DATABASE_URL=
CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
RESEND_API_KEY=
```
`client/.env`
```
VITE_CLERK_PUBLISHABLE_KEY=
```

#### Setup
```
cd server
npm install
npx prisma migrate dev
npx prisma generate
cd ../client
npm install
```

#### Run
Start both in separate terminals:
```
cd server && npm run dev
cd client && npm run dev
```
Then open http://localhost:5173

#### Useful commands
- `npm run alerts` (in `server/`): send expiration emails now instead of waiting for 8am
- `npx prisma studio` (in `server/`): browse the database
- `npm test` (in `client/` or `server/`): run the tests

Resend's test mode only delivers to the email address on your Resend account.

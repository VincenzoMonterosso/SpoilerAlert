# Spoiler Alert

### Tech Stack

#### Frontend
- React (Vite)
- React Router
- html5-qrcode: reads barcodes from the device camera

#### User Authentication
- Clerk

#### Backend / API
- Node.js + Express
- Postman for testing endpoints

#### Database
- PostgreSQL
- Prisma 7 ORM
#### External APIs
- Open Food Facts: product lookup by barcode (called from the Express server)

#### Email Alerts
- Resend: sends expiration reminder emails
- node-cron: daily job that finds items about to expire

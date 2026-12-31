# AL-DOUR FLOWERS — starter implementation

A bilingual-ready Iraqi IQD flower and gift marketplace foundation with a separate admin portal and role-based access structure.

## Included in this starter
- Next.js App Router foundation and luxury burgundy/rose/gold theme.
- Store homepage and separate `/admin/login` portal.
- PostgreSQL/Prisma data model for customers, sellers, products, orders, conversations, price history and audit logs.
- Role map for Super Admin, Product Manager, Support Agent, Order Manager and Report Viewer.
- Server-side admin guard and signed HTTP-only session cookie.
- Login endpoint that prevents ordinary customers/sellers from entering the admin portal.

## Important implementation status
This is a **starter scaffold**, not a production-ready store. Product CRUD, customer/seller registration, staff invitation/creation, order checkout, real-time messaging, payment integrations, image uploads, mobile application, email/SMS verification, rate limiting, password reset, CSRF protections and production monitoring still need to be implemented and tested before public launch.

## Run locally
1. Install Node.js 20+ and PostgreSQL.
2. Copy `.env.example` to `.env` and set a strong `SESSION_SECRET` and database URL.
3. Run `npm install`.
4. Run `npx prisma generate` and `npx prisma migrate dev --name init`.
5. Run `npm run dev`.

Open `http://localhost:3000` for the store and `http://localhost:3000/admin/login` for the admin portal.

## First administrator
Do not create a public admin registration route. Create the first `SUPER_ADMIN` through a controlled one-time seed or secure server-side provisioning process. Never commit credentials or secrets to source control.

## Currency
All prices are integer Iraqi dinars (`priceIqd`, `totalIqd`). No floating-point currency calculations.

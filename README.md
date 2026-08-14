# NOSTRA Mens Clothing

Full-stack men's fashion e-commerce portfolio project built with Next.js, React, Tailwind CSS, Prisma, PostgreSQL, NextAuth and Zustand.

## Customer features
- Men, Collections, Sneakers and dedicated category storefronts
- Responsive hero sliders, sale page and advanced product filters
- Search autocomplete, recent/trending searches and recommendations
- Product gallery zoom, size guide, pincode checker, reviews and recently viewed products
- Persistent cart and wishlist with account cloud sync
- Credentials authentication, account page and saved addresses
- Validated checkout with UPI/Card/COD demo modes
- 20% `NOSTRA20` coupon, shipping and tax calculation
- Database orders, order history, tracking, cancel, return and exchange requests
- Loading skeletons, empty states and add-to-cart feedback

## Setup after copying this ZIP
```bash
npm install
npx prisma migrate dev
npm run seed
npm run dev
```

Create `.env` from `.env.example` and provide your PostgreSQL `DATABASE_URL` and `NEXTAUTH_SECRET` before migration.

> UPI and card checkout are intentionally simulated for this portfolio project. No real payment gateway is connected and no real charge is made.

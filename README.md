# 🌍 EcoFinds – Sustainable Second-Hand Marketplace

**EcoFinds** is a web platform that empowers sustainable consumption through a second-hand marketplace.  
It allows users to buy, sell, swap, and lend pre-owned goods, fostering a culture of sustainability and responsible consumption.  

This project was developed for a hackathon.

---

## 🚀 Tech Stack
- **Frontend**: Next.js 13 (App Router), React, Tailwind CSS  
- **Backend**: Node.js, Express.js, Prisma ORM  
- **Database**: SQLite (via Prisma)  
- **Other Tools**: bcrypt (password hashing), CORS, Prisma Studio  

---

## 📂 Project Structure
ecofinds-hackathon/
│── ecofinds-frontend/ # Next.js frontend
│── ecofinds-backend/ # Express + Prisma backend
│── README.md # Project documentation

yaml
Copy code

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/ecofinds-hackathon.git
cd ecofinds-hackathon
2️⃣ Backend Setup (ecofinds-backend)
bash
Copy code
cd ecofinds-backend
npm install
Setup database:

bash
Copy code
npx prisma migrate dev --name init
npx prisma studio   # optional: open DB UI
Run backend server:

bash
Copy code
npm run dev
Backend runs at: http://localhost:4000

3️⃣ Frontend Setup (ecofinds-frontend)
bash
Copy code
cd ../ecofinds-frontend
npm install
Run frontend:

bash
Copy code
npm run dev
Frontend runs at: http://localhost:3000

🔑 API Endpoints (Backend)
Auth
POST /api/register → Register new user

POST /api/login → Login user

Listings
GET /api/listings → Get all listings

POST /api/listings → Create listing

PUT /api/listings/:id → Update listing

DELETE /api/listings/:id → Delete listing

Orders
GET /api/orders → Get user orders

POST /api/orders → Create new order

🖼️ Frontend Features
✅ User-friendly Next.js interface

✅ Responsive design with Tailwind CSS

✅ Listings page shows products from backend

✅ Users can create and view product listings

✅ Basic search & category filter (extendable)

🔗 Connecting Frontend & Backend
Frontend calls backend at http://localhost:4000/api.
Check ecofinds-frontend/lib/api.js to update the backend URL if needed.

✅ Hackathon Notes
SQLite is lightweight and perfect for hackathon demos.

Prisma Studio makes it easy to inspect DB contents.

Can later extend with:

Cart & Previous Purchases

Messaging between users

Deployment (Vercel for frontend, Render/Heroku for backend).

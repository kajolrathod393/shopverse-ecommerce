# ShopVerse — Fashion E-Commerce Platform

--A production-ready fashion e-commerce platform inspired by Myntra and Ajio, built with React, TypeScript, Redux Toolkit, Tailwind CSS, and Vite.

## Setup

#####
-git clone <your-repo-url>
-cd shopverse
-npm install
-npm run dev

-App runs at: http://localhost:3000

-Node.js 16+ required

### Demo Credentials ###

Login:
Email: rahul@example.com
Password: password123

### Coupons ###

SHOPVERSE10 → 10% Off
WELCOME200 → ₹200 Off
NEWUSER → 15% Off
What I Built

-- A complete frontend e-commerce application with 10 pages and 50+ features.

### Pages ###

-Home, Product Listing (PLP), Product Details (PDP), Cart, Checkout (3-step), Order Success, Login/Signup, Wishlist, Profile, My Orders, and Admin Dashboard.

### Key Features ###
Live search with suggestions
Advanced filtering (price, brand, rating, discount, color, size)
6 sorting options
Add to cart from product cards and product page
Wishlist with move-to-cart
3-step checkout flow (Address → Payment → Review)
Orders persist in session and appear in My Orders
Dark mode with persistence
Fully responsive design
Real fashion images from Unsplash
Category-based image fallbacks
Admin dashboard with analytics, KPI cards, charts, and order tables
Tech Stack
React 18 + TypeScript
Redux Toolkit
React Router v6
Tailwind CSS v3
Framer Motion
Vite 5
Lucide React
React Hot Toast
Key Decisions
No Backend

--Used deterministic mock data for 200+ products with stable IDs across refreshes. Orders are stored in Redux session state to simulate backend behavior.

--Redux for Shared State

--Managed cart, wishlist, auth, filters, UI preferences, and orders using Redux Toolkit for smooth cross-page updates.

-- Tailwind CSS Chosen for faster development, responsive design, and easy dark mode implementation.

--Used real product images instead of placeholders with deterministic assignment for consistency.

Code Splitting
-Implemented lazy loading using React.lazy() and Suspense for better initial performance.

Admin Dashboard:
--Visit /admin for a mock analytics dashboard. Demo mode enabled — no login required.

## Scripts ##
-npm run dev
-npm run build
-npm run preview
-npm run type-check
-npm run lint

-- Built with React 18 • TypeScript • Redux Toolkit • Tailwind CSS • Vite

# Next.js Headless E-commerce Starter 🚀

A high-performance, modern e-commerce application built with **Next.js 14+ (App Router)**, **React Server Components**, and **Tailwind CSS**. This project demonstrates a "Headless" architecture focused on speed, SEO, and developer experience.

![Project Preview](https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop)

## ✨ Key Features

*   **Next.js App Router:** Utilizing the latest routing paradigm for nested layouts and loading states.
*   **React Server Components (RSC):** Zero-bundle-size data fetching for static content.
*   **Server Actions:** Mutation handling (Checkout) without creating manual API endpoints.
*   **Streaming & Suspense:** Progressive UI loading with skeleton states for perceived performance.
*   **Headless Architecture:** Decoupled frontend ready to connect with any CMS (Contentful, Sanity, Shopify) or Payment Gateway.
*   **Mock Payment Flow:** Built-in "Demo Mode" allows full checkout testing without Stripe API keys.
*   **Dynamic Filtering:** URL-based category filtering and search parameter handling.
*   **Responsive Design:** Mobile-first UI with Tailwind CSS.

## 🛠️ Tech Stack

*   **Framework:** Next.js 14+
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS + clsx + tailwind-merge
*   **Icons:** Lucide React
*   **Payments:** Stripe (SDK installed, currently mocking for demo)
*   **Images:** next/image with Unsplash optimization

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd ecommerce-next
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory. You can start by copying the example:

```bash
cp .env.example .env.local
```

**For Demo Mode (No keys required):**
You don't need to add any keys. The application detects missing keys and switches to "Mock Mode", simulating a successful transaction.

**For Real Payments (Stripe):**
Add your Stripe test keys to `.env.local`:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
src/
├── actions/        # Server Actions (Mutations)
│   └── checkout.ts # Stripe checkout session logic
├── app/            # App Router (Pages & Layouts)
│   ├── product/    # Dynamic Product Details [id]
│   ├── success/    # Payment Success Page
│   ├── layout.tsx  # Global Root Layout
│   └── page.tsx    # Homepage
├── components/     # React Components
│   ├── ui/         # Reusable UI atoms
│   ├── navbar.tsx  # Global Navigation
│   └── ...
└── lib/            # Utilities & Config
    ├── cms.ts      # Mock CMS Data Layer
    └── stripe.ts   # Stripe Initialization
```

## 🎨 Architecture Highlights

### Server-Side Rendering (SSR)
Products are fetched on the server in `src/components/product-list.tsx`. This ensures search engines see the content immediately and the client downloads less JavaScript.

### Dynamic Routing
The product page `src/app/product/[id]/page.tsx` uses dynamic route segments to fetch specific product data based on the URL ID, demonstrating how to build scalable detail pages.

### Payment Integration
The `createCheckoutSession` action handles the payment logic securely on the server. It gracefully degrades to a mock simulation if credentials are missing, making it perfect for portfolios and demos.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.
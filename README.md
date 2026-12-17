# DinariFlow — Your Smart Finance Companion

<p align="center">
  <img src="public/logo_name.png" alt="DinariFlow" width="260" />
</p>

<p align="center">
  **Track Your Expenses Effortlessly with DinariFlow**
</p>

<p align="center">
  A simple personal finance dashboard to organize everyday spending, monitor your budget, and build better financial habits.
</p>

<p align="center">
  <a href="https://dinariflow.vercel.app">Live Demo</a>
  ·
  <a href="https://github.com/MaherNedjmou/dinariFlow">GitHub Repository</a>
</p>

---

## Overview

**DinariFlow** is a personal finance web application concept that helps users keep track of their monthly income and everyday expenses. It provides a clear dashboard for recording transactions, organizing spending into categories, and understanding how much budget remains.

Designed with simplicity in mind, DinariFlow focuses on making personal expense tracking straightforward and approachable.

## Features

### Personal Finance Dashboard

- Set and update your monthly salary or available budget.
- View total expenses and remaining balance.
- Monitor spending progress with a visual indicator.
- See warning and over-budget states based on spending.

### Expense Management

- Organize expenses into categories.
- Start with common categories such as food, clothes, utilities, phone and internet, and transport.
- Create custom categories and choose their colors.
- Add expenses with a description, amount, and date.
- Review transactions within each category.
- Delete expenses and categories.

### Savings Planning

- A dashboard sticky-note interface for entering a savings objective, target amount, and deadline.

### Local Data Persistence

- Wallet information is managed with Zustand.
- The wallet store uses Zustand Persist with browser storage, so saved wallet state can remain available between visits on the same browser.

## Screenshots & Visuals

The repository includes the visual assets used by the landing page:

<p align="center">
  <img src="public/hero_pic.png" alt="DinariFlow hero illustration" width="80%" />
</p>

<p align="center">
  <img src="public/about_pic.png" alt="About DinariFlow illustration" width="42%" />
  <img src="public/why_pic.png" alt="Why choose DinariFlow illustration" width="42%" />
</p>

> These are the website's illustration assets. Add actual application screenshots here when available to show the landing page and finance dashboard.

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js](https://nextjs.org/) 16 | React framework and routing |
| [React](https://react.dev/) 19 | Component-based user interface |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) 4 | Styling and responsive layouts |
| [Zustand](https://zustand.docs.pmnd.rs/) | Wallet state management and persistence |
| [Framer Motion](https://motion.dev/) | Animation library |
| [Lucide React](https://lucide.dev/) | Interface icons |

## Project Structure

```text
dinariFlow/
├── app/
│   ├── (site)/
│   │   ├── login/                 # Login screen
│   │   ├── signup/                # Sign-up screen
│   │   ├── page.tsx               # Landing page composition
│   │   └── layout.tsx             # Public site layout and metadata
│   ├── (dashboard)/
│   │   └── dashboard/             # Personal finance dashboard
│   ├── components/
│   │   ├── landing/                # Hero, about, features, FAQ, footer
│   │   └── user/                   # Wallet, salary, categories, expenses
│   ├── store/
│   │   └── wallet-store.ts         # Zustand wallet store
│   ├── types/
│   │   └── wallet.ts               # Wallet, category, expense, and goal types
│   └── globals.css
├── public/
│   ├── hero_pic.png
│   ├── about_pic.png
│   ├── why_pic.png
│   ├── logo_icon.png
│   └── logo_name.png
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (compatible with Next.js 16)
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/MaherNedjmou/dinariFlow.git
   cd dinariFlow
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the local development server |
| `npm run build` | Build the application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Demo & Implementation Notes

DinariFlow is currently a frontend project/demo:

- The wallet dashboard uses browser-side state with Zustand Persist; it is not connected to a remote database or bank account.
- The login screen currently accepts a hard-coded demo account: `user@gmail.com` / `1234`.
- The sign-up screen is a UI demonstration and does not create a real user account.
- No bank synchronization, automatic transaction imports, or real financial integrations are implemented.
- The savings objective note currently uses component state and is not saved as part of the persisted wallet store.

Please do not enter real financial credentials or treat the demo as a secure financial service.

## Deployment

DinariFlow is deployed on Vercel:

**Live demo:** [https://dinariflow.vercel.app](https://dinariflow.vercel.app)

## Author

**Maher Nedjem Eddine Saad Azzem**

- GitHub: [@MaherNedjmou](https://github.com/MaherNedjmou)
- Portfolio: [maher-nedjmou.vercel.app](https://maher-nedjmou.vercel.app)

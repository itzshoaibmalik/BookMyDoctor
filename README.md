# BookMyDoctor – Doctor Booking & Healthcare Management

A doctor booking appointment and healthcare management homepage built with **React** (Vite) and **Node** (Express).

## Features

- **Homepage**: Hero, features (book appointments, prescriptions, profile, payments), how it works, CTA, footer
- **Responsive**: Mobile-friendly layout
- **Backend**: Minimal Node/Express server with health API and static serving

## Setup

```bash
# Install root deps (for concurrently)
npm install

# Install client deps
cd client && npm install && cd ..

# Install server deps
cd server && npm install && cd ..
```

## Run

**Development** (React dev server on port 3000 + Node API on 5000):

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

**Production** (build React and serve from Node):

```bash
npm run build
cd server && node index.js
```

Then open [http://localhost:5000](http://localhost:5000).

## Tech

- **Frontend**: React 18, Vite, React Router, CSS Modules
- **Backend**: Node.js, Express
- **Font**: DM Sans (Google Fonts)

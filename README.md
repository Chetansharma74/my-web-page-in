# 🚀 coding_vieb — AI-Powered Coding Website

A modern, fast, responsive, AI-powered website for the **coding_vieb** brand (38.7K+ Instagram followers).

![Dark Theme](https://img.shields.io/badge/Theme-Dark%20+%20Neon%20Blue-0a0a0f?style=for-the-badge&labelColor=00d4ff)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![AI](https://img.shields.io/badge/AI-OpenAI%20GPT-412991?style=for-the-badge&logo=openai)

## ✨ Features

- **4 Beautiful Pages** — Home, Tutorials, Projects, About
- **AI Chatbot** — Ask coding questions, get tutorial recommendations
- **Dark Neon Theme** — Glassmorphism, animations, developer aesthetic
- **Fully Responsive** — Mobile-first design
- **Newsletter & Contact** — Functional forms with MongoDB storage
- **Production Ready** — Rate limiting, security headers, error handling

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React, Vite, Tailwind CSS 3, Framer Motion |
| Backend | Node.js, Express, MongoDB, Mongoose |
| AI | OpenAI GPT (with smart fallback) |
| Deploy | Vercel (frontend), Render (backend), MongoDB Atlas |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Clone & Install

```bash
git clone https://github.com/your-username/coding-vieb.git
cd coding-vieb

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure Environment Variables

**Server** (`server/.env`):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/coding_vieb
OPENAI_API_KEY=          # Optional - chatbot works without it
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Client** (`client/.env`):
```
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed the Database

```bash
cd server
npm run seed
```

### 4. Run Development Servers

```bash
# Terminal 1 — Backend
cd server
npm run dev

# Terminal 2 — Frontend
cd client
npm run dev
```

Visit **http://localhost:5173** 🎉

## 📁 Project Structure

```
├── client/           # React + Vite frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Route pages
│   │   ├── services/     # API client
│   │   └── hooks/        # Custom React hooks
│   └── ...
├── server/           # Express backend
│   ├── controllers/  # Route handlers
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API routes
│   ├── middleware/    # Error handler, rate limiter
│   └── seed/         # Database seed data
└── ...
```

## 🤖 AI Chatbot

The chatbot works in two modes:
- **Full AI Mode** — With OpenAI API key, uses GPT for intelligent responses
- **Fallback Mode** — Without API key, uses smart pattern matching to answer questions and recommend tutorials

## 📦 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete step-by-step deployment instructions.

## 📄 License

MIT © coding_vieb

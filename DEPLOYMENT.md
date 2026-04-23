# 🚀 Deployment Guide — coding_vieb

Complete step-by-step instructions to deploy the coding_vieb website to production.

---

## 📋 Overview

| Component | Platform | URL |
|-----------|----------|-----|
| Frontend | Vercel | `https://coding-vieb.vercel.app` |
| Backend | Render | `https://coding-vieb-api.onrender.com` |
| Database | MongoDB Atlas | Cloud-hosted |

---

## Step 1: MongoDB Atlas Setup

1. Go to [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a free account → Create a **Free Cluster**
3. Click **"Connect"** → **"Connect your application"**
4. Copy the connection string:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/coding_vieb?retryWrites=true&w=majority
   ```
5. Under **Network Access**, add `0.0.0.0/0` to allow all IPs (needed for Render)
6. Under **Database Access**, create a database user with read/write permissions

---

## Step 2: Deploy Backend on Render

1. Go to [https://render.com](https://render.com) → Sign Up
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure:
   - **Name**: `coding-vieb-api`
   - **Root Directory**: `server`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add **Environment Variables**:
   ```
   PORT=5000
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://...  (from Step 1)
   OPENAI_API_KEY=sk-...  (optional)
   CLIENT_URL=https://coding-vieb.vercel.app
   ```
6. Click **"Create Web Service"**
7. Wait for deployment → Copy the URL (e.g., `https://coding-vieb-api.onrender.com`)

### Seed the production database:
```bash
# Locally, update .env with your Atlas URI, then run:
cd server
npm run seed
```

---

## Step 3: Deploy Frontend on Vercel

1. Go to [https://vercel.com](https://vercel.com) → Sign Up
2. Click **"Import Project"** → Connect GitHub repo
3. Configure:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add **Environment Variable**:
   ```
   VITE_API_URL=https://coding-vieb-api.onrender.com/api
   ```
5. Click **"Deploy"**
6. Your site is live! 🎉

---

## Step 4: Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test AI chatbot
- [ ] Test newsletter signup
- [ ] Test contact form
- [ ] Check mobile responsiveness
- [ ] Update `CLIENT_URL` on Render if your Vercel URL is different
- [ ] (Optional) Add custom domain in Vercel dashboard

---

## Step 5: Custom Domain (Optional)

### Vercel:
1. Go to Project Settings → Domains
2. Add your domain (e.g., `codingvieb.com`)
3. Update DNS records as instructed by Vercel

### Render:
1. Go to Service Settings → Custom Domain
2. Add your API domain (e.g., `api.codingvieb.com`)
3. Update DNS records

---

## 🔑 Environment Variables Summary

### Backend (Render)
| Variable | Required | Description |
|----------|----------|-------------|
| `PORT` | Yes | Server port (5000) |
| `NODE_ENV` | Yes | `production` |
| `MONGODB_URI` | Yes | MongoDB Atlas connection string |
| `OPENAI_API_KEY` | No | OpenAI API key for AI chatbot |
| `CLIENT_URL` | Yes | Frontend URL for CORS |

### Frontend (Vercel)
| Variable | Required | Description |
|----------|----------|-------------|
| `VITE_API_URL` | Yes | Backend API URL |

---

## 🔧 Troubleshooting

### CORS Errors
Make sure `CLIENT_URL` in Render matches your Vercel deployment URL exactly.

### Database Connection Failed
- Check MongoDB Atlas Network Access allows `0.0.0.0/0`
- Verify username/password in connection string

### AI Chatbot Not Responding
- Without `OPENAI_API_KEY`, the chatbot uses fallback mode (this is normal)
- Check the API key is valid if using OpenAI

### Pages Show 404 on Refresh
Make sure `vercel.json` with SPA rewrites is present in the client folder.

---

## 📊 Performance Tips

- Images are lazy-loaded with `loading="lazy"`
- Routes are code-split with React.lazy()
- Gzip compression enabled on Express
- Vite builds are minified with Terser
- Vendor and animation chunks are split separately

---

Built with ❤️ by coding_vieb

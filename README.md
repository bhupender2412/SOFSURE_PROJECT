# Sofsure Platform (`SOFSURE_PROJECT`)

Full-stack web application for **Sofsure**, covering company overview, service domains (**EdTech**, **Governance**, **AI Model & Agentic AI**, **Logistics**, **Financial Solutions**, **Supply Chain**, **Health Solutions**, and **Media Tech**), technical insights with topic suggestions, career applications with PDF resume uploads, and project contact inquiries.

---

## Repository Structure

```text
SOFSURE_PROJECT/
├── frontend/                  # React + Vite frontend application
│   ├── public/                # Static assets, icons, pills, textures, logos
│   ├── src/
│   │   ├── components/        # Reusable UI & page components (including ContactForm)
│   │   ├── layouts/           # Root and page layouts
│   │   ├── lib/               # Site data, helpers, page metadata utilities
│   │   ├── pages/             # Route pages (Home, Services, Insights, Careers, Contact, etc.)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
├── backend/                   # Node.js + Express + MongoDB REST API
│   ├── config/
│   │   └── db.js              # Mongoose MongoDB connection helper
│   ├── middleware/
│   │   └── upload.js          # Multer PDF upload & validation middleware
│   ├── models/
│   │   ├── Application.js     # Career applications schema
│   │   ├── TopicSuggestion.js # Insight topic suggestions schema
│   │   └── ContactInquiry.js  # Contact inquiries schema
│   ├── routes/
│   │   ├── careers.js         # POST /api/careers/apply, GET /api/careers/applications
│   │   ├── insights.js        # POST /api/insights/suggest
│   │   └── contact.js         # POST /api/contact, GET /api/contact
│   ├── uploads/
│   │   └── resumes/           # Stored PDF resumes (gitignored)
│   ├── server.js              # Express app, CORS, error handling, server startup
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

---

## Tech Stack

* **Frontend:** React, Vite, Tailwind CSS, React Router (`react-router-dom`), Lucide React (`lucide-react`)
* **Backend:** Node.js, Express, Mongoose, Multer, CORS, `dotenv`, `nodemon` (dev)
* **Database & File Storage:** MongoDB (`sofsure_db` via local MongoDB or MongoDB Atlas) and local disk storage (`backend/uploads/resumes/`) for uploaded `.pdf` resumes

---

## Prerequisites

* **Node.js** (v18+ or v20+ recommended) and **npm**
* **MongoDB** running locally (for example, `mongodb://127.0.0.1:27017`) or a **MongoDB Atlas** cluster URI

---

## Installation & Setup

### 1. Clone the Repository

```bash
git clone [https://github.com/bhupender2412/SOFSURE_PROJECT.git](https://github.com/bhupender2412/SOFSURE_PROJECT.git)
cd SOFSURE_PROJECT
```

### 2. Backend Dependencies & Configuration

```bash
cd backend
npm install
```

If setting up on a fresh machine or from scratch without a lockfile, install the dependencies directly:

```bash
npm install express mongoose multer cors dotenv
npm install --save-dev nodemon
```

Create `backend/.env` (from `backend/.env.example`):

```env
PORT=5000
CLIENT_ORIGIN=http://localhost:3000,http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/sofsure_db
```

Start the backend server:

```bash
npm run dev
```

Verify the server is running by opening `http://localhost:5000/api/health` in a browser or running:

```bash
curl http://localhost:5000/api/health
```

### 3. Frontend Dependencies & Configuration

In a separate terminal:

```bash
cd frontend
npm install
```

If installing core frontend packages fresh on a new machine, run:

```bash
npm install react react-dom react-router-dom lucide-react
npm install -D vite @vitejs/plugin-react tailwindcss @tailwindcss/vite
```

Create `frontend/.env` (from `frontend/.env.example`):

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

---

## API Endpoints

| Method | Endpoint | Purpose | Request Type |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Health check for the Express service | Query / Browser |
| `POST` | `/api/careers/apply` | Submit a career application with a `.pdf` resume | `multipart/form-data` |
| `GET` | `/api/careers/applications` | Retrieve stored career applications | JSON |
| `POST` | `/api/insights/suggest` | Submit a new technical insight topic suggestion | `application/json` |
| `POST` | `/api/contact` | Submit a contact / project inquiry | `application/json` |
| `GET` | `/api/contact` | Retrieve stored contact inquiries | JSON |

---

## Where Data Is Stored

* **MongoDB Database (`sofsure_db`):**
  * `applications` — Career applications submitted from `/careers`
  * `topicsuggestions` — Topic suggestions submitted from `/insights`
  * `contactinquiries` — Inquiries submitted from `/contact`
* **Uploaded Resumes:** Saved locally under `backend/uploads/resumes/` with file metadata stored on each application document.
* **Switching Databases:** Update `MONGODB_URI` in `backend/.env` to point to another MongoDB database or a MongoDB Atlas (`mongodb+srv://...`) cluster, then restart the backend server.

---

## CORS, Git Hygiene & Deployment Notes

* **CORS (`backend/server.js`):** Supports comma-separated allowed origins in `CLIENT_ORIGIN` (such as `http://localhost:3000,http://localhost:5173`) using an origin callback so Express returns a single matching `Access-Control-Allow-Origin` header per request.
* **Git Safety (`.gitignore`):** Ensure `.env`, `.env.*` (except `.env.example`), `node_modules/`, `dist/`, `build/`, and `backend/uploads/` are excluded before committing or pushing:
  ```bash
  git status
  git ls-files | grep -E '\.env|uploads' || echo "No .env or uploads tracked"
  git check-ignore -v backend/.env frontend/.env backend/uploads/resumes/test.pdf
  ```
* **Production Deployment:** Set `VITE_API_URL` to your hosted backend URL, set `MONGODB_URI` to your production database (e.g., MongoDB Atlas), configure `CLIENT_ORIGIN` for your live frontend origin(s), and secure read endpoints (`GET /api/careers/applications`, `GET /api/contact`) before public exposure.
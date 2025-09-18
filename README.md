# PlanBoard
# 🌅 Sunset Notes App

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

A **modern, elegant note-taking web application** built with the **MERN stack**.  
Designed with a **dark sunset theme**, smooth animations, and an intuitive interface.

---

## ✨ Features

- 📝 **CRUD Notes** – Create, Read, Update, Delete your notes effortlessly  
- 🌌 **Dark Sunset Theme** – Soft gradient backgrounds with elegant UI  
- ⚡ **Animated Loading** – Smooth Framer Motion animations  
- 🕳️ **Empty State Handling** – Beautiful "No Notes Found" component  
- ⏱️ **Rate Limiting** – Protects your API from abuse (`express-rate-limit`)  
- 🔔 **Toast Notifications** – Success, error, and warning messages (`react-hot-toast`)  
- 📱 **Responsive Design** – Works on desktop and mobile  

---

## 🛠️ Tech Stack

- **Frontend:** React, Tailwind CSS, DaisyUI, Framer Motion, react-hot-toast  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **HTTP Client:** Axios  
- **Security/Rate Limiting:** express-rate-limit  

---

## 📂 Project Structure


frontend/
├─ src/
│ ├─ components/ # Reusable UI components (NoNotesFound, Loading)
│ ├─ pages/ # Pages (HomePage, CreatePage, NoteDetailPage)
│ ├─ lib/ # Axios instance
│ └─ App.jsx # Main app routes
backend/
├─ controllers/ # Notes controller (CRUD logic)
├─ models/ # MongoDB models
├─ routes/ # Express routes
├─ middleware/ # Rate limiter, validation
└─ server.js # Express server setup



---

## 🚀 Installation

### Backend

```bash
cd backend
npm install


Create a .env file with:

PORT=5000
MONGO_URI=your_mongodb_connection_string


Start backend server:

npm run dev

Frontend
cd frontend
npm install
npm run dev


Open the app in your browser at http://localhost:5173.

🔗 API Endpoints
Method	Endpoint	Description
GET	/api/notes	Get all notes
GET	/api/notes/:id	Get note by ID
POST	/api/notes	Create a new note
PUT	/api/notes/:id	Update a note
DELETE	/api/notes/:id	Delete a note

Rate limiting: max 15 requests per 10 seconds per IP.

📝 Usage

Open the app in your browser

Click Create to add a new note

Notes appear on the homepage in latest-first order

Click a note to view, edit, or delete

If there are no notes, a themed "No Notes Found" component is displayed

Animated loading spinner appears during async operations for smooth UX


🔒 License

This project is licensed under the MIT License.

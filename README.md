# 📝 Real-time Collaboration Platform

A full-stack **real-time collaborative document editing platform** where multiple users can create, share, and edit documents together with live updates — similar to Google Docs (basic version).

---

## 🚀 Features

- 🔐 User Authentication (Register & Login using JWT)
- 📄 Create documents with custom titles
- 🔒 Documents are private by default
- 🤝 Share documents with other users via email
- 🧑‍🤝‍🧑 Multiple users can edit the same document simultaneously
- ⚡ Real-time updates using Socket.IO
- 🛡 Secure access control at API and WebSocket levels
- 🎨 Clean and responsive UI using React

---

## 🏗️ Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Axios
- Socket.IO Client
- CSS (Global styling)

### Backend
- Node.js
- Express.js
- MongoDB (Atlas)
- JWT Authentication
- Socket.IO

### Database
- MongoDB Atlas (Cloud)

---

## 📂 Project Structure

real-time-collaboration-platform/
├── backend/
│ ├── src/
│ │ ├── models/
│ │ ├── routes/
│ │ ├── middleware/
│ │ ├── sockets/
│ │ └── server.js
│ ├── package.json
│ └── .env (not committed)
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── api/
│ │ ├── context/
│ │ ├── socket.js
│ │ ├── App.jsx
│ │ ├── main.jsx
│ │ └── index.css
│ ├── index.html
│ └── package.json
│
├── .gitignore
└── README.md


---

## 🔄 Application Flow

1. User registers and logs in
2. JWT token is stored in browser
3. User lands on Dashboard
4. User can:
   - Create a new document
   - Open existing documents
   - Share documents with other users
5. Shared users can see the document in their dashboard
6. When multiple users open the same document:
   - They join the same Socket.IO room
   - All edits are synced in real time

---

## 🔐 Security Design

- JWT protects all API routes
- Documents are **private by default**
- Only owners can share documents
- Shared users are verified before access
- WebSocket rooms are protected by access checks

---

## 🧪 How Real-Time Collaboration Works

- Each document acts as a **Socket.IO room**
- Users editing the same document join the same room
- Changes are broadcast instantly to all connected users
- Content is saved in MongoDB on each update

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB Atlas account
- Git

---

### 🔧 Backend Setup

```bash
cd backend
npm install
npm run dev

---

### .env

PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret


### 🔧 frontend Setup

cd frontend
npm install
npm run dev

###  Highlight skills

Demonstrates full-stack MERN skills
Real-time system design using WebSockets
Secure access control & authentication
Clean separation of frontend and backend
Scalable and extensible architecture

### Future Improvements

Role-based access (Viewer / Editor)
Version history
Rich-text editor (bold, italic, underline)
Cursor tracking
Deploy to cloud (Vercel + Render)

### Author

Balaram Dey
M.Tech CSE | Data Science & Full-Stack Enthusiast





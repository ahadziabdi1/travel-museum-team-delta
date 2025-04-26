# 🌍 Travel Museum

<<<<<<< HEAD
Travel Museum is a full-stack web application for managing and exploring virtual travel museums.
=======
>>>>>>> a7bcfdf (Update README.md)

It is built using **React + Vite** (frontend) and **Node.js + Express** (backend), with a **PostgreSQL** database.  
The system includes models, migrations, seeders, authentication, file uploads, and a responsive visitor interface.

---

## 🚀 Technologies Used

### Backend
- Node.js + Express.js
- Sequelize ORM (PostgreSQL)
- JWT Authentication
- Input Validation (express-validator)
- File Uploads (multer)
- Development Tools: Nodemon, Babel, Webpack

### Frontend
- React (Vite setup)
- React Bootstrap + Bootstrap 5
- Axios (API communication)
- Socket.IO (live updates for notifications and statistics)
- Redux for global state management
- React Router DOM (routing)
- React Icons
- React Toast
- ESLint & Prettier (code quality)

---

## 📚 Project Structure

- [`/backend`](./backend/README.md) – Backend setup, migrations, database, server instructions
- [`/frontend`](./frontend/README.md) – Frontend setup, dependencies, development server instructions

---

## 🛠️ Project Conventions

### Git Branching Strategy
- `feature/` – for new features (e.g., `feature/x.x.x-login-page`)
- `fix/` – for bug fixes (e.g., `fix/x.x.x-navbar-layout`)
- `component/` – for new or updated components (e.g., `component/x.x.x-profile-card`)

### Naming Conventions
- React components: `CamelCase` (e.g., `UserProfile.jsx`)
- Folders: all lowercase, one word if possible (e.g., `dashboard`, `profile`)
<<<<<<< HEAD
- Hooks: lowercase for the folder (`hooks`), inside: camelCase file names for most (e.g., `useAuth.js`)

=======
- Hooks: lowercase for the folder (`hooks`), inside: camelCase file names for most (e.g., `useAuth.js`)
>>>>>>> 1b1991b (Create README.md)

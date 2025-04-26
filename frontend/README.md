# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript and enable type-aware lint rules. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


This project is a full-stack application for managing and exploring virtual travel museums.
It is built using React + Vite (frontend) and Node.js + Express (backend), with a PostgreSQL database.
We implemented models, migrations, seeders, authentication, file uploads, and a responsive museum visitor interface.

Technologies Used:


### Backend

- Node.js + Express.js
- Sequelize (ORM for PostgreSQL)
- PostgreSQL (Database)
- Sequelize CLI (for migrations and seeders)
- bcrypt (password hashing)
- jsonwebtoken (JWT authentication)
- dotenv (environment variables)
- cors (Cross-Origin Resource Sharing)
- express-validator (input validation)
- multer (file uploads - images for museums, artists, etc.)
- nodemon (development server)
- Babel (ES6+ support in Node)
- Webpack (server bundling)

  
### Frontend

- React (Vite setup)
- React Bootstrap (UI components)
- Bootstrap 5 (styling)
- React Icons (react-icons package)
- Axios (API communication)
- React Router DOM (routing)
- Context API (state management)
- Custom Hooks
- ESLint & Prettier (code linting and formatting)


## B A C K E N D


### Install backend dependencies:

```
cd backend
npm install
npm install express
npm install sequelize
npm install jsonwebtoken
npm install dotenv
npm install multer
npm install socket.io
npm install express-validator
npm install bcrypt
npm install nodemon
npm install webpack webpack-cli
```

### Create a `.env` file in `/backend`:

```.env
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
DB_HOST=localhost
DB_DIALECT=postgres
JWT_SECRET=your_jwt_secret
PORT=your_backend_port
```

### Run Sequelize migrations and seeders:

```
npx sequelize db:migrate:undo:all
npx sequelize db:seed:undo:all
npx sequelize db:migrate
npx sequelize-cli db:seed --seed seeders/20250420-master-seeder.cjs
```
 (master seeder created to make an order of migrating and seeding)

### Start the development server:

```
npm start
```
(Note: nodemon, babel, and webpack are used for smoother development and ES6+ compatibility.)


## F R O N T E N D


### Install frontend dependencies:

```
cd frontend
npm install
npm install react-bootstrap bootstrap
npm install react-router-dom
npm install axios
npm install react-icons
npm install socket.io-client
npm install react-toastify
```

### Install important libraries:

```
npm install react-bootstrap bootstrap react-icons axios react-router-dom
```

### Start the Vite development server:

```
npm run dev
```

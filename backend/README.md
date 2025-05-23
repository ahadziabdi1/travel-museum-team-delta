# 🛠️ Travel Museum – Backend

Backend server for the Travel Museum project, built using **Node.js**, **Express.js**, and **Sequelize** ORM with a **PostgreSQL** database.

---

## 📦 Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
npm install express sequelize jsonwebtoken dotenv multer socket.io express-validator bcryptjs nodemon webpack webpack-cli helmet body-parser cookie-parser axios --save-dev mocha chai sinon --save-dev proxyquire --save-dev esmock winston --save-dev c8@latest  

Add a webpack.config.mjs file to enable ES6+ syntax compatibility in the backend.

.env file for use
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_NAME=your_db_name
DB_HOST=localhost
DB_DIALECT=postgres
JWT_SECRET=your_jwt_secret
JWT_EXPIRATION=your_number
PORT=your_backend_port

Commands for migration:
npx sequelize db:migrate:undo:all
npx sequelize db:seed:undo:all

Commands for seedeers:
npx sequelize db:migrate
npx sequelize-cli db:seed --seed seeders/20250420-master-seeder.cjs
🛠 Note: A master seeder was created to control the seeding order.

Commands for unit tests:
npm test - for starting all tests at once
npm run coverage - for checking coverage 
npm run test:one (filename) - for running specific test script

Command for starting backend "npm start"

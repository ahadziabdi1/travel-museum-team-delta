import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: "postgres",
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  logging: false
});

(async () => {
  try {
    console.log("🔄 Trying to connect...");
    await sequelize.authenticate();
    console.log("✅ Connected to DB.");
  } catch (err) {
    console.error("❌ DB connection failed:");
    console.dir(err, { depth: null });
  }
})();

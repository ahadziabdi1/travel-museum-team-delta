import dotenv from "dotenv";
import Sequelize from "sequelize";

dotenv.config();

let sequelize;

if (process.env.NODE_ENV === "production") {
  console.log("🟡 Using production DB");
  console.log("🔌 DATABASE_URL:", process.env.DATABASE_URL);

  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: "postgres",
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
    logging: false,
  });
} else {
  console.log("🟢 Using local DB");

  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USERNAME,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      dialect: "postgres",
      logging: false,
    }
  );
}

// ❗ VERY IMPORTANT: attach global error logger
process.on("unhandledRejection", (reason, promise) => {
  console.error("🧨 Unhandled Rejection:");
  console.error(reason); // ← this will finally show your Sequelize error
});

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Connected to DB");
  } catch (err) {
    console.error("❌ Database connection error:");
    console.dir(err, { depth: null }); // ← use console.dir to show nested errors
  }
})();

export default sequelize;

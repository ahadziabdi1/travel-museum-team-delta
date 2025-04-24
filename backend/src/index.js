import config from "/src/config/config";
import sequelize from "/src/config/sequelize";
import app from "./express.js";
import dotenv from "dotenv";
dotenv.config();

try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
} catch (err) {
    console.error('Unable to connect to the database:', err);  // Log the complete error object
}



app.listen(config.port, err => {
    if (err) {
        console.error(err);
    } else {
        console.log(`Server is running on port ${process.env.PORT}`);
    }
});
import express from 'express';
import dotenv from 'dotenv';
import { sequelize } from './models/index.js'; // Importovanje svih modela i sequelize konekcije
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';
import exhibitionRoutes from './routes/exhibitions.js';


dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json()); // Middleware za parsiranje JSON tela u request-ovima

app.use('/api/users', userRoutes); // Povezivanje ruta za korisnike
app.use('/api/exhibitions', exhibitionRoutes);

app.get('/', (req, res) => {
  res.send('API radi 🔥');
});

const startServer = async () => {
  try {
    await sequelize.authenticate(); // Pokušaj da se povežeš sa bazom
    console.log('Povezano s bazom!');

    app.listen(PORT, () => {
      console.log(`Server radi na http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Greška pri povezivanju s bazom:', err); // Ako se desi greška, prikazuje se u konzoli
  }
};

startServer();



import express from 'express';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import userRoutes from './routes/userRoutes.js';
import paintingsRoutes from './routes/paintingsRoutes.js';
import exhibitionRoutes from './routes/exhibitionsRoutes.js';
import museumRoutes from './routes/museumRoutes.js';
import authRoutes from './routes/authRoutes.js';

const app = express();

app.use(cors({
  origin: 'http://localhost:3000',  
  credentials: true                
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
  })
);
app.use(compression());
// app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/paintings', paintingsRoutes);
app.use('/api/exhibitions', exhibitionRoutes);
app.use('/api/museums', museumRoutes);

app.use('/uploads', express.static('uploads'));


app.get('/', (req, res) => {
  res.send('API is working');
});

app.use('/api/', authRoutes);
export default app;

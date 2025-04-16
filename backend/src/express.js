import express from 'express';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import userRoutes from './routes/userRoutes.js';
import exhibitionRoutes from './routes/exhibitionsRoutes.js';
import paintingsRoutes from './routes/paintingsRoutes.js';


const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(helmet());
app.use(compression());
app.use(cors());

app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/exhibitions', exhibitionRoutes);
app.use('/api/paintings', paintingsRoutes);

app.get('/', (req, res) => {
  res.send('API is working');
});

export default app;

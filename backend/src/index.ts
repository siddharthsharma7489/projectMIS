import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth';
import propertyRoutes from './routes/properties';
import taxRoutes from './routes/tax';
import paymentRoutes from './routes/payments';
import mutationRoutes from './routes/mutations';
import grievanceRoutes from './routes/grievances';
import userRoutes from './routes/users';
import reportRoutes from './routes/reports';
import communicationRoutes from './routes/communication';
import { errorHandler } from './middleware/errorHandler';

const app = express();
const PORT = process.env.PORT || 4000;

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length === 1 ? allowedOrigins[0] : allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/tax', taxRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/mutation-requests', mutationRoutes);
app.use('/api/grievances', grievanceRoutes);
app.use('/api/gis/properties', (req, res, next) => {
  req.url = '/gis';
  propertyRoutes(req, res, next);
});
app.use('/api/reports', reportRoutes);
app.use('/api/users', userRoutes);
app.use('/api/communication', communicationRoutes);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Uruwa Bazar MIS API running on http://localhost:${PORT}`);
});

export default app;

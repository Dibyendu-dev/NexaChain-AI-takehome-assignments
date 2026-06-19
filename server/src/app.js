import 'dotenv/config';
import express from 'express';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import investmentRoutes from './routes/investment.js';
import dashboardRoutes from './routes/dashboard.js';
import referralRoutes from './routes/referral.js';
import historyRoutes from './routes/history.js';
import { startROICron } from './jobs/roiCron.js';

const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/investments', investmentRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/referrals', referralRoutes);
app.use('/api/history', historyRoutes);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
  startROICron();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

export default app;

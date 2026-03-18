import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import userRoutes from './routes/user.routes.js'; 
import servicesRoutes from './routes/service.routes.js';
import bookingRoutes from './routes/booking.routes.js';

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

//import user routers
app.use("/api/users", userRoutes);
//import services routers
app.use("/api/services", servicesRoutes);
//import booking routers
app.use("/api/booking", bookingRoutes);

app.use("/uploads", express.static("uploads"));

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
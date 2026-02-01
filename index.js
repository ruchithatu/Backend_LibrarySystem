import { dbConnect } from "./Db/db.js";
import express from "express";
import cors from "cors";
import dotenv from 'dotenv';
import userRoute from './Route/userRoute.js';
import bookRoute from './Route/bookRoute.js';
import borrowRoute from './Route/borrowRoute.js';

dotenv.config();
const app=express();
const PORT=process.env.PORT || 5002;
app.use(express.json());
app.use(cors());
dbConnect();
app.use("/profile", userRoute);
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
app.use("/book", bookRoute);
app.use("/borrow", borrowRoute);
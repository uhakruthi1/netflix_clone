import express from "express";
import env from "dotenv";
import { connectDB } from "./database.js";
import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profilemgmnt.js"
import {authenticatetoken} from './middleware/middleware.js'

import cors from "cors"



env.config();
connectDB();

const app = express();
app.use("/", authRoutes);
app.use("/profile",authenticatetoken,profileRoutes);

app.use(cors())
app.use(express.json());


const PORT = process.env.PORT || 4000;
app.listen(PORT, "0.0.0.0", () => console.log(`Server running on port ${PORT}`));
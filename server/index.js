import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";
import pg from "pg";
import emergencyRouter from "./routes/emergency.js";
import ambulanceRouter from "./routes/ambulance.js";
import { watchEmergencies } from "./services/dispatcher.js";
import authRouter from "./routes/auth.js";

dotenv.config();
const { Pool } = pg;
export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const app = express();
const httpServer = createServer(app);
export const io = new Server(httpServer, { cors: { origin: "*" } });

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRouter);

app.use("/api/emergency", emergencyRouter);
app.use("/api/ambulance", ambulanceRouter);

watchEmergencies(); // start smart-dispatch listener

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => console.log(`API on :${PORT}`));
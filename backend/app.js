import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import employeRoutes from "./routes/employe.routes.js";
import departementRoutes from "./routes/departement.routes.js";
import posteRoutes from "./routes/poste.routes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api/employes", employeRoutes);
app.use("/api/departements", departementRoutes);
app.use("/api/postes", posteRoutes);

export default app;
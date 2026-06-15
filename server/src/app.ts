import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import clientRoutes from "./routes/clientRoutes.js";
import submissionRoutes from "./routes/submissionRoutes.js";
import { getErrorResponse } from "./utils/AppError.js";
import assistantRoutes from "./routes/assistantRoutes.js";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
});

app.use("/api/clients", clientRoutes);
app.use("/api/clients", submissionRoutes);
app.use("/api/assistant", assistantRoutes);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
   const { statusCode, message } = getErrorResponse(err);

   if(statusCode === 500) {
    console.error(err);
   }

   return res.status(statusCode).json({ message });
});
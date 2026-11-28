import express from "express";
import cors from "cors";

const app = express();

app.use(cors({
    origin: '*',
    credentials: true
}));

app.use(express.json({limit: "10mb"}));
app.use(express.urlencoded({ extended: true, limit:"10mb"}));

import { router } from "./src/router.js";

app.use(`/prizma`, router);

export { app }
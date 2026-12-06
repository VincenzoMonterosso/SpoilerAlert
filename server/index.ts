import express from "express";
import { prisma } from "./lib/prisma";

const app = express();
app.use(express.json());

app.listen(3000, () => console.log("Listening on http://localhost:3000"));

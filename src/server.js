import express, { json } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const server = express();

server.use(json({ limit: "10mb" }));
server.use(cors());
server.use(cookieParser());

export default server;

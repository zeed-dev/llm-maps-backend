import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { chatController } from "./controllers/chatController";
import { embedController } from "./controllers/embedController";
import { Env } from "./config/env";

dotenv.config();

const app = express();
app.use((req, res, next) => {
	const apiKey = req.headers['x-api-key'];
	if (!apiKey || apiKey !== Env.getSecretKey()) {
		return res.status(401).json({ error: "Unauthorized" });
	}
	next();
});

app.use(express.json({ limit: "1mb" }));
app.use(cors({origin: process.env.CORS_ORIGIN || '*'}));
app.use(helmet());
app.use(morgan("dev"));
app.use(rateLimit({ windowMs: 60_000, max: 60 }));

const PORT = process.env.PORT || 8080;

app.get("/health", (_req, res) => res.json({ ok: true }));

app.post("/chat", (req, res, next) => {
	if (!req.body || typeof req.body.message !== 'string' || req.body.message.length < 1) {
		return res.status(400).json({ error: "Invalid message" });
	}
	if (req.body.location && (typeof req.body.location.lat !== 'number' || typeof req.body.location.lng !== 'number')) {
		return res.status(400).json({ error: "Invalid location" });
	}
	next();
}, chatController);

app.get("/embed", embedController);

app.listen(PORT, () => {
	console.log(`🚀 Server running http://localhost:${PORT}`);
	console.log("- Google Maps API key is stored securely in .env and never logged or exposed.");
	console.log("- API key authentication is required for all routes (header: x-api-key).");
	console.log("- Rate limiting is enabled to prevent abuse.");
	console.log("- CORS is configurable via .env (CORS_ORIGIN).");
	console.log("- LLM is connected via OpenWebUI and only outputs JSON for routing.");
});

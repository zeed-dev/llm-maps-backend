import { Request, Response } from "express";
import { ChatUseCase } from "../usecases/ChatUseCase";
import { GoogleMapsService } from "../interfaces/GoogleMapsService";
import { LLMService } from "../interfaces/LLMService";

const llmService = new LLMService();
const mapsService = new GoogleMapsService();
const chatUseCase = new ChatUseCase(llmService, mapsService);

export async function chatController(req: Request, res: Response) {
  const result = await chatUseCase.handleChat(req.body);
  res.status(result.status).json(result.json);
}

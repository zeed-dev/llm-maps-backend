import axios from "axios";
import { ILLMService } from "./ILLMService";
import { Env } from "../config/env";


export class LLMService implements ILLMService {
  async callLLM(message: string, location?: { lat: number; lng: number }): Promise<string> {
    const OPENWEBUI_BASE_URL = Env.getOpenWebUIBaseUrl();
    const OPENWEBUI_API_KEY = Env.getOpenWebUIApiKey();
    const OPENWEBUI_MODEL = Env.getOpenWebUIModel();
    const SYSTEM_PROMPT = `
    You are a router that outputs ONLY JSON:
    1) {"tool":"find_places","params":{"query":string,"location":{"lat":number,"lng":number}?,"radius_m":number?}}
    2) {"tool":"get_directions","params":{"origin":{"lat":number,"lng":number},"destination_query":string,"mode":"driving"|"walking"|"bicycling"|"transit"}}
    `;

    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (OPENWEBUI_API_KEY) headers["Authorization"] = `Bearer ${OPENWEBUI_API_KEY}`;
    const resp = await axios.post(
      `${OPENWEBUI_BASE_URL}/api/chat/completions`,
      {
        model: OPENWEBUI_MODEL,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: location ? `${message} (user_location=${location.lat},${location.lng})` : message },
        ],
      },
      { headers }
    );
    return resp.data?.choices?.[0]?.message?.content;
  }
}

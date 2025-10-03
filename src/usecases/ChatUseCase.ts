import { IGoogleMapsService } from "../interfaces/IGoogleMapsService";
import { ILLMService } from "../interfaces/ILLMService";
import { FindPlacesSchema, GetDirectionsSchema, ChatBody } from "../entities/chat";

export class ChatUseCase {
  constructor(
    private llmService: ILLMService,
    private mapsService: IGoogleMapsService
  ) {}

  async handleChat(body: unknown) {
    const parsed = ChatBody.safeParse(body);
    if (!parsed.success) {
      return { status: 400, json: { error: parsed.error.flatten() } };
    }
    const { message, location } = parsed.data;
    try {
      const llmRaw = await this.llmService.callLLM(message, location);
      let tool: any;
      try {
        tool = JSON.parse(llmRaw);
      } catch {
        tool = { tool: "find_places", params: { query: message, location, radius_m: 3000 } };
      }
      if (tool.tool === "find_places") {
        const params = FindPlacesSchema.parse({ ...tool.params, location });
        const data = await this.mapsService.placesTextSearch(params);
        const results = (data.results || []).map((r: any) => ({
          name: r.name,
          address: r.formatted_address,
          rating: r.rating,
          place_id: r.place_id,
          link: `https://www.google.com/maps/search/?api=1&query=Google&query_place_id=${r.place_id}`,
          embed_url: `/embed?place_id=${encodeURIComponent(r.place_id)}`,
        }));
        return { status: 200, json: { tool: "find_places", results } };
      }
      if (tool.tool === "get_directions") {
        const params = GetDirectionsSchema.parse(tool.params);
        const data = await this.mapsService.directionsApi(params);
        const route = data.routes?.[0];
        const leg = route?.legs?.[0];
        const mapsLink = `https://www.google.com/maps/dir/?api=1&origin=${params.origin.lat},${params.origin.lng}&destination=${encodeURIComponent(
          params.destination_query
        )}&travelmode=${params.mode}`;
        return {
          status: 200,
          json: {
            tool: "get_directions",
            summary: route?.summary,
            distance: leg?.distance,
            duration: leg?.duration,
            link: mapsLink,
          },
        };
      }
      return { status: 400, json: { error: "Unknown tool" } };
    } catch (e: any) {
      console.error("[ChatUseCase] Error:", e);
      return { status: 500, json: { error: "Internal error", details: e?.response?.data || e.message || e } };
    }
  }
}

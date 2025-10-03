import axios from "axios";
import { z } from "zod";
import { IGoogleMapsService } from "./IGoogleMapsService";
import { FindPlacesSchema, GetDirectionsSchema } from "../entities/chat";
import { Env } from "../config/env";

export class GoogleMapsService implements IGoogleMapsService {
  async placesTextSearch(params: z.infer<typeof FindPlacesSchema>): Promise<any> {
    const MAPS_KEY = Env.getGoogleMapsKey();
    console.log("[GoogleMapsService] placesTextSearch params:", params);
    const url = "https://maps.googleapis.com/maps/api/place/textsearch/json";
    const q = new URLSearchParams({ query: params.query, key: MAPS_KEY });
    if (params.location) {
      q.set("location", `${params.location.lat},${params.location.lng}`);
      if (params.radius_m) q.set("radius", String(params.radius_m));
    }
    const { data } = await axios.get(url + "?" + q.toString());
    console.log("[GoogleMapsService] placesTextSearch response status:", data.status);
    return data;
  }

  async directionsApi(params: z.infer<typeof GetDirectionsSchema>): Promise<any> {
    const MAPS_KEY = Env.getGoogleMapsKey();
    console.log("[GoogleMapsService] directionsApi params:", params);
    const url = "https://maps.googleapis.com/maps/api/directions/json";
    const q = new URLSearchParams({
      origin: `${params.origin.lat},${params.origin.lng}`,
      destination: params.destination_query,
      mode: params.mode,
      key: MAPS_KEY,
    });
    const { data } = await axios.get(url + "?" + q.toString());
    console.log("[GoogleMapsService] directionsApi response status:", data.status);
    return data;
  }
}

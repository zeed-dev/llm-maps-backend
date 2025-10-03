import { z } from "zod";
import { FindPlacesSchema, GetDirectionsSchema } from "../entities/chat";

export interface IGoogleMapsService {
  placesTextSearch(params: z.infer<typeof FindPlacesSchema>): Promise<any>;
  directionsApi(params: z.infer<typeof GetDirectionsSchema>): Promise<any>;
}

import { z } from "zod";

export const LatLngSchema = z.object({ lat: z.number(), lng: z.number() });

export const ChatBody = z.object({ message: z.string().min(1), location: LatLngSchema.optional() });

export const FindPlacesSchema = z.object({
  query: z.string(),
  location: LatLngSchema.optional(),
  radius_m: z.number().optional(),
});

export const GetDirectionsSchema = z.object({
  origin: LatLngSchema,
  destination_query: z.string(),
  mode: z.enum(["driving", "walking", "bicycling", "transit"]).default("driving"),
});

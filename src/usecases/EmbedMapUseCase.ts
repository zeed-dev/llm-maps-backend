import { Env } from "../config/env";

export class EmbedMapUseCase {
  buildEmbedSrc(place_id?: string, q?: string): string | null {
    const MAPS_KEY = Env.getGoogleMapsKey();
    if (place_id) {
      return `https://www.google.com/maps/embed/v1/place?key=${MAPS_KEY}&q=place_id:${place_id}`;
    }
    if (q) {
      return `https://www.google.com/maps/embed/v1/search?q=${encodeURIComponent(q)}&key=${MAPS_KEY}`;
    }
    return null;
  }
}

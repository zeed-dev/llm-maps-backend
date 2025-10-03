export const Env = {
  getGoogleMapsKey(): string {
    return process.env.GOOGLE_MAPS_API_KEY || "";
  },
  getOpenWebUIBaseUrl(): string {
    return process.env.OPENWEBUI_BASE_URL || "";
  },
  getOpenWebUIApiKey(): string {
    return process.env.OPENWEBUI_API_KEY || "";
  },
  getOpenWebUIModel(): string {
    return process.env.OPENWEBUI_MODEL || "llama3.1:latest";
  },
  getPort(): string | number {
    return process.env.PORT || 8080;
  },
  getSecretKey(): string {
    return process.env.SECRET_KEY || "";
  },
};

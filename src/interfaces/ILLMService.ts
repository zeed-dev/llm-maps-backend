export interface ILLMService {
  callLLM(message: string, location?: { lat: number; lng: number }): Promise<string>;
}

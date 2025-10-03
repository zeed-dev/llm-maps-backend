import { Request, Response } from "express";
import { EmbedMapUseCase } from "../usecases/EmbedMapUseCase";

export function embedController(req: Request, res: Response) {
  const { place_id, q } = req.query as { place_id?: string; q?: string };
  const usecase = new EmbedMapUseCase();
  const src = usecase.buildEmbedSrc(place_id, q);
  if (!src) return res.status(400).send("Missing place_id or q");
  res.send(`<iframe width="100%" height="100%" style="border:0" src="${src}"></iframe>`);
}
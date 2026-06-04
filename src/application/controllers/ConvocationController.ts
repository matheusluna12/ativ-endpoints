import { Request, Response } from "express";
import { ConvocationService } from "../../infrastructure/services/convocation.service.js";

const service = new ConvocationService();

export class ConvocationController {
  convoke = async (req: Request, res: Response) => {
    try {
      // dica: extrair teamId, playerId, number de req.body
      // retornar res.status(201).json(convocation)
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message || "Internal error" });
    }
  };

  cut = async (req: Request, res: Response) => {
    try {
      // dica: id vem de req.params.id (converter para número)
      // retornar res.status(204).send()
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message || "Internal error" });
    }
  };
}
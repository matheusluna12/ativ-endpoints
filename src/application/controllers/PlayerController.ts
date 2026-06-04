import { Request, Response } from "express";
import { PlayerRepository } from "../../infrastructure/repositories/player.repository.js";

const playerRepo = new PlayerRepository();

export class PlayerController {
  list = async (req: Request, res: Response) => {
    try {
      const { position, nationality, q } = req.query as Record<string, string>;
      const players = await playerRepo.list({ position, nationality, q });
      res.json(players);
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message || "Internal error" });
    }
  };

  update = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const player = await playerRepo.findById(id);
      if (!player) return res.status(404).json({ error: "Jogador não encontrado" });
      const { injured, club } = req.body;
      const updated = await playerRepo.update(id, { injured, club });
      res.json(updated);
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message || "Internal error" });
    }
  };
}
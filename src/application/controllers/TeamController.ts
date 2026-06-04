import { Request, Response } from "express";
import { TeamRepository } from "../../infrastructure/repositories/team.repository.js";

const teamRepo = new TeamRepository();

export class TeamController {
  list = async (_req: Request, res: Response) => {
    try {
      const teams = await teamRepo.list();
      res.json(teams);
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message || "Internal error" });
    }
  };

  getConvocation = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);
      const team = await teamRepo.findById(id);
      if (!team) return res.status(404).json({ error: "Seleção não encontrada" });
      res.json(team);
    } catch (err: any) {
      res.status(err.status || 500).json({ error: err.message || "Internal error" });
    }
  };
}

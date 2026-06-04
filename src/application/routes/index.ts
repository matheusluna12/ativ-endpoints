import { Router } from "express";
import { TeamController } from "../controllers/TeamController.js";
import { PlayerController } from "../controllers/PlayerController.js";
import { ConvocationController } from "../controllers/ConvocationController.js";

export const router = Router();

const teamCtrl = new TeamController();
const playerCtrl = new PlayerController();
const convocationCtrl = new ConvocationController();

// Seleções
router.get("/teams", teamCtrl.list);
router.get("/teams/:id/convocation", teamCtrl.getConvocation);

// Jogadores
router.get("/players", playerCtrl.list);
router.patch("/players/:id", playerCtrl.update);

// Convocações
router.post("/convocations", convocationCtrl.convoke);
router.delete("/convocations/:id", convocationCtrl.cut);

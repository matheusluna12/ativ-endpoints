import { ConvocationRepository } from "../repositories/convocation.repository.js";
import { PlayerRepository } from "../repositories/player.repository.js";
import { TeamRepository } from "../repositories/team.repository.js";

const convocationRepo = new ConvocationRepository();
const playerRepo = new PlayerRepository();
const teamRepo = new TeamRepository();

const POSITION_LIMITS: Record<string, number> = {
  GOLEIRO: 3,
  DEFENSOR: 9,
  MEIOCAMPISTA: 9,
  ATACANTE: 5,
};

const MAX_SQUAD_SIZE = 26;

export class ConvocationService {
  async convoke(payload: { teamId: number; playerId: number; number?: number }) {
    // 1. verificar se a seleção existe — se não: { status: 404, message: "Seleção não encontrada" }
    const team = await teamRepo.findById(payload.teamId);
    if (!team) throw { status: 404, message: "Seleção não encontrada" };

    // 2. verificar se o jogador existe — se não: { status: 404, message: "Jogador não encontrado" }
    const player = await playerRepo.findById(payload.playerId);
    if (!player) throw { status: 404, message: "Jogador não encontrado" };

    // 3. verificar se player.injured === true — se sim: { status: 400, message: "Jogador está lesionado e não pode ser convocado" }
    if (player.injured) throw { status: 400, message: "Jogador está lesionado e não pode ser convocado" };

    // 4. verificar se jogador já está em qualquer convocação (findByPlayer) — se sim: { status: 409, message: "Jogador já está convocado para outra seleção" }
    const existing = await convocationRepo.findByPlayer(payload.playerId);
    const alreadyInThisTeam = existing.find(c => c.teamId === payload.teamId);

    // 5. verificar se já está nesta seleção (findByTeamAndPlayer) — se sim: { status: 409, message: "Jogador já está nesta convocação" }
    if (alreadyInThisTeam) throw { status: 409, message: "Jogador já está nesta convocação" };
    if (existing.length > 0) throw { status: 409, message: "Jogador já está convocado para outra seleção" };

    // 6. verificar limite total (countByTeam >= MAX_SQUAD_SIZE) — se sim: { status: 409, message: "Limite de 26 jogadores atingido" }
    const totalCount = await convocationRepo.countByTeam(payload.teamId);
    if (totalCount >= MAX_SQUAD_SIZE) throw { status: 409, message: "Limite de 26 jogadores atingido" };

    // 7. verificar limite por posição (countByTeamAndPosition >= POSITION_LIMITS[player.position]) — se sim: { status: 409, message: `Limite de ${POSITION_LIMITS[player.position]} jogadores para ${player.position} atingido` }
    const positionCount = await convocationRepo.countByTeamAndPosition(payload.teamId, player.position);
    const positionLimit = POSITION_LIMITS[player.position];
    if (positionCount >= positionLimit) {
      throw { status: 409, message: `Limite de ${positionLimit} jogadores para ${player.position} atingido` };
    }

    // 8. criar e retornar a convocação
    return convocationRepo.create(payload);
  }

  async cut(id: number) {
    // 1. verificar se a convocação existe (findById) — se não: { status: 404, message: "Convocação não encontrada" }
    const convocation = await convocationRepo.findById(id);
    if (!convocation) throw { status: 404, message: "Convocação não encontrada" };

    // 2. deletar e retornar undefined (204)
    await convocationRepo.delete(id);
  }
}
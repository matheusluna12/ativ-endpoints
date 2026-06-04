import { prisma } from "../prisma/index.js";

export class ConvocationRepository {
  async countByTeam(teamId: number) {
    // dica: prisma.convocation.count({ where: { teamId } })
    return prisma.convocation.count({ where: { teamId } });
  }

  async countByTeamAndPosition(teamId: number, position: string) {
    // dica: prisma.convocation.count({ where: { teamId, player: { position } } })
    return prisma.convocation.count({ where: { teamId, player: { position: position as any } } });
  }

  async findByTeamAndPlayer(teamId: number, playerId: number) {
    // dica: prisma.convocation.findUnique com where teamId_playerId
    return prisma.convocation.findUnique({ where: { teamId_playerId: { teamId, playerId } } });
  }

  async findByPlayer(playerId: number) {
    // dica: prisma.convocation.findMany({ where: { playerId }, include: { team: true } })
    // usado para checar se jogador já está em outra seleção
    return prisma.convocation.findMany({ where: { playerId }, include: { team: true } });
  }

  async create(data: { teamId: number; playerId: number; number?: number }) {
    // dica: prisma.convocation.create({ data, include: { player: true, team: true } })
    return prisma.convocation.create({ data, include: { player: true, team: true } });
  }

  async findById(id: number) {
    // dica: prisma.convocation.findUnique({ where: { id }, include: { player: true, team: true } })
    return prisma.convocation.findUnique({ where: { id }, include: { player: true, team: true } });
  }

  async delete(id: number) {
    // dica: prisma.convocation.delete({ where: { id } })
    return prisma.convocation.delete({ where: { id } });
  }
}
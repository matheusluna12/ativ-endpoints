import { prisma } from "../prisma/index.js";

export class PlayerRepository {
  async list(filters: { position?: string; nationality?: string; q?: string }) {
    return prisma.player.findMany({
      where: {
        ...(filters.position && { position: filters.position as any }),
        ...(filters.nationality && { nationality: filters.nationality }),
        ...(filters.q && {
          OR: [
            { name: { contains: filters.q, mode: "insensitive" } },
            { club: { contains: filters.q, mode: "insensitive" } },
          ],
        }),
      },
      include: { team: true },
      orderBy: { name: "asc" },
    });
  }

  async findById(id: number) {
    return prisma.player.findUnique({ where: { id }, include: { team: true } });
  }

  async update(id: number, data: { injured?: boolean; club?: string }) {
    return prisma.player.update({ where: { id }, data });
  }
}
import { prisma } from "../prisma/index.js";

export class TeamRepository {
  async list() {
    return prisma.team.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { convocations: true } } },
    });
  }

  async findById(id: number) {
    return prisma.team.findUnique({
      where: { id },
      include: { convocations: { include: { player: true } } },
    });
  }
}
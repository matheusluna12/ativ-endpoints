import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // Seleções
  const brasil = await prisma.team.upsert({
    where: { country: "Brasil" },
    update: {},
    create: { name: "Seleção Brasileira", country: "Brasil", group: "A" },
  });

  const argentina = await prisma.team.upsert({
    where: { country: "Argentina" },
    update: {},
    create: { name: "Seleção Argentina", country: "Argentina", group: "A" },
  });

  await prisma.team.upsert({
    where: { country: "França" },
    update: {},
    create: { name: "Seleção Francesa", country: "França", group: "B" },
  });

  await prisma.team.upsert({
    where: { country: "Alemanha" },
    update: {},
    create: { name: "Seleção Alemã", country: "Alemanha", group: "B" },
  });

  // Jogadores do Brasil
  const jogadoresBrasil = [
    { name: "Alisson", position: "GOLEIRO", club: "Liverpool" },
    { name: "Ederson", position: "GOLEIRO", club: "Manchester City" },
    { name: "Weverton", position: "GOLEIRO", club: "Palmeiras" },
    { name: "Marquinhos", position: "DEFENSOR", club: "PSG" },
    { name: "Militão", position: "DEFENSOR", club: "Real Madrid" },
    { name: "Danilo", position: "DEFENSOR", club: "Juventus" },
    { name: "Casemiro", position: "MEIOCAMPISTA", club: "Manchester United" },
    { name: "Lucas Paquetá", position: "MEIOCAMPISTA", club: "West Ham" },
    { name: "Vinícius Jr", position: "ATACANTE", club: "Real Madrid" },
    { name: "Rodrygo", position: "ATACANTE", club: "Real Madrid" },
  ];

  for (const j of jogadoresBrasil) {
    const player = await prisma.player.upsert({
      where: { id: (await prisma.player.findFirst({ where: { name: j.name, nationality: "Brasil" } }))?.id ?? 0 },
      update: {},
      create: { ...j, nationality: "Brasil", teamId: brasil.id, position: j.position as any },
    });

    await prisma.convocation.upsert({
      where: { teamId_playerId: { teamId: brasil.id, playerId: player.id } },
      update: {},
      create: { teamId: brasil.id, playerId: player.id },
    }).catch(() => {});
  }

  // Jogadores da Argentina (sem convocação — disponíveis para ser convocados)
  const jogadoresArgentina = [
    { name: "Dibu Martínez", position: "GOLEIRO", club: "Aston Villa" },
    { name: "Nahuel Molina", position: "DEFENSOR", club: "Atlético de Madrid" },
    { name: "Lisandro Martínez", position: "DEFENSOR", club: "Manchester United" },
    { name: "Rodrigo De Paul", position: "MEIOCAMPISTA", club: "Atlético de Madrid" },
    { name: "Enzo Fernández", position: "MEIOCAMPISTA", club: "Chelsea" },
    { name: "Lionel Messi", position: "ATACANTE", club: "Inter Miami" },
    { name: "Lautaro Martínez", position: "ATACANTE", club: "Inter de Milão" },
  ];

  for (const j of jogadoresArgentina) {
    await prisma.player.upsert({
      where: { id: (await prisma.player.findFirst({ where: { name: j.name, nationality: "Argentina" } }))?.id ?? 0 },
      update: {},
      create: { ...j, nationality: "Argentina", teamId: argentina.id, position: j.position as any },
    });
  }

  console.log("Seed complete");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

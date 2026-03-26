const prisma = require("../src/data/prisma");
const { gerarHashSenha } = require("../src/services/security.service");

async function main() {
  await prisma.alertaSeguranca.deleteMany();
  await prisma.prontuario.deleteMany();
  await prisma.agente.deleteMany();
  await prisma.paciente.deleteMany();
  await prisma.tenda.deleteMany();
  await prisma.dadoEpidemiologico.deleteMany();

  const drHelena = await prisma.agente.create({
    data: {
      nome: "Dra. Helena Rios",
      registroProfissional: "CRM-12345",
      funcao: "MEDICO",
      especialidade: "Infectologia",
      senhaHash: await gerarHashSenha("senha123"),
      biometriaHabilitada: true,
    },
  });

  const agenteCarlos = await prisma.agente.create({
    data: {
      nome: "Carlos Souza",
      registroProfissional: "MSF-9988",
      funcao: "AGENTE_CAMPO",
      especialidade: "Logística",
      senhaHash: await gerarHashSenha("senha456"),
      biometriaHabilitada: false,
    },
  });

  const pacienteJoao = await prisma.paciente.create({
    data: {
      nomeCompleto: "João da Silva",
      codigoIdentificacao: "AEGIS-QR-001",
      genero: "MASCULINO",
      dataNascimento: new Date("1985-06-15"),
      nacionalidade: "Sudanesa",
      statusSaude: "CRITICO",
    },
  });

  const pacienteMaria = await prisma.paciente.create({
    data: {
      nomeCompleto: "Maria Amina",
      codigoIdentificacao: "AEGIS-QR-002",
      genero: "FEMININO",
      dataNascimento: new Date("1992-10-20"),
      nacionalidade: "Síria",
      statusSaude: "ESTAVEL",
    },
  });

  await prisma.tenda.createMany({
    data: [
      {
        nome: "Triagem Alpha",
        tipo: "MEDICA",
        capacidadeMaxima: 50,
        ocupacaoAtual: 12,
        posicaoX: 15.5,
        posicaoY: 20.0,
      },
      {
        nome: "Suprimentos Médicos",
        tipo: "SUPRIMENTOS",
        capacidadeMaxima: 100,
        ocupacaoAtual: 85,
        posicaoX: 45.0,
        posicaoY: 15.5,
      },
      {
        nome: "Dormitório B",
        tipo: "ALOJAMENTO",
        capacidadeMaxima: 30,
        ocupacaoAtual: 28,
        posicaoX: 10.0,
        posicaoY: 75.0,
      },
      {
        nome: "Centro de Comando",
        tipo: "COMANDO",
        capacidadeMaxima: 10,
        ocupacaoAtual: 4,
        posicaoX: 80.5,
        posicaoY: 50.0,
      },
    ],
  });

  await prisma.dadoEpidemiologico.createMany({
    data: [
      {
        nomeDoenca: "Malária",
        totalCasos: 150,
        indiceGravidade: 0.85,
        taxaTransmissao: 0.4,
      },
      {
        nomeDoenca: "Cólera",
        totalCasos: 45,
        indiceGravidade: 0.95,
        taxaTransmissao: 0.9,
      },
      {
        nomeDoenca: "Gripe",
        totalCasos: 310,
        indiceGravidade: 0.2,
        taxaTransmissao: 0.75,
      },
      {
        nomeDoenca: "Dengue",
        totalCasos: 85,
        indiceGravidade: 0.6,
        taxaTransmissao: 0.35,
      },
      {
        nomeDoenca: "Desnutrição",
        totalCasos: 120,
        indiceGravidade: 0.7,
        taxaTransmissao: 0.1,
      },
    ],
  });

  await prisma.prontuario.create({
    data: {
      pacienteId: pacienteJoao.id,
      agenteId: drHelena.id,
      sintomas: "Febre alta, calafrios e tremores persistentes.",
      diagnostico: "Suspeita de Malária grave.",
      prescricaoMedicamentosa: "Artesunato IV, hidratação contínua.",
      nivelUrgencia: 5,
      latitude: -3.7445,
      longitude: -38.5322,
      sincronizado: true,
    },
  });

  await prisma.alertaSeguranca.create({
    data: {
      agenteId: agenteCarlos.id,
      tipoAlerta: "QUEDA_DETECTADA",
      latitude: -3.7455,
      longitude: -38.533,
      resolvido: false,
      codigoMorseEnviado: true,
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

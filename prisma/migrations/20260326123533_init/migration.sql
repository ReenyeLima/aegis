-- CreateTable
CREATE TABLE `agentes` (
    `id` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `registroProfissional` VARCHAR(191) NOT NULL,
    `funcao` ENUM('MEDICO', 'AGENTE_CAMPO', 'COORDENADOR_BASE') NOT NULL,
    `especialidade` VARCHAR(191) NULL,
    `senhaHash` VARCHAR(191) NOT NULL,
    `biometriaHabilitada` BOOLEAN NOT NULL DEFAULT false,
    `ultimoLogin` DATETIME(3) NULL,

    UNIQUE INDEX `agentes_registroProfissional_key`(`registroProfissional`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `pacientes` (
    `id` VARCHAR(191) NOT NULL,
    `nomeCompleto` VARCHAR(191) NOT NULL,
    `codigoIdentificacao` VARCHAR(191) NOT NULL,
    `hashBiometrico` TEXT NULL,
    `genero` ENUM('MASCULINO', 'FEMININO', 'OUTRO', 'DESCONHECIDO') NOT NULL DEFAULT 'DESCONHECIDO',
    `dataNascimento` DATETIME(3) NOT NULL,
    `nacionalidade` VARCHAR(191) NOT NULL,
    `statusSaude` ENUM('CRITICO', 'ESTAVEL', 'EM_TRATAMENTO', 'ALTA') NOT NULL DEFAULT 'ESTAVEL',
    `caminhoFoto` VARCHAR(191) NULL,

    UNIQUE INDEX `pacientes_codigoIdentificacao_key`(`codigoIdentificacao`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `prontuarios` (
    `id` VARCHAR(191) NOT NULL,
    `dataHoraAtendimento` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `sintomas` TEXT NOT NULL,
    `diagnostico` TEXT NOT NULL,
    `prescricaoMedicamentosa` TEXT NOT NULL,
    `nivelUrgencia` INTEGER NOT NULL,
    `caminhoAudioNota` VARCHAR(191) NULL,
    `latitude` DOUBLE NOT NULL,
    `longitude` DOUBLE NOT NULL,
    `sincronizado` BOOLEAN NOT NULL DEFAULT false,
    `pacienteId` VARCHAR(191) NOT NULL,
    `agenteId` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tendas` (
    `id` VARCHAR(191) NOT NULL,
    `nome` VARCHAR(191) NOT NULL,
    `tipo` ENUM('MEDICA', 'SUPRIMENTOS', 'ALOJAMENTO', 'COMANDO') NOT NULL,
    `capacidadeMaxima` INTEGER NOT NULL,
    `ocupacaoAtual` INTEGER NOT NULL DEFAULT 0,
    `posicaoX` DOUBLE NOT NULL,
    `posicaoY` DOUBLE NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `dados_epidemiologicos` (
    `id` VARCHAR(191) NOT NULL,
    `nomeDoenca` VARCHAR(191) NOT NULL,
    `totalCasos` INTEGER NOT NULL,
    `indiceGravidade` DOUBLE NOT NULL,
    `taxaTransmissao` DOUBLE NOT NULL,
    `dataReferencia` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `alertas_seguranca` (
    `id` VARCHAR(191) NOT NULL,
    `tipoAlerta` ENUM('QUEDA_DETECTADA', 'SOS_MANUAL', 'INVASAO_AREA') NOT NULL,
    `latitude` DOUBLE NOT NULL,
    `longitude` DOUBLE NOT NULL,
    `dataHora` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `resolvido` BOOLEAN NOT NULL DEFAULT false,
    `codigoMorseEnviado` BOOLEAN NOT NULL DEFAULT false,
    `agenteId` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `prontuarios` ADD CONSTRAINT `prontuarios_pacienteId_fkey` FOREIGN KEY (`pacienteId`) REFERENCES `pacientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `prontuarios` ADD CONSTRAINT `prontuarios_agenteId_fkey` FOREIGN KEY (`agenteId`) REFERENCES `agentes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `alertas_seguranca` ADD CONSTRAINT `alertas_seguranca_agenteId_fkey` FOREIGN KEY (`agenteId`) REFERENCES `agentes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

const swaggerJSDoc = require("swagger-jsdoc");

function criarEspecificacaoSwagger() {
  const porta = process.env.PORT || 3000;
  const urlServidor = process.env.API_BASE_URL || `http://localhost:${porta}`;

  const opcoes = {
    definition: {
      openapi: "3.0.3",
      info: {
        title: "Aegis API",
        version: "1.0.0",
        description: "Documentacao da API do projeto Aegis.",
      },
      servers: [
        {
          url: urlServidor,
          description: "Servidor atual da API",
        },
      ],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
            description: "Informe o token JWT no formato Bearer.",
          },
        },
        schemas: {
          MensagemSucesso: {
            type: "object",
            properties: {
              mensagem: { type: "string", example: "Operacao realizada com sucesso." },
            },
          },
          Agente: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid", example: "d9fd3d57-46ad-4d40-a2db-0d28f13fdd5a" },
              nome: { type: "string", example: "Dra. Helena Rios" },
              registroProfissional: { type: "string", example: "CRM-12345" },
              funcao: {
                type: "string",
                enum: ["MEDICO", "AGENTE_CAMPO", "COORDENADOR_BASE"],
                example: "MEDICO",
              },
              especialidade: { type: "string", nullable: true, example: "Infectologia" },
              biometriaHabilitada: { type: "boolean", example: true },
              ultimoLogin: { type: "string", format: "date-time", nullable: true },
            },
          },
          AgenteEntrada: {
            type: "object",
            required: ["nome", "registroProfissional", "funcao", "senha"],
            properties: {
              nome: { type: "string", example: "Dra. Helena Rios" },
              registroProfissional: { type: "string", example: "CRM-12345" },
              funcao: {
                type: "string",
                enum: ["MEDICO", "AGENTE_CAMPO", "COORDENADOR_BASE"],
                example: "MEDICO",
              },
              especialidade: { type: "string", nullable: true, example: "Infectologia" },
              senha: { type: "string", format: "password", example: "senha123" },
              biometriaHabilitada: { type: "boolean", example: true },
            },
          },
          Paciente: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid", example: "e6a663b4-a530-4d48-a3a7-242822f7b8df" },
              nomeCompleto: { type: "string", example: "Joao da Silva" },
              codigoIdentificacao: { type: "string", example: "AEGIS-QR-001" },
              hashBiometrico: { type: "string", nullable: true },
              genero: { type: "string", enum: ["MASCULINO", "FEMININO", "OUTRO", "DESCONHECIDO"], example: "MASCULINO" },
              dataNascimento: { type: "string", format: "date-time", example: "1985-06-15T00:00:00.000Z" },
              nacionalidade: { type: "string", example: "Sudanesa" },
              statusSaude: { type: "string", enum: ["CRITICO", "ESTAVEL", "EM_TRATAMENTO", "ALTA"], example: "CRITICO" },
              caminhoFoto: { type: "string", nullable: true },
            },
          },
          PacienteEntrada: {
            type: "object",
            required: ["nomeCompleto", "codigoIdentificacao", "dataNascimento", "nacionalidade"],
            properties: {
              nomeCompleto: { type: "string", example: "Joao da Silva" },
              codigoIdentificacao: { type: "string", example: "AEGIS-QR-001" },
              genero: { type: "string", enum: ["MASCULINO", "FEMININO", "OUTRO", "DESCONHECIDO"], example: "MASCULINO" },
              dataNascimento: { type: "string", format: "date-time", example: "1985-06-15T00:00:00.000Z" },
              nacionalidade: { type: "string", example: "Sudanesa" },
              statusSaude: { type: "string", enum: ["CRITICO", "ESTAVEL", "EM_TRATAMENTO", "ALTA"], example: "CRITICO" },
              caminhoFoto: { type: "string", nullable: true },
            },
          },
          Prontuario: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              dataHoraAtendimento: { type: "string", format: "date-time" },
              sintomas: { type: "string", example: "Febre alta, calafrios e tremores persistentes." },
              diagnostico: { type: "string", example: "Suspeita de Malaria grave." },
              prescricaoMedicamentosa: { type: "string", example: "Artesunato IV, hidratacao continua." },
              nivelUrgencia: { type: "integer", minimum: 1, maximum: 5, example: 5 },
              caminhoAudioNota: { type: "string", nullable: true },
              latitude: { type: "number", format: "float", example: -3.7445 },
              longitude: { type: "number", format: "float", example: -38.5322 },
              sincronizado: { type: "boolean", example: true },
              pacienteId: { type: "string", format: "uuid" },
              agenteId: { type: "string", format: "uuid" },
            },
          },
          ProntuarioEntrada: {
            type: "object",
            required: ["sintomas", "diagnostico", "prescricaoMedicamentosa", "nivelUrgencia", "latitude", "longitude", "pacienteId", "agenteId"],
            properties: {
              sintomas: { type: "string", example: "Febre alta, calafrios e tremores persistentes." },
              diagnostico: { type: "string", example: "Suspeita de Malaria grave." },
              prescricaoMedicamentosa: { type: "string", example: "Artesunato IV, hidratacao continua." },
              nivelUrgencia: { type: "integer", minimum: 1, maximum: 5, example: 5 },
              caminhoAudioNota: { type: "string", nullable: true },
              latitude: { type: "number", format: "float", example: -3.7445 },
              longitude: { type: "number", format: "float", example: -38.5322 },
              sincronizado: { type: "boolean", example: true },
              pacienteId: { type: "string", format: "uuid" },
              agenteId: { type: "string", format: "uuid" },
            },
          },
          Tenda: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              nome: { type: "string", example: "Triagem Alpha" },
              tipo: { type: "string", enum: ["MEDICA", "SUPRIMENTOS", "ALOJAMENTO", "COMANDO"], example: "MEDICA" },
              capacidadeMaxima: { type: "integer", example: 50 },
              ocupacaoAtual: { type: "integer", example: 12 },
              posicaoX: { type: "number", format: "float", example: 15.5 },
              posicaoY: { type: "number", format: "float", example: 20.0 },
            },
          },
          TendaEntrada: {
            type: "object",
            required: ["nome", "tipo", "capacidadeMaxima", "posicaoX", "posicaoY"],
            properties: {
              nome: { type: "string", example: "Triagem Alpha" },
              tipo: { type: "string", enum: ["MEDICA", "SUPRIMENTOS", "ALOJAMENTO", "COMANDO"], example: "MEDICA" },
              capacidadeMaxima: { type: "integer", example: 50 },
              ocupacaoAtual: { type: "integer", example: 12 },
              posicaoX: { type: "number", format: "float", example: 15.5 },
              posicaoY: { type: "number", format: "float", example: 20.0 },
            },
          },
          DadoEpidemiologico: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              nomeDoenca: { type: "string", example: "Malaria" },
              totalCasos: { type: "integer", example: 150 },
              indiceGravidade: { type: "number", format: "float", example: 0.85 },
              taxaTransmissao: { type: "number", format: "float", example: 0.4 },
              dataReferencia: { type: "string", format: "date-time" },
            },
          },
          DadoEpidemiologicoEntrada: {
            type: "object",
            required: ["nomeDoenca", "totalCasos", "indiceGravidade", "taxaTransmissao"],
            properties: {
              nomeDoenca: { type: "string", example: "Malaria" },
              totalCasos: { type: "integer", example: 150 },
              indiceGravidade: { type: "number", format: "float", example: 0.85 },
              taxaTransmissao: { type: "number", format: "float", example: 0.4 },
              dataReferencia: { type: "string", format: "date-time", nullable: true },
            },
          },
          AlertaSeguranca: {
            type: "object",
            properties: {
              id: { type: "string", format: "uuid" },
              tipoAlerta: { type: "string", enum: ["QUEDA_DETECTADA", "SOS_MANUAL", "INVASAO_AREA"], example: "QUEDA_DETECTADA" },
              latitude: { type: "number", format: "float", example: -3.7455 },
              longitude: { type: "number", format: "float", example: -38.533 },
              dataHora: { type: "string", format: "date-time" },
              resolvido: { type: "boolean", example: false },
              codigoMorseEnviado: { type: "boolean", example: true },
              agenteId: { type: "string", format: "uuid" },
            },
          },
          AlertaSegurancaEntrada: {
            type: "object",
            required: ["tipoAlerta", "latitude", "longitude", "agenteId"],
            properties: {
              tipoAlerta: { type: "string", enum: ["QUEDA_DETECTADA", "SOS_MANUAL", "INVASAO_AREA"], example: "QUEDA_DETECTADA" },
              latitude: { type: "number", format: "float", example: -3.7455 },
              longitude: { type: "number", format: "float", example: -38.533 },
              resolvido: { type: "boolean", example: false },
              codigoMorseEnviado: { type: "boolean", example: true },
              agenteId: { type: "string", format: "uuid" },
            },
          },
          LoginRequest: {
            type: "object",
            required: ["registroProfissional", "senha"],
            properties: {
              registroProfissional: { type: "string", example: "CRM-12345" },
              senha: { type: "string", format: "password", example: "senha123" },
            },
          },
          LoginResponse: {
            type: "object",
            properties: {
              mensagem: { type: "string", example: "Login realizado com sucesso." },
              token: { type: "string", example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." },
              agente: { $ref: "#/components/schemas/Agente" },
            },
          },
          ErroPadrao: {
            type: "object",
            properties: {
              mensagem: { type: "string", example: "Credenciais invalidas." },
            },
          },
        },
        parameters: {
          IdPath: {
            in: "path",
            name: "id",
            required: true,
            schema: { type: "string" },
            description: "Identificador do recurso",
          },
        },
        responses: {
          RequisicaoInvalida: {
            description: "Erro de validacao da requisicao.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErroPadrao" },
              },
            },
          },
          NaoAutorizado: {
            description: "Token invalido, expirado ou credenciais invalidas.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErroPadrao" },
              },
            },
          },
          NaoEncontrado: {
            description: "Recurso nao encontrado.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErroPadrao" },
              },
            },
          },
          ErroInterno: {
            description: "Erro interno do servidor.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErroPadrao" },
              },
            },
          },
          SucessoPadrao: {
            description: "Operacao executada com sucesso.",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/MensagemSucesso" },
              },
            },
          },
        },
      },
      security: [{ bearerAuth: [] }],
      tags: [
        { name: "Auth", description: "Autenticacao e autorizacao" },
        { name: "Agente", description: "Operacoes com agentes" },
        { name: "Paciente", description: "Operacoes com pacientes" },
        { name: "Prontuario", description: "Operacoes com prontuarios" },
        { name: "Tenda", description: "Operacoes com tendas" },
        { name: "DadoEpidemiologico", description: "Operacoes epidemiologicas" },
        { name: "AlertaSeguranca", description: "Operacoes de alertas de seguranca" },
      ],
      "x-tagGroups": [
        {
          name: "Autenticacao",
          tags: ["Auth"],
        },
        {
          name: "Cadastro Base",
          tags: ["Agente", "Paciente"],
        },
        {
          name: "Operacao de Campo",
          tags: ["Prontuario", "Tenda", "DadoEpidemiologico", "AlertaSeguranca"],
        },
      ],
    },
    apis: [
      "./src/routes/*.js",
      "./src/controllers/*.js",
    ],
  };

  return swaggerJSDoc(opcoes);
}

module.exports = {
  criarEspecificacaoSwagger,
};

require('dotenv').config();
const express = require('express');
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const { criarEspecificacaoSwagger } = require("./src/docs/swagger");

const app = express();
app.use(express.json());
app.use(cors());
const especificacaoSwagger = criarEspecificacaoSwagger();

const { autenticarJwt } = require("./src/middlewares/autenticacao.middleware");
const alertasegurancaRoutes = require('./src/routes/alertaseguranca.routes');
const authRoutes = require('./src/routes/auth.routes');

app.get("/docs.json", (_req, res) => {
  res.status(200).json(especificacaoSwagger);
});
app.use("/docs", swaggerUi.serve, swaggerUi.setup(especificacaoSwagger, {
  customSiteTitle: "Aegis API Docs",
  swaggerOptions: {
    persistAuthorization: true,
    docExpansion: "none",
  },
}));

app.use('/auth', authRoutes);

app.use('/alertaseguranca', autenticarJwt, alertasegurancaRoutes);

const dadoepidemiologicoRoutes = require('./src/routes/dadoepidemiologico.routes');

app.use('/dadoepidemiologico', autenticarJwt, dadoepidemiologicoRoutes);


const tendaRoutes = require('./src/routes/tenda.routes');

app.use('/tenda', autenticarJwt, tendaRoutes);


const prontuarioRoutes = require('./src/routes/prontuario.routes');

app.use('/prontuario', autenticarJwt, prontuarioRoutes);


const pacienteRoutes = require('./src/routes/paciente.routes');

app.use('/paciente', autenticarJwt, pacienteRoutes);


const agenteRoutes = require('./src/routes/agente.routes');

app.use('/agente', autenticarJwt, agenteRoutes);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

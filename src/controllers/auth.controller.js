const prisma = require("../data/prisma");
const { verificarSenha } = require("../services/security.service");
const { gerarTokenAcesso } = require("../services/jwt.service");

const login = async (req, res) => {
  const { registroProfissional, senha } = req.body ?? {};

  if (!registroProfissional || !senha) {
    return res.status(400).json({
      mensagem: "registroProfissional e senha sao obrigatorios.",
    });
  }

  const agente = await prisma.agente.findUnique({
    where: { registroProfissional },
  });

  if (!agente) {
    return res.status(401).json({ mensagem: "Credenciais invalidas." });
  }

  const senhaValida = await verificarSenha(senha, agente.senhaHash);
  if (!senhaValida) {
    return res.status(401).json({ mensagem: "Credenciais invalidas." });
  }

  const { senhaHash, ...agenteSemSenha } = agente;

  const token = gerarTokenAcesso({
    sub: agente.id,
    registroProfissional: agente.registroProfissional,
    funcao: agente.funcao,
  });

  return res.status(200).json({
    mensagem: "Login realizado com sucesso.",
    token,
    agente: agenteSemSenha,
  });
};

module.exports = {
  login,
};

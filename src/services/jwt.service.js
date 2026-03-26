const jwt = require("jsonwebtoken");

const SEGREDO_JWT = process.env.JWT_SECRET;
const EXPIRACAO_PADRAO = process.env.JWT_EXPIRES_IN || "8h";

function validarSegredoJwt() {
  if (!SEGREDO_JWT) {
    throw new Error("JWT_SECRET nao definido no ambiente.");
  }
}

function gerarTokenAcesso(payload, opcoes = {}) {
  validarSegredoJwt();

  const expiresIn = opcoes.expiresIn || EXPIRACAO_PADRAO;
  return jwt.sign(payload, SEGREDO_JWT, { expiresIn });
}

function verificarTokenAcesso(token) {
  validarSegredoJwt();

  return jwt.verify(token, SEGREDO_JWT);
}

module.exports = {
  gerarTokenAcesso,
  verificarTokenAcesso,
};

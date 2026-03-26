const { verificarTokenAcesso } = require("../services/jwt.service");

function autenticarJwt(req, res, next) {
  const cabecalhoAutorizacao = req.headers.authorization;

  if (!cabecalhoAutorizacao) {
    return res.status(401).json({ mensagem: "Token nao informado." });
  }

  const [tipo, token] = cabecalhoAutorizacao.split(" ");
  if (tipo !== "Bearer" || !token) {
    return res.status(401).json({ mensagem: "Formato de token invalido." });
  }

  try {
    const payload = verificarTokenAcesso(token);
    req.usuario = payload;
    return next();
  } catch {
    return res.status(401).json({ mensagem: "Token invalido ou expirado." });
  }
}

module.exports = {
  autenticarJwt,
};

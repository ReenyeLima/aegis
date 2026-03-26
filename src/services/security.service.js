const crypto = require("node:crypto");
const { promisify } = require("node:util");

const scryptAssincrono = promisify(crypto.scrypt);

const VERSAO_HASH = "s1";
const TAMANHO_SALT_PADRAO = 16;
const PARAMETROS_SCRYPT = {
  N: 16384,
  r: 8,
  p: 1,
  keylen: 64,
};

function validarSenha(senha) {
  if (typeof senha !== "string" || senha.length === 0) {
    throw new Error("Senha invalida. Informe uma string nao vazia.");
  }
}

async function gerarHashSenha(senha) {
  validarSenha(senha);

  const salt = crypto.randomBytes(TAMANHO_SALT_PADRAO);
  const chaveDerivada = await scryptAssincrono(
    senha,
    salt,
    PARAMETROS_SCRYPT.keylen,
    {
      N: PARAMETROS_SCRYPT.N,
      r: PARAMETROS_SCRYPT.r,
      p: PARAMETROS_SCRYPT.p,
    },
  );

  return [
    VERSAO_HASH,
    PARAMETROS_SCRYPT.N,
    PARAMETROS_SCRYPT.r,
    PARAMETROS_SCRYPT.p,
    salt.toString("hex"),
    Buffer.from(chaveDerivada).toString("hex"),
  ].join("$");
}

function interpretarHashArmazenado(hashArmazenado) {
  const partes = String(hashArmazenado).split("$");
  if (partes.length !== 6) {
    throw new Error("Formato de hash invalido.");
  }

  const [versao, nTexto, rTexto, pTexto, saltHex, hashHex] = partes;

  if (versao !== VERSAO_HASH) {
    throw new Error("Versao de hash nao suportada.");
  }

  const N = Number(nTexto);
  const r = Number(rTexto);
  const p = Number(pTexto);

  if (!Number.isInteger(N) || !Number.isInteger(r) || !Number.isInteger(p)) {
    throw new Error("Parametros do hash invalidos.");
  }

  return {
    N,
    r,
    p,
    salt: Buffer.from(saltHex, "hex"),
    hash: Buffer.from(hashHex, "hex"),
  };
}

async function verificarSenha(senha, hashArmazenado) {
  validarSenha(senha);
  if (!hashArmazenado) {
    return false;
  }

  let hashInterpretado;
  try {
    hashInterpretado = interpretarHashArmazenado(hashArmazenado);
  } catch {
    return false;
  }

  const chaveDerivada = await scryptAssincrono(
    senha,
    hashInterpretado.salt,
    hashInterpretado.hash.length,
    {
      N: hashInterpretado.N,
      r: hashInterpretado.r,
      p: hashInterpretado.p,
    },
  );

  const bufferDerivado = Buffer.from(chaveDerivada);
  if (bufferDerivado.length !== hashInterpretado.hash.length) {
    return false;
  }

  return crypto.timingSafeEqual(bufferDerivado, hashInterpretado.hash);
}

module.exports = {
  gerarHashSenha,
  verificarSenha,
};

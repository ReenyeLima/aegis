const prisma = require("../data/prisma");
const { gerarHashSenha } = require("../services/security.service");

const cadastrar = async (req, res) => {
    const data = { ...req.body };

    if (data.senha) {
        data.senhaHash = await gerarHashSenha(data.senha);
        delete data.senha;
    } else if (data.senhaHash) {
        data.senhaHash = await gerarHashSenha(data.senhaHash);
    }

    const item = await prisma.agente.create({
        data
    });

    res.json(item).status(201).end();
};

const listar = async (req, res) => {
    const lista = await prisma.agente.findMany();

    res.json(lista).status(200).end();
};

const buscar = async (req, res) => {
    const { id } = req.params;
    
    const item = await prisma.agente.findUnique({
        where: { id : Number(id) }
    });

    res.json(item).status(200).end();
};

const atualizar = async (req, res) => {
    const { id } = req.params;
    const dados = { ...req.body };

    if (dados.senha) {
        dados.senhaHash = await gerarHashSenha(dados.senha);
        delete dados.senha;
    } else if (dados.senhaHash) {
        dados.senhaHash = await gerarHashSenha(dados.senhaHash);
    }
    
    const item = await prisma.agente.update({
        where: { id : Number(id) },
        data: dados
    });

    res.json(item).status(200).end();
};

const excluir = async (req, res) => {
    const { id } = req.params;
    
    const item = await prisma.agente.delete({
        where: { id : Number(id) }
    });

    res.json(item).status(200).end();
};

module.exports = {
    cadastrar,
    listar,
    buscar,
    atualizar,
    excluir
}

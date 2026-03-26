const express = require("express");

const router = express.Router();

const { 
    cadastrar, 
    listar, 
    buscar, 
    atualizar, 
    excluir } = require("../controllers/dadoepidemiologico.controller");

/**
 * @swagger
 * /dadoepidemiologico/cadastrar:
 *   post:
 *     tags: [DadoEpidemiologico]
 *     summary: Cadastra dado epidemiologico
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DadoEpidemiologicoEntrada'
 *     responses:
 *       200:
 *         description: Dado epidemiologico cadastrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DadoEpidemiologico'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.post("/cadastrar", cadastrar);
/**
 * @swagger
 * /dadoepidemiologico/listar:
 *   get:
 *     tags: [DadoEpidemiologico]
 *     summary: Lista dados epidemiologicos
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de dados epidemiologicos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/DadoEpidemiologico'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.get("/listar", listar);
/**
 * @swagger
 * /dadoepidemiologico/buscar/{id}:
 *   get:
 *     tags: [DadoEpidemiologico]
 *     summary: Busca dado epidemiologico por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Dado epidemiologico encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DadoEpidemiologico'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.get("/buscar/:id", buscar);
/**
 * @swagger
 * /dadoepidemiologico/atualizar/{id}:
 *   put:
 *     tags: [DadoEpidemiologico]
 *     summary: Atualiza dado epidemiologico por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/DadoEpidemiologicoEntrada'
 *     responses:
 *       200:
 *         description: Dado epidemiologico atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DadoEpidemiologico'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.put("/atualizar/:id", atualizar);
/**
 * @swagger
 * /dadoepidemiologico/excluir/{id}:
 *   delete:
 *     tags: [DadoEpidemiologico]
 *     summary: Exclui dado epidemiologico por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Dado epidemiologico excluido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/DadoEpidemiologico'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.delete("/excluir/:id", excluir);

module.exports = router;

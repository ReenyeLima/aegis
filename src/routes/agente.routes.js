const express = require("express");

const router = express.Router();

const { 
    cadastrar, 
    listar, 
    buscar, 
    atualizar, 
    excluir } = require("../controllers/agente.controller");

/**
 * @swagger
 * /agente/cadastrar:
 *   post:
 *     tags: [Agente]
 *     summary: Cadastra um agente
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AgenteEntrada'
 *     responses:
 *       200:
 *         description: Agente cadastrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Agente'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.post("/cadastrar", cadastrar);

/**
 * @swagger
 * /agente/listar:
 *   get:
 *     tags: [Agente]
 *     summary: Lista agentes
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de agentes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Agente'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.get("/listar", listar);

/**
 * @swagger
 * /agente/buscar/{id}:
 *   get:
 *     tags: [Agente]
 *     summary: Busca agente por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Agente encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Agente'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 *       500:
 *         $ref: '#/components/responses/ErroInterno'
 */
router.get("/buscar/:id", buscar);

/**
 * @swagger
 * /agente/atualizar/{id}:
 *   put:
 *     tags: [Agente]
 *     summary: Atualiza agente por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AgenteEntrada'
 *     responses:
 *       200:
 *         description: Agente atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Agente'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 *       500:
 *         $ref: '#/components/responses/ErroInterno'
 */
router.put("/atualizar/:id", atualizar);

/**
 * @swagger
 * /agente/excluir/{id}:
 *   delete:
 *     tags: [Agente]
 *     summary: Exclui agente por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Agente excluido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Agente'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 *       500:
 *         $ref: '#/components/responses/ErroInterno'
 */
router.delete("/excluir/:id", excluir);

module.exports = router;

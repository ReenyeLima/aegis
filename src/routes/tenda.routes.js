const express = require("express");

const router = express.Router();

const { 
    cadastrar, 
    listar, 
    buscar, 
    atualizar, 
    excluir } = require("../controllers/tenda.controller");

/**
 * @swagger
 * /tenda/cadastrar:
 *   post:
 *     tags: [Tenda]
 *     summary: Cadastra uma tenda
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TendaEntrada'
 *     responses:
 *       200:
 *         description: Tenda cadastrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tenda'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.post("/cadastrar", cadastrar);
/**
 * @swagger
 * /tenda/listar:
 *   get:
 *     tags: [Tenda]
 *     summary: Lista tendas
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de tendas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Tenda'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.get("/listar", listar);
/**
 * @swagger
 * /tenda/buscar/{id}:
 *   get:
 *     tags: [Tenda]
 *     summary: Busca tenda por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Tenda encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tenda'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.get("/buscar/:id", buscar);
/**
 * @swagger
 * /tenda/atualizar/{id}:
 *   put:
 *     tags: [Tenda]
 *     summary: Atualiza tenda por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TendaEntrada'
 *     responses:
 *       200:
 *         description: Tenda atualizada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tenda'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.put("/atualizar/:id", atualizar);
/**
 * @swagger
 * /tenda/excluir/{id}:
 *   delete:
 *     tags: [Tenda]
 *     summary: Exclui tenda por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Tenda excluida
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tenda'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.delete("/excluir/:id", excluir);

module.exports = router;

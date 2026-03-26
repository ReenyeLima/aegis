const express = require("express");

const router = express.Router();

const { 
    cadastrar, 
    listar, 
    buscar, 
    atualizar, 
    excluir } = require("../controllers/prontuario.controller");

/**
 * @swagger
 * /prontuario/cadastrar:
 *   post:
 *     tags: [Prontuario]
 *     summary: Cadastra um prontuario
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProntuarioEntrada'
 *     responses:
 *       200:
 *         description: Prontuario cadastrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Prontuario'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.post("/cadastrar", cadastrar);
/**
 * @swagger
 * /prontuario/listar:
 *   get:
 *     tags: [Prontuario]
 *     summary: Lista prontuarios
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de prontuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Prontuario'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.get("/listar", listar);
/**
 * @swagger
 * /prontuario/buscar/{id}:
 *   get:
 *     tags: [Prontuario]
 *     summary: Busca prontuario por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Prontuario encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Prontuario'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.get("/buscar/:id", buscar);
/**
 * @swagger
 * /prontuario/atualizar/{id}:
 *   put:
 *     tags: [Prontuario]
 *     summary: Atualiza prontuario por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProntuarioEntrada'
 *     responses:
 *       200:
 *         description: Prontuario atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Prontuario'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.put("/atualizar/:id", atualizar);
/**
 * @swagger
 * /prontuario/excluir/{id}:
 *   delete:
 *     tags: [Prontuario]
 *     summary: Exclui prontuario por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Prontuario excluido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Prontuario'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.delete("/excluir/:id", excluir);

module.exports = router;

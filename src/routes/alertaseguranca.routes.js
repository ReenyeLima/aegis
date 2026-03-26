const express = require("express");

const router = express.Router();

const { 
    cadastrar, 
    listar, 
    buscar, 
    atualizar, 
    excluir } = require("../controllers/alertaseguranca.controller");

/**
 * @swagger
 * /alertaseguranca/cadastrar:
 *   post:
 *     tags: [AlertaSeguranca]
 *     summary: Cadastra alerta de seguranca
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AlertaSegurancaEntrada'
 *     responses:
 *       200:
 *         description: Alerta cadastrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AlertaSeguranca'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.post("/cadastrar", cadastrar);
/**
 * @swagger
 * /alertaseguranca/listar:
 *   get:
 *     tags: [AlertaSeguranca]
 *     summary: Lista alertas de seguranca
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de alertas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/AlertaSeguranca'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.get("/listar", listar);
/**
 * @swagger
 * /alertaseguranca/buscar/{id}:
 *   get:
 *     tags: [AlertaSeguranca]
 *     summary: Busca alerta por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Alerta encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AlertaSeguranca'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.get("/buscar/:id", buscar);
/**
 * @swagger
 * /alertaseguranca/atualizar/{id}:
 *   put:
 *     tags: [AlertaSeguranca]
 *     summary: Atualiza alerta por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AlertaSegurancaEntrada'
 *     responses:
 *       200:
 *         description: Alerta atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AlertaSeguranca'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.put("/atualizar/:id", atualizar);
/**
 * @swagger
 * /alertaseguranca/excluir/{id}:
 *   delete:
 *     tags: [AlertaSeguranca]
 *     summary: Exclui alerta por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Alerta excluido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AlertaSeguranca'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.delete("/excluir/:id", excluir);

module.exports = router;

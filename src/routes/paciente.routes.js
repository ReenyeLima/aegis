const express = require("express");

const router = express.Router();

const { 
    cadastrar, 
    listar, 
    buscar, 
    atualizar, 
    excluir } = require("../controllers/paciente.controller");

/**
 * @swagger
 * /paciente/cadastrar:
 *   post:
 *     tags: [Paciente]
 *     summary: Cadastra um paciente
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PacienteEntrada'
 *     responses:
 *       200:
 *         description: Paciente cadastrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Paciente'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.post("/cadastrar", cadastrar);
/**
 * @swagger
 * /paciente/listar:
 *   get:
 *     tags: [Paciente]
 *     summary: Lista pacientes
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de pacientes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Paciente'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.get("/listar", listar);
/**
 * @swagger
 * /paciente/buscar/{id}:
 *   get:
 *     tags: [Paciente]
 *     summary: Busca paciente por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Paciente encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Paciente'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.get("/buscar/:id", buscar);
/**
 * @swagger
 * /paciente/atualizar/{id}:
 *   put:
 *     tags: [Paciente]
 *     summary: Atualiza paciente por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PacienteEntrada'
 *     responses:
 *       200:
 *         description: Paciente atualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Paciente'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.put("/atualizar/:id", atualizar);
/**
 * @swagger
 * /paciente/excluir/{id}:
 *   delete:
 *     tags: [Paciente]
 *     summary: Exclui paciente por id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - $ref: '#/components/parameters/IdPath'
 *     responses:
 *       200:
 *         description: Paciente excluido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Paciente'
 *       401:
 *         $ref: '#/components/responses/NaoAutorizado'
 */
router.delete("/excluir/:id", excluir);

module.exports = router;

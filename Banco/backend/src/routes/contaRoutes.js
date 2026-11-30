
const express = require('express');
const router = express.Router();

const contaController = require('../controller/contacontroller');

const validarDados = require('../middlewares/validarDados');
const validarId = require('../middlewares/validarId');

// Criar conta
router.post('/contas', validarDados, contaController.criarConta);

// Listar contas
router.get('/contas', contaController.listarContas);

// PIX - Buscar destinatário
router.get('/contas/pix/destino/:numero', contaController.buscarDestinoPix);

// PIX - Realizar transferência
router.post('/contas/pix', contaController.realizarPix);

// Buscar conta por ID
router.get('/contas/:id', validarId, contaController.buscarContaPorId);

// Atualizar conta
router.put('/contas/:id', validarId, validarDados, contaController.atualizarConta);

// Excluir conta
router.delete('/contas/:id', validarId, contaController.apagarConta);

module.exports = router;

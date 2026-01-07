const express = require('express');
const router = express.Router();
const pacienteController = require('../controllers/pacienteController');

router.get('/pacientes', pacienteController.listar);
router.post('/pacientes', pacienteController.criar);
router.put('/pacientes/:id', pacienteController.atualizar);
router.delete('/pacientes/:id', pacienteController.deletar);

module.exports = router;

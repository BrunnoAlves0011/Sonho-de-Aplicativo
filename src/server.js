const express = require('express');
const router = express.Router();
const supabase = require('./config/database'); // Ajuste o caminho conforme sua estrutura

// GET - Listar todos os pacientes
router.get('/pacientes', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('pacientes')
      .select('*')
      .order('id', { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch (err) {
    console.error('Erro ao buscar pacientes:', err);
    res.status(500).json({ message: 'Erro ao buscar pacientes', error: err.message });
  }
});

// GET - Buscar paciente por ID
router.get('/pacientes/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('pacientes')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ message: 'Paciente não encontrado' });
    
    res.json(data);
  } catch (err) {
    console.error('Erro ao buscar paciente:', err);
    res.status(500).json({ message: 'Erro ao buscar paciente', error: err.message });
  }
});

// POST - Criar novo paciente
router.post('/pacientes', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('pacientes')
      .insert([req.body])
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(data);
  } catch (err) {
    console.error('Erro ao criar paciente:', err);
    res.status(500).json({ message: 'Erro ao criar paciente', error: err.message });
  }
});

// PUT - Atualizar paciente
router.put('/pacientes/:id', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('pacientes')
      .update(req.body)
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) throw error;
    if (!data) return res.status(404).json({ message: 'Paciente não encontrado' });
    
    res.json(data);
  } catch (err) {
    console.error('Erro ao atualizar paciente:', err);
    res.status(500).json({ message: 'Erro ao atualizar paciente', error: err.message });
  }
});

// DELETE - Excluir paciente
router.delete('/pacientes/:id', async (req, res) => {
  try {
    const { error } = await supabase
      .from('pacientes')
      .delete()
      .eq('id', req.params.id);

    if (error) throw error;
    res.json({ message: 'Paciente excluído com sucesso' });
  } catch (err) {
    console.error('Erro ao excluir paciente:', err);
    res.status(500).json({ message: 'Erro ao excluir paciente', error: err.message });
  }
});

module.exports = router;

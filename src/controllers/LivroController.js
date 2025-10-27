const express = require('express');
const Livro = require('../models/Livro');
const validarID = require('../validators/IDValidator');
const { validarCriacao, validarAtualizacao } = require('../validators/LivroValidator');

const router = express.Router();


// POST /livros - criar
router.post('/', validarCriacao, async (req, res) => {
  try {
    const livro = new Livro(req.body);
    const salvo = await livro.save();
    return res.status(201).json(salvo);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ errors: ['Erro ao criar livro'] });
  }
});

// GET /livros - listar todos
router.get('/', async (req, res) => {
  try {
    const livros = await Livro.find().sort({ createdAt: -1 });
    return res.json(livros);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ errors: ['Erro ao listar livros'] });
  }
});

// GET /livros/:id - buscar por id
router.get('/:id', validarID, async (req, res) => {
  try {
    const { id } = req.params;
    const livro = await Livro.findById(id);
    if (!livro) return res.status(404).json({ errors: ['Livro não encontrado'] });
    return res.json(livro);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ errors: ['Erro ao buscar livro'] });
  }
});

// PUT /livros/:id - atualizar
router.put('/:id', validarID, validarAtualizacao, async (req, res) => {
  try {
    const { id } = req.params;
    const atualizado = await Livro.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    if (!atualizado) return res.status(404).json({ errors: ['Livro não encontrado'] });
    return res.json(atualizado);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ errors: ['Erro ao atualizar livro'] });
  }
});

// DELETE /livros/:id - remover
router.delete('/:id', validarID, async (req, res) => {
  try {
    const { id } = req.params;
    const removido = await Livro.findByIdAndDelete(id);
    if (!removido) return res.status(404).json({ errors: ['Livro não encontrado'] });
    return res.json({ message: 'Livro removido com sucesso' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ errors: ['Erro ao remover livro'] });
  }
});

module.exports = router;

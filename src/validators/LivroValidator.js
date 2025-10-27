const yup = require('yup');

const criarLivroSchema = yup.object().shape({
  titulo: yup.string().required('titulo é obrigatório'),
  autor: yup.string().required('autor é obrigatório'),
  editora: yup.string().required('editora é obrigatória'),
  ano: yup.number().typeError('ano deve ser um número').required('ano é obrigatório'),
  preco: yup.number().typeError('preco deve ser um número').required('preco é obrigatório').min(0, 'preco deve ser positivo')
});

const atualizarLivroSchema = yup.object().shape({
  titulo: yup.string(),
  autor: yup.string(),
  editora: yup.string(),
  ano: yup.number().typeError('ano deve ser um número'),
  preco: yup.number().typeError('preco deve ser um número').min(0, 'preco deve ser positivo')
}).noUnknown(true, 'Campos desconhecidos não são permitidos');

function validarCriacao(req, res, next) {
  criarLivroSchema.validate(req.body, { abortEarly: false })
    .then(() => next())
    .catch(err => {
      const errors = err.inner ? err.inner.map(e => e.message) : [err.message];
      return res.status(400).json({ errors });
    });
}

function validarAtualizacao(req, res, next) {
  // permitir body vazio? faz sentido verificar se body não está vazio quando atualiza
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ errors: ['Nenhum campo enviado para atualização'] });
  }

  atualizarLivroSchema.validate(req.body, { abortEarly: false })
    .then(() => next())
    .catch(err => {
      const errors = err.inner ? err.inner.map(e => e.message) : [err.message];
      return res.status(400).json({ errors });
    });
}

module.exports = {
  validarCriacao,
  validarAtualizacao
};

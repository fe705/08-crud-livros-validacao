require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const LivroRouter = require('./controllers/LivroController');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

const { DB_USER, DB_PASS, DB_HOST, DB_NAME } = process.env;

if (!DB_USER || !DB_PASS || !DB_HOST || !DB_NAME) {
  console.error('ERRO: variáveis de ambiente do DB não configuradas. Verifique o .env');
  process.exit(1);
}

const uri = `mongodb+srv://${encodeURIComponent(DB_USER)}:${encodeURIComponent(DB_PASS)}@${DB_HOST}/${DB_NAME}?retryWrites=true&w=majority&appName=Cluster0`;

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Conectado ao MongoDB Atlas'))
.catch(err => {
  console.error('Erro ao conectar no MongoDB', err);
  process.exit(1);
});

// rotas
app.use('/livros', LivroRouter);

// rota root simples
app.get('/', (req, res) => res.json({ message: 'API CRUD Livros - OK' }));

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});

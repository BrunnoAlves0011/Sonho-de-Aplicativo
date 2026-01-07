const express = require('express');
const cors = require('cors');
const path = require('path');

const pacienteRoutes = require('./routes/pacienteRoutes');

const app = express();

// 👉 PRIMEIRO os middlewares
app.use(cors());
app.use(express.json());

// 👉 Depois o frontend
app.use(express.static(path.join(__dirname, '../public')));

// 👉 Depois as rotas
app.use('/api', pacienteRoutes);

app.get('/', (req, res) => {
  res.send('Servidor da clínica rodando 🏥');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});



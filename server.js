// server.js - API Monolito com Node.js, Express e CORS

const express = require('express');
const cors = require('cors');

// Inicializar o aplicativo Express
const app = express();

// Configurar CORS para permitir requisições de qualquer origem
app.use(cors());

// Middleware para parsear JSON (embora não usaremos POST)
app.use(express.json());

// Porta do servidor
const PORT = 3000;

// Rota GET de boas vindas
app.get('/', (req, res) => {
    res.json({
        mensagem: '🚀 Bem-vindo à minha API!',
        status: 'Online',
        endpoints: {
            raiz: '/',
            saudacao: '/api/saudacao',
            info: '/api/info'
        },
        versao: '1.0.0',
        autor: 'Seu Nome'
    });
});

// Rota GET de saudação personalizada
app.get('/api/saudacao', (req, res) => {
    const nome = req.query.nome || 'Visitante';
    res.json({
        mensagem: `Olá ${nome}! Seja muito bem-vindo à API!`,
        timestamp: new Date().toISOString()
    });
});

// Rota GET com informações da API
app.get('/api/info', (req, res) => {
    res.json({
        nome: 'API de Boas Vindas',
        descricao: 'Uma API simples para demonstração',
        tecnologias: ['Node.js', 'Express', 'CORS'],
        data_criacao: '2024',
        endpoints_disponiveis: [
            'GET /',
            'GET /api/saudacao?nome=SeuNome',
            'GET /api/info'
        ]
    });
});

// Tratamento de rotas não encontradas (404)
app.use((req, res) => {
    res.status(404).json({
        erro: 'Rota não encontrada',
        mensagem: 'Verifique os endpoints disponíveis em GET /'
    });
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`✅ Servidor rodando em: http://localhost:${PORT}`);
    console.log(`📝 Teste no navegador: http://localhost:${PORT}`);
    console.log(`🔗 Endpoints disponíveis:`);
    console.log(`   - GET http://localhost:${PORT}/`);
    console.log(`   - GET http://localhost:${PORT}/api/saudacao?nome=Joao`);
    console.log(`   - GET http://localhost:${PORT}/api/info`);
});
// server.js
const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

const PORT = process.env.PORT || 3000;

server.use(middlewares);

// Middleware para aceitar apenas requisições GET
server.use((req, res, next) => {
  if (req.method !== 'GET') {
    return res.status(405).json({
      error: 'Método não permitido',
      message: 'Este servidor aceita apenas requisições GET',
      method: req.method
    });
  }
  next();
});

server.use(router);
server.listen(PORT, () => {
  console.log(`✅ JSON Server está rodando na porta ${PORT}`);
});

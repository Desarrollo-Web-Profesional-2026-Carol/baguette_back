import express from 'express';
import cors from 'cors';
import { pedidosRoutes } from './rutas/pedidos.js';
import { usuarioRoutes } from './rutas/usuarios.js';
import { comentariosRoutes } from './rutas/comentarios.js';

const app = express();

app.use(cors());
app.use(express.json());      
app.use(express.urlencoded({ extended: true }));

pedidosRoutes(app);
usuarioRoutes(app);
comentariosRoutes(app);

app.get('/', (req, res) => {
  res.send('Hola from Express!');
});

export { app };
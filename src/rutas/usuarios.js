import { 
  createUsuario, 
  loginUsuario, 
  getUsuarioInfoById 
} from '../servicios/usuarios.js';

export function usuarioRoutes(app) {
  
  // Ruta de registro
  app.post('/api/v1/usuario/signup', async (req, res) => {
    try {
      const usuario = await createUsuario(req.body);
      return res.status(201).json({ 
        mensaje: 'Usuario creado exitosamente',
        username: usuario.username 
      });
    } catch (err) {
      console.error('Error en registro:', err);
      return res.status(400).json({
        error: err.message || 'Falló al crear el usuario'
      });
    }
  });

  // Ruta de login
  app.post('/api/v1/usuario/login', async (req, res) => {
    try {
      const token = await loginUsuario(req.body);
      return res.status(200).json({ 
        token,
        mensaje: 'Login exitoso'
      });
    } catch (err) {
      console.error('Error en login:', err);
      return res.status(400).json({
        error: err.message || 'Login Falló'
      });
    }
  });

  // Ruta para obtener información del usuario
  app.get('/api/v1/usuarios/:id', async (req, res) => {
    try {
      const userInfo = await getUsuarioInfoById(req.params.id);
      return res.status(200).json(userInfo);
    } catch (err) {
      return res.status(500).json({ error: 'Error al obtener usuario' });
    }
  });
}
import {
  creaPedido,
  listaPedidos,
  listaAllPedidos,
  listaPedidosByNombre,
  listPedidosByPagado,
  getPedidoById,
  modificaPedido,
  eliminaPedido
} from '../servicios/pedidos.js';
import { verificarToken } from '../middleware/auth.js'; // 👈 IMPORTAR MIDDLEWARE

/**
 * Funcion que define las rutas para pedidos
 * @param {*} app
 */
export function pedidosRoutes(app) {
  // Listar Pedidos con filtros opcionales (PÚBLICO - no requiere token)
  app.get('/api/v1/pedidos', async (req, res) => {
    const { sortBy, sortOrder, nombre, pagado } = req.query;
    const opciones = { sortBy, sortOrder };
    
    try {
      if (nombre && pagado) {
        return res
          .status(400)
          .json({ error: 'Consulta por nombre o status, No Ambos' });
      } else if (nombre) {
        return res.json(await listaPedidosByNombre(nombre, opciones));
      } else if (pagado) {
        return res.json(await listPedidosByPagado(pagado, opciones));
      } else {
        return res.json(await listaAllPedidos(opciones));
      }
    } catch (err) {
      console.error('Error listando Pedidos', err);
      return res.status(500).end();
    }
  });

  // Obtener un Pedido por ID (PÚBLICO - no requiere token)
  app.get('/api/v1/pedidos/:id', async (req, res) => {
    const { id } = req.params;
    
    try {
      const pedido = await getPedidoById(id);
      if (pedido === null) return res.status(404).end();
      return res.json(pedido);
    } catch (err) {
      console.error('Error Obtiendo un Pedido', err);
      return res.status(500).end();
    }
  });

  // Crear un nuevo Pedido (PROTEGIDO - requiere token)
  app.post('/api/v1/pedidos', verificarToken, async (req, res) => {
    try {
      // Agregar el ID del usuario al cuerpo del pedido (opcional)
      const pedidoData = {
        ...req.body,
        usuario: req.usuario.sub // Asocia el pedido al usuario autenticado
      };
      
      const pedido = await creaPedido(pedidoData);
      
      // Log para debugging
      console.log('✅ Pedido creado por usuario:', req.usuario.username);
      
      return res.status(201).json({
        mensaje: 'Pedido creado exitosamente',
        pedido
      });
    } catch (err) {
      console.error('❌ Error creando un pedido:', err);
      return res.status(500).json({ 
        error: 'Error al crear el pedido' 
      });
    }
  });

  // Modificar un Pedido existente (PROTEGIDO - requiere token)
  app.patch('/api/v1/pedidos/:id', verificarToken, async (req, res) => {
    try {
      // Verificar que el pedido existe antes de modificarlo
      const pedidoExistente = await getPedidoById(req.params.id);
      
      if (!pedidoExistente) {
        return res.status(404).json({ 
          error: 'Pedido no encontrado' 
        });
      }
      
      // Opcional: Verificar que el usuario sea el propietario del pedido
      // if (pedidoExistente.usuario?.toString() !== req.usuario.sub) {
      //   return res.status(403).json({ 
      //     error: 'No tienes permiso para modificar este pedido' 
      //   });
      // }
      
      const pedido = await modificaPedido(req.params.id, req.body);
      
      console.log('✏️ Pedido modificado por usuario:', req.usuario.username);
      
      return res.json({
        mensaje: 'Pedido modificado exitosamente',
        pedido
      });
    } catch (err) {
      console.error('❌ Error modificando Pedido:', err);
      
      // Manejar error de ID inválido
      if (err.name === 'CastError') {
        return res.status(400).json({ 
          error: 'ID de pedido inválido' 
        });
      }
      
      return res.status(500).json({ 
        error: 'Error al modificar el pedido' 
      });
    }
  });

  // Eliminar un Pedido por ID (PROTEGIDO - requiere token)
  app.delete('/api/v1/pedidos/:id', verificarToken, async (req, res) => {
    try {
      // Verificar que el pedido existe antes de eliminarlo
      const pedidoExistente = await getPedidoById(req.params.id);
      
      if (!pedidoExistente) {
        return res.status(404).json({ 
          error: 'Pedido no encontrado' 
        });
      }
      
      // Opcional: Verificar que el usuario sea el propietario del pedido
      // if (pedidoExistente.usuario?.toString() !== req.usuario.sub) {
      //   return res.status(403).json({ 
      //     error: 'No tienes permiso para eliminar este pedido' 
      //   });
      // }
      
      const { deletedCount } = await eliminaPedido(req.params.id);
      
      if (deletedCount === 0) {
        return res.status(404).json({ 
          error: 'No se pudo eliminar el pedido' 
        });
      }
      
      console.log('🗑️ Pedido eliminado por usuario:', req.usuario.username);
      
      return res.status(200).json({ 
        mensaje: 'Pedido eliminado exitosamente' 
      });
      // O si prefieres usar 204 (sin contenido):
      // return res.status(204).end();
      
    } catch (err) {
      console.error('❌ Error Eliminando un Pedido:', err);
      
      // Manejar error de ID inválido
      if (err.name === 'CastError') {
        return res.status(400).json({ 
          error: 'ID de pedido inválido' 
        });
      }
      
      return res.status(500).json({ 
        error: 'Error al eliminar el pedido' 
      });
    }
  });
}
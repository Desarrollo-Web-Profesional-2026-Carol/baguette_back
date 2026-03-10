import jwt from 'jsonwebtoken';

export function verificarToken(req, res, next) {
  // Obtener token del header Authorization
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  
  if (!token) {
    return res.status(401).json({ 
      error: 'Acceso denegado. Token no proporcionado.' 
    });
  }
  
  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = verified; // Guardar info del usuario en la request
    next(); // Continuar con la siguiente función
  } catch (error) {
    return res.status(403).json({ 
      error: 'Token inválido o expirado.' 
    });
  }
}
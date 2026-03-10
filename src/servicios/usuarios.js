import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Usuario } from '../bd/modelos/usuario.js';

// Registro de nuevo usuario
export async function createUsuario({ username, password }) {
  // Verificar si el usuario ya existe
  const usuarioExistente = await Usuario.findOne({ username });
  if (usuarioExistente) {
    throw new Error('El usuario ya existe');
  }
  
  // Encriptar contraseña
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Crear usuario
  const usuario = new Usuario({ 
    username, 
    password: hashedPassword 
  });
  
  return await usuario.save();
}

// Login de usuario
export async function loginUsuario({ username, password }) {
  // Buscar usuario por username
  const usuario = await Usuario.findOne({ username });
  
  if (!usuario) {
    throw new Error('Nombre de Usuario Incorrecto!');
  }
  
  // Verificar contraseña
  const isPasswordCorrect = await bcrypt.compare(password, usuario.password);
  
  if (!isPasswordCorrect) {
    throw new Error('Contraseña inválida!');
  }
  
  // Crear token JWT
  const token = jwt.sign(
    { 
      sub: usuario._id,
      username: usuario.username 
    }, 
    process.env.JWT_SECRET, 
    {
      expiresIn: '24h',
    }
  );
  
  return token;
}

// Obtener información del usuario por ID
export async function getUsuarioInfoById(userId) {
  try {
    const usuario = await Usuario.findById(userId);
    if (!usuario) return { username: userId };
    return { 
      username: usuario.username,
      id: usuario._id 
    };
  } catch (err) {
    return { username: userId };
  }
}
/**
 * Ruta POST /api/v1/comentarios
 * Implementa los 3 pilares de seguridad:
 *  1. Rate Limiting  → máx 10 req/min por IP (express-rate-limit)
 *  2. Sanitización   → elimina HTML/JS malicioso (express-validator)
 *  3. Validación     → puntuacion entero, texto ≤ 200 chars
 */

import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';

// ─── 1. Rate Limiter ────────────────────────────────────────────────────────
const comentarioLimiter = rateLimit({
  windowMs: 60 * 1000,   // ventana de 1 minuto
  max: 10,               // máximo 10 peticiones por IP
  standardHeaders: true, // incluye RateLimit-* headers en la respuesta
  legacyHeaders: false,
  message: {
    error: 'Demasiadas peticiones desde esta IP. Intenta de nuevo en un minuto.',
  },
});

// ─── 2 & 3. Sanitización + Validación ───────────────────────────────────────
const validarComentario = [
  // Puntuación: debe ser un entero
  body('puntuacion')
    .notEmpty().withMessage('La puntuación es obligatoria.')
    .isInt({ min: 1, max: 5 }).withMessage('La puntuación debe ser un entero entre 1 y 5.')
    .toInt(),  // cast a Number

  // Texto: no vacío, máx 200 caracteres, sin HTML/JS
  body('texto')
    .notEmpty().withMessage('El texto del comentario es obligatorio.')
    .isLength({ max: 200 }).withMessage('El texto no puede superar los 200 caracteres.')
    .trim()
    .escape(), // convierte <, >, ", ', & en entidades HTML → previene XSS
];

// ─── Registro de rutas ───────────────────────────────────────────────────────
export function comentariosRoutes(app) {
  /**
   * POST /api/v1/comentarios
   * Body esperado: { puntuacion: Number, texto: String }
   */
  app.post(
    '/api/v1/comentarios',
    comentarioLimiter,   // aplica rate limit
    validarComentario,   // sanitiza + valida
    async (req, res) => {
      // Verificar si hay errores de validación
      const errores = validationResult(req);
      if (!errores.isEmpty()) {
        return res.status(400).json({
          error: 'Datos inválidos',
          detalles: errores.array(),
        });
      }

      // Datos ya sanitizados y validados
      const { puntuacion, texto } = req.body;

      // En un sistema real, aquí guardarías en BD.
      // Por ahora retornamos el comentario procesado.
      return res.status(201).json({
        mensaje: 'Comentario recibido y sanitizado exitosamente',
        comentario: {
          puntuacion,
          texto,            // ya escapado por .escape()
          fecha: new Date().toISOString(),
        },
      });
    }
  );
}
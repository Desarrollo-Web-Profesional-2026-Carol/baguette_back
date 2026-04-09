# ── Etapa 1: Dependencias ────────────────────────────────────────────────────
FROM node:20-alpine AS deps

WORKDIR /app

# Copiamos solo los manifiestos para aprovechar la caché de Docker
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

# ── Etapa 2: Imagen final (producción) ───────────────────────────────────────
FROM node:20-alpine AS runtime

# Usuario no-root por seguridad
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app

# Copiamos node_modules de la etapa anterior
COPY --from=deps /app/node_modules ./node_modules

# Copiamos el código fuente
COPY src ./src
COPY package.json ./

# Cambiamos al usuario sin privilegios
USER appuser

# Puerto interno (NO expuesto al host, solo a la red de Docker)
EXPOSE 3000

# Comando de inicio
CMD ["node", "src/index.js"]